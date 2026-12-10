--[[
    Lemon patch (see Lemon's PATCHES.md). Loaded after ox_doorlock's own client files.
      - lib.notify goes to Lemon's notifications.
      - The closest door feeds lemon_ui overlay 'doorslip' (LOCKED / OPEN, its name,
        and E when you're likely allowed), in place of the floating lock sprite.
]]

local lemonUi = function() return GetResourceState('lemon_ui') == 'started' end

local oxNotify = lib.notify
lib.notify = function(data)
    if not lemonUi() or type(data) ~= 'table' then return oxNotify(data) end
    exports.lemon_ui:Notify({ title = data.title, description = data.description, type = data.type })
end

--- Tags (hold Left Alt) owns E while it's up; the door shouldn't toggle then.
function LemonTagsActive()
    return IsControlPressed(0, 19) or IsDisabledControlPressed(0, 19)
end

--- A best guess for the hint only; the server decides.
local function likelyAllowed(door)
    local pd = exports.lemon_core:GetPlayerData()
    if door.groups and pd then
        for _, g in ipairs({ pd.job, pd.gang }) do
            local need = g and door.groups[g.name]
            if need and (g.grade and (g.grade.level or 0) or 0) >= need then return true end
        end
    end
    if door.items then
        for _, it in ipairs(door.items) do
            local name = type(it) == 'table' and it.name or it
            local meta = type(it) == 'table' and it.metadata or nil
            if (exports.ox_inventory:Search('count', name, meta) or 0) > 0 then return true end
        end
    end
    return door.passcode ~= nil
end

local shown = nil
CreateThread(function()
    while true do
        local d = ClosestDoor
        local key = nil
        if d and d.distance and d.distance < d.maxDistance and not d.hideUi then
            key = ('%s:%s'):format(d.id, d.state)
            if key ~= shown and lemonUi() then
                exports.lemon_ui:Send('doorslip', 'show', {
                    name = d.name and d.name:gsub('_', ' ') or nil, zone = d.zone, locked = d.state == 1,
                    canUse = likelyAllowed(d), breached = GlobalState['lemon_doors:breached'] and GlobalState['lemon_doors:breached'][tostring(d.id)] or false,
                })
            end
        end
        if key ~= shown then
            if not key and lemonUi() then exports.lemon_ui:Send('doorslip', 'hide') end
            shown = key
        end
        Wait(200)
    end
end)
