if not lib.checkDependency('ox_lib', '3.30.0', true) then return end

lib.locale()

local utils = require 'client.utils'
local state = require 'client.state'
local options = require 'client.api'.getTargetOptions()

require 'client.debug'
require 'client.defaults'
require 'client.compat.qtarget'

local SendNuiMessage = SendNuiMessage
local GetEntityCoords = GetEntityCoords
local GetEntityType = GetEntityType
local HasEntityClearLosToEntity = HasEntityClearLosToEntity
local GetEntityBoneIndexByName = GetEntityBoneIndexByName
local GetEntityBonePosition_2 = GetEntityBonePosition_2
local GetEntityModel = GetEntityModel
local IsDisabledControlJustPressed = IsDisabledControlJustPressed
local DisableControlAction = DisableControlAction
local DisablePlayerFiring = DisablePlayerFiring
local GetModelDimensions = GetModelDimensions
local GetOffsetFromEntityInWorldCoords = GetOffsetFromEntityInWorldCoords
local currentTarget = {}
local currentMenu
local menuChanged
local menuHistory = {}
local nearbyZones

-- Toggle ox_target, instead of holding the hotkey
local toggleHotkey = GetConvarInt('ox_target:toggleHotkey', 0) == 1
local mouseButton = GetConvarInt('ox_target:leftClick', 1) == 1 and 24 or 25
local debug = GetConvarInt('ox_target:debug', 0) == 1
local vec0 = vec3(0, 0, 0)

---@param option OxTargetOption
---@param distance number
---@param endCoords vector3
---@param entityHit? number
---@param entityType? number
---@param entityModel? number | false
local function shouldHide(option, distance, endCoords, entityHit, entityType, entityModel)
    if option.menuName ~= currentMenu then
        return true
    end

    if distance > (option.distance or 7) then
        return true
    end

    if option.groups and not utils.hasPlayerGotGroup(option.groups) then
        return true
    end

    if option.items and not utils.hasPlayerGotItems(option.items, option.anyItem) then
        return true
    end

    local bone = entityModel and option.bones or nil

    if bone then
        ---@cast entityHit number
        ---@cast entityType number
        ---@cast entityModel number

        local _type = type(bone)

        if _type == 'string' then
            local boneId = GetEntityBoneIndexByName(entityHit, bone)

            if boneId ~= -1 and #(endCoords - GetEntityBonePosition_2(entityHit, boneId)) <= 2 then
                bone = boneId
            else
                return true
            end
        elseif _type == 'table' then
            local closestBone, boneDistance

            for j = 1, #bone do
                local boneId = GetEntityBoneIndexByName(entityHit, bone[j])

                if boneId ~= -1 then
                    local dist = #(endCoords - GetEntityBonePosition_2(entityHit, boneId))

                    if dist <= (boneDistance or 1) then
                        closestBone = boneId
                        boneDistance = dist
                    end
                end
            end

            if closestBone then
                bone = closestBone
            else
                return true
            end
        end
    end

    local offset = entityModel and option.offset or nil

    if offset then
        ---@cast entityHit number
        ---@cast entityType number
        ---@cast entityModel number

        if not option.absoluteOffset then
            local min, max = GetModelDimensions(entityModel)
            offset = (max - min) * offset + min
        end

        offset = GetOffsetFromEntityInWorldCoords(entityHit, offset.x, offset.y, offset.z)

        if #(endCoords - offset) > (option.offsetSize or 1) then
            return true
        end
    end

    if option.canInteract then
        local success, resp = pcall(option.canInteract, entityHit, distance, endCoords, option.name, bone)
        return not success or not resp
    end
end

-- ===========================================================================
-- Lemon Tags (patched, see PATCHES.md): no Alt, no cursor. Look at something
-- you can use and a paper tag hangs off it (lemon_ui overlay 'tags'). The
-- wheel chooses a strip, E tears it, hold E on strips marked `hold`. Options
-- may add `tag = { title, kicker }`, `hold = true` and
-- `blocked = function(entity, distance, coords) return reason end`.
-- Everything else about ox_target (zones, models, globals, menus) is unchanged.
-- ===========================================================================

local Tags = { list = {}, sel = 1, shown = false, holdMs = GetConvarInt('lemon:tagHoldMs', 900), holdStart = nil, frame = 0, recheckAt = 0 }

local function ui(action, data)
    pcall(function() exports.lemon_ui:Send('tags', action, data) end)
end

--- Can the player use tags right now?
local function canTarget()
    if state.isDisabled() or IsNuiFocused() or IsPauseMenuActive() then return false end
    if cache.vehicle then return false end
    local ped = cache.ped
    if IsEntityDead(ped) or IsPedRagdoll(ped) then return false end
    if LocalPlayer.state.medical or LocalPlayer.state.cuffed then return false end
    if lib.progressActive() then return false end
    return true
end

local GROUPS = { '__global', 'globalTarget', 'model', 'entity', 'localEntity' }

--- Every visible option, in the order the tag shows them.
local function visibleList(zones)
    local list = {}
    for _, key in ipairs(GROUPS) do
        local v = options[key]
        if v then
            for i = 1, #v do
                if not v[i].hide then list[#list + 1] = { key = key, index = i, option = v[i] } end
            end
        end
    end
    for zi = 1, #zones do
        local zo = zones[zi]
        for i = 1, #zo do
            if not zo[i].hide then list[#list + 1] = { zone = zi, index = i, option = zo[i] } end
        end
    end
    return list
end

local function blockedReason(option)
    if not option.blocked then return nil end
    local ok, reason = pcall(option.blocked, currentTarget.entity, currentTarget.distance, currentTarget.coords)
    return ok and type(reason) == 'string' and reason or nil
end

--- An option's `tag`: a string, { title, kicker }, or a function returning (title, kicker).
--- A function from another resource arrives as a funcref table, which can be
--- called but not indexed, so a table is read inside pcall and called if that fails.
local function readTag(t)
    local kind = type(t)
    if kind == 'string' then return t, nil end
    if kind == 'table' then
        local ok, title, kicker = pcall(function() return t.title, t.kicker end)
        if ok then return title, kicker end
    elseif kind ~= 'function' then
        return nil, nil
    end
    local ok, a, b = pcall(t, currentTarget.entity)
    if ok and type(a) == 'string' then return a, type(b) == 'string' and b or nil end
    return nil, nil
end

--- The card's title and kicker: an option's `tag` first, then what the thing is.
local function titleFor(list)
    for _, it in ipairs(list) do
        local title, kicker = readTag(it.option.tag)
        if title then return title, kicker end
    end
    local e = currentTarget.entity
    if e and e > 0 and DoesEntityExist(e) then
        local et = GetEntityType(e)
        if et == 2 then
            local name = GetLabelText(GetDisplayNameFromVehicleModel(GetEntityModel(e)))
            return (name and name ~= 'NULL') and name or 'Vehicle', GetVehicleNumberPlateText(e)
        elseif et == 1 then
            return IsPedAPlayer(e) and 'Person' or 'Local', nil
        end
    end
    return nil, nil
end

local function stripsOf(list)
    local out = {}
    for i, it in ipairs(list) do
        out[i] = { label = it.option.label or it.option.name or '?', hold = it.option.hold == true, blocked = blockedReason(it.option) }
    end
    return out
end

local function sendStrips()
    ui('strips', { strips = stripsOf(Tags.list), sel = Tags.sel - 1 })
end

function Tags.show(zones)
    Tags.list = visibleList(zones)
    if #Tags.list == 0 then return Tags.hide() end
    Tags.holdStart = nil
    -- the most useful strip first: the first one that isn't blocked
    Tags.sel = 1
    for i, it in ipairs(Tags.list) do
        if not blockedReason(it.option) then Tags.sel = i break end
    end
    local title, kicker = titleFor(Tags.list)
    ui('show', { title = title, kicker = kicker, strips = stripsOf(Tags.list), sel = Tags.sel - 1 })
    Tags.shown = true
    Tags.recheckAt = GetGameTimer() + 500
end

function Tags.hide()
    if not Tags.shown then return end
    Tags.shown = false
    Tags.holdStart = nil
    Tags.list = {}
    ui('hide')
end

---@generic T
---@param option T
---@param server? boolean
---@return T
local function getResponse(option, server)
    local response = table.clone(option)
    response.entity = currentTarget.entity
    response.zone = currentTarget.zone
    response.coords = currentTarget.coords
    response.distance = currentTarget.distance

    if server then
        response.entity = response.entity ~= 0 and NetworkGetEntityIsNetworked(response.entity) and
            NetworkGetNetworkIdFromEntity(response.entity) or 0
    end

    response.icon = nil
    response.groups = nil
    response.items = nil
    response.canInteract = nil
    response.onSelect = nil
    response.export = nil
    response.event = nil
    response.serverEvent = nil
    response.command = nil
    response.blocked = nil
    response.tag = nil

    return response
end

--- Run an option (the same path the old menu click took). key = options group, zoneIndex = nearby zone.
local function selectOption(key, index, zoneIndex)
    local zone = zoneIndex and nearbyZones and nearbyZones[zoneIndex]

    ---@type OxTargetOption?
    local option = zone and zone.options[index] or (key and options[key] and options[key][index])
    if not option then return end

    if option.openMenu then
        local menuDepth = #menuHistory

        if option.name == 'builtin:goback' then
            option.menuName = option.openMenu
            option.openMenu = menuHistory[menuDepth]

            if menuDepth > 0 then
                menuHistory[menuDepth] = nil
            end
        else
            menuHistory[menuDepth + 1] = currentMenu
        end

        menuChanged = true
        currentMenu = option.openMenu ~= 'home' and option.openMenu or nil

        options:wipe()
    end

    currentTarget.zone = zone?.id

    local ok, err = pcall(function()
        if option.onSelect then
            option.onSelect(option.qtarget and currentTarget.entity or getResponse(option))
        elseif option.export then
            exports[option.resource or zone.resource][option.export](nil, getResponse(option))
        elseif option.event then
            TriggerEvent(option.event, getResponse(option))
        elseif option.serverEvent then
            TriggerServerEvent(option.serverEvent, getResponse(option, true))
        elseif option.command then
            ExecuteCommand(option.command)
        end
    end)
    if not ok then print(('^1[ox_target] option %s failed: %s^7'):format(tostring(option.name or option.label), tostring(err))) end
end

--- Tear the selected strip.
local function tear(it)
    ui('tear')
    Tags.holdStart = nil
    -- run it in its own thread: the option may wait (callbacks, progress bars)
    CreateThread(function() selectOption(it.key, it.index, it.zone) end)
end

--- Once a frame while a tag is showing: the wheel, E and hold E.
local function tagFrame()
    for _, c in ipairs({ 14, 15, 16, 17, 261, 262, 38, 46, 51 }) do DisableControlAction(0, c, true) end

    local n = #Tags.list
    if n == 0 then return end
    if Tags.sel > n then Tags.sel = n end

    -- the wheel
    if n > 1 and not Tags.holdStart then
        local down = IsDisabledControlJustPressed(0, 14) or IsDisabledControlJustPressed(0, 16) or IsDisabledControlJustPressed(0, 242)
        local up = IsDisabledControlJustPressed(0, 15) or IsDisabledControlJustPressed(0, 17) or IsDisabledControlJustPressed(0, 241)
        if down or up then
            Tags.sel = ((Tags.sel - 1 + (down and 1 or -1)) % n) + 1
            ui('sel', { sel = Tags.sel - 1 })
        end
    end

    -- E: tap to tear, hold for strips marked hold
    local it = Tags.list[Tags.sel]
    if IsDisabledControlJustPressed(0, 38) and it then
        if blockedReason(it.option) then
            ui('shake')
        elseif it.option.hold then
            Tags.holdStart = GetGameTimer()
            Tags.holdItem = it
        else
            tear(it)
        end
    end
    if Tags.holdStart then
        if Tags.holdItem ~= it then
            Tags.holdStart = nil
            ui('hold', { p = 0 })
        elseif IsDisabledControlPressed(0, 38) then
            local p = math.min(1, (GetGameTimer() - Tags.holdStart) / Tags.holdMs)
            if Tags.frame % 2 == 0 then ui('hold', { p = p }) end
            if p >= 1 then tear(it) end
        else
            Tags.holdStart = nil
            ui('hold', { p = 0 })
        end
    end

    -- the tag is pinned beside the crosshair (lemon_ui), so no positions are sent
    Tags.frame = Tags.frame + 1
end

local function startTargeting()
    if state.isActive() or not canTarget() then return end

    state.setActive(true)
    ui('active', { on = true })

    local flag = 511
    local hit, entityHit, endCoords, distance, lastEntity, entityType, entityModel, hasTarget, zonesChanged
    local zones = {}

    CreateThread(function()
        local dict, texture = utils.getTexture()
        local lastCoords

        while state.isActive() do
            lastCoords = endCoords == vec0 and lastCoords or endCoords or vec0

            if debug then
                DrawMarker(28, lastCoords.x, lastCoords.y, lastCoords.z, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.2, 0.2,
                    0.2,
                    ---@diagnostic disable-next-line: param-type-mismatch
                    255, 42, 24, 100, false, false, 0, true, false, false, false)
            end

            utils.drawZoneSprites(dict, texture)
            if Tags.shown then tagFrame() end

            Wait(0)
        end

        SetStreamedTextureDictAsNoLongerNeeded(dict)
    end)

    while state.isActive() do
        if not canTarget() then
            state.setActive(false)
            break
        end

        local playerCoords = GetEntityCoords(cache.ped)
        hit, entityHit, endCoords = lib.raycast.fromCamera(flag, 4, 20)
        distance = #(playerCoords - endCoords)

        if entityHit ~= 0 and entityHit ~= lastEntity then
            local success, result = pcall(GetEntityType, entityHit)
            entityType = success and result or 0
        end

        if entityType == 0 then
            local _flag = flag == 511 and 26 or 511
            local _hit, _entityHit, _endCoords = lib.raycast.fromCamera(_flag, 4, 20)
            local _distance = #(playerCoords - _endCoords)

            if _distance < distance then
                flag, hit, entityHit, endCoords, distance = _flag, _hit, _entityHit, _endCoords, _distance

                if entityHit ~= 0 then
                    local success, result = pcall(GetEntityType, entityHit)
                    entityType = success and result or 0
                end
            end
        end

        nearbyZones, zonesChanged = utils.getNearbyZones(endCoords)

        local entityChanged = entityHit ~= lastEntity
        local newOptions = (zonesChanged or entityChanged or menuChanged) and true

        if entityHit > 0 and entityChanged then
            currentMenu = nil

            if flag ~= 511 then
                entityHit = HasEntityClearLosToEntity(entityHit, cache.ped, 7) and entityHit or 0
            end

            if lastEntity ~= entityHit and debug then
                if lastEntity then
                    SetEntityDrawOutline(lastEntity, false)
                end

                if entityType ~= 1 then
                    SetEntityDrawOutline(entityHit, true)
                end
            end

            if entityHit > 0 then
                local success, result = pcall(GetEntityModel, entityHit)
                entityModel = success and result
            end
        end

        if hasTarget and (zonesChanged or entityChanged and hasTarget > 1) then
            Tags.hide()

            if entityChanged then options:wipe() end

            if debug and lastEntity > 0 then SetEntityDrawOutline(lastEntity, false) end

            hasTarget = false
        end

        if newOptions and entityModel and entityHit > 0 then
            options:set(entityHit, entityType, entityModel)
        end

        lastEntity = entityHit
        currentTarget.entity = entityHit
        currentTarget.coords = endCoords
        currentTarget.distance = distance
        local hidden = 0
        local totalOptions = 0

        for k, v in pairs(options) do
            local optionCount = #v
            local dist = k == '__global' and 0 or distance
            totalOptions += optionCount

            for i = 1, optionCount do
                local option = v[i]
                local hide = shouldHide(option, dist, endCoords, entityHit, entityType, entityModel)

                if option.hide ~= hide then
                    option.hide = hide
                    newOptions = true
                end

                if hide then hidden += 1 end
            end
        end

        if zonesChanged then table.wipe(zones) end

        for i = 1, #nearbyZones do
            local zoneOptions = nearbyZones[i].options
            local optionCount = #zoneOptions
            totalOptions += optionCount
            zones[i] = zoneOptions

            for j = 1, optionCount do
                local option = zoneOptions[j]
                local hide = shouldHide(option, distance, endCoords, entityHit)

                if option.hide ~= hide then
                    option.hide = hide
                    newOptions = true
                end

                if hide then hidden += 1 end
            end
        end

        if newOptions then
            if hasTarget == 1 and (totalOptions - hidden) > 1 then
                hasTarget = true
            end

            if hasTarget and hidden == totalOptions then
                if hasTarget and hasTarget ~= 1 then
                    hasTarget = false
                    Tags.hide()
                end
            elseif menuChanged or hasTarget ~= 1 and hidden ~= totalOptions then
                hasTarget = options.size

                if currentMenu and options.__global[1]?.name ~= 'builtin:goback' then
                    table.insert(options.__global, 1,
                        {
                            icon = 'fa-solid fa-circle-chevron-left',
                            label = locale('go_back'),
                            name = 'builtin:goback',
                            menuName = currentMenu,
                            openMenu = 'home'
                        })
                end

                -- one bad option must never kill the targeting loop
                local ok, err = pcall(Tags.show, zones)
                if not ok then lib.print.error(('tag failed: %s'):format(err)) end
            end

            menuChanged = false
        elseif Tags.shown and GetGameTimer() >= Tags.recheckAt then
            -- blocked reasons change as you move and pick things up
            Tags.recheckAt = GetGameTimer() + 500
            pcall(sendStrips)
        end

        if not hasTarget or hasTarget == 1 then
            flag = flag == 511 and 26 or 511
        end

        Wait(hit and 50 or 100)
    end

    if lastEntity and debug then
        SetEntityDrawOutline(lastEntity, false)
    end

    Tags.hide()
    ui('active', { on = false })
    table.wipe(currentTarget)
    options:wipe()

    if nearbyZones then table.wipe(nearbyZones) end
end

-- Hold Left Alt (or toggle with ox_target:toggleHotkey) to look for things to use.
do
    ---@type KeybindProps
    local keybind = {
        name = 'ox_target',
        defaultKey = GetConvar('ox_target:defaultHotkey', 'LMENU'),
        defaultMapper = 'keyboard',
        description = locale('toggle_targeting'),
    }

    if toggleHotkey then
        function keybind:onPressed()
            if state.isActive() then return state.setActive(false) end
            CreateThread(startTargeting)
        end
    else
        function keybind:onPressed() CreateThread(startTargeting) end
        function keybind:onReleased() state.setActive(false) end
    end

    lib.addKeybind(keybind)
end

-- The old menu (ox_target's own web page) is no longer shown; its callback stays for anything that posts to it.
RegisterNUICallback('select', function(data, cb)
    cb(1)
    selectOption(data[1], data[2], data[3])
end)
