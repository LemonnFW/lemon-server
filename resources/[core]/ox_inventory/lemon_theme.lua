--[[
    [LEMON PATCH] The server's UI theme (lemon_ui: /uitheme, GlobalState.lemonTheme) for the
    inventory page: it asks once when it loads, and we push every change after that.
]]

RegisterNUICallback('lemonTheme', function(_, cb)
    cb(GlobalState.lemonTheme or 'paper')
end)

AddStateBagChangeHandler('lemonTheme', 'global', function(_, _, value)
    SendNUIMessage({ action = 'lemonTheme', data = value or 'paper' })
end)
