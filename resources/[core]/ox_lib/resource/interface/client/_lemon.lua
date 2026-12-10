--[[
    [LEMON PATCH] ox_lib's popups are drawn by lemon_ui, in the server's theme.

    While lemon_ui is started, the messages ox_lib's interface sends to its own page for the text
    prompt, alert dialog, input dialog, context menu, list menu and skill check go to
    exports.lemon_ui:Ox instead, and lemon_ui sends the player's answers back as the local event
    'lemon_ui:ox', which runs ox_lib's own NUI callback for it. Every other ox_lib file is untouched:
    their registries, promises and callbacks work exactly as upstream.

    The file name starts with "_" so it loads before the other interface files. Re-apply after
    updating ox_lib (see PATCHES.md).
]]

local FORWARD = {
    textUi = true, textUiHide = true,
    sendAlert = true, closeAlertDialog = true,
    openDialog = true, closeInputDialog = true,
    showContext = true, hideContext = true,
    setMenu = true, closeMenu = true,
    startSkillCheck = true, skillCheckCancel = true,
}
-- interface files whose focus calls are for the popups above (radial keeps ox's own page)
local FILES = { alert = true, input = true, context = true, menu = true, skillcheck = true }

local function lemon() return GetResourceState('lemon_ui') == 'started' end

local callbacks = {}
local registerNui, sendNui, sendNuiRaw = RegisterNUICallback, SendNUIMessage, SendNuiMessage

function RegisterNUICallback(name, fn)
    callbacks[name] = fn
    return registerNui(name, fn)
end

function SendNUIMessage(msg)
    if type(msg) == 'table' and FORWARD[msg.action] and lemon() then
        return exports.lemon_ui:Ox(msg)
    end
    return sendNui(msg)
end

function SendNuiMessage(raw)
    if lemon() then
        local ok, msg = pcall(json.decode, raw)
        if ok and type(msg) == 'table' and FORWARD[msg.action] then return exports.lemon_ui:Ox(msg) end
    end
    return sendNuiRaw(raw)
end

AddEventHandler('lemon_ui:ox', function(name, data)
    local fn = callbacks[name]
    if fn then fn(data, function() end) end
end)

-- The popups must not focus ox_lib's own (now unused) page: lemon_ui handles focus for them.
CreateThread(function()
    local set, reset = lib.setNuiFocus, lib.resetNuiFocus
    local function forwarded()
        local info = debug.getinfo(3, 'S')
        local file = info and info.source and info.source:match('interface/client/(%w+)%.lua')
        return file ~= nil and FILES[file] == true and lemon()
    end
    lib.setNuiFocus = function(...)
        if forwarded() then return end
        return set(...)
    end
    lib.resetNuiFocus = function(...)
        if forwarded() then return end
        return reset(...)
    end
end)
