--[[
    Lemon: lemon_core still answers to its old name.

    Every export this resource registers is also registered as exports.qbx_core:<name>, so scripts written
    for Qbox (ox_inventory, ox_target, qbx_vehicles, anything from the community) keep working unchanged.
    `provide 'qbx_core'` in fxmanifest.lua covers dependency checks; FiveM does not alias exports on its
    own, so this file does it the same way the qb-core bridge does (compat/qb/shared/export-function.lua).

    Loaded first in shared_scripts so it wraps every exports(...) call in this resource.
]]

local ALIASES = { 'qbx_core' }
local register = exports

exports = setmetatable({}, {
    -- exports.some_resource:Fn() keeps working inside lemon_core
    __index = function(_, resource) return register[resource] end,
    -- exports('Name', fn) registers under lemon_core and every alias
    __call = function(_, name, fn)
        register(name, fn)
        for i = 1, #ALIASES do
            AddEventHandler(('__cfx_export_%s_%s'):format(ALIASES[i], name), function(setCB)
                setCB(fn)
            end)
        end
    end,
})
