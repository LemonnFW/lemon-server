-- [LEMON PATCH] the core is lemon_core (a fork of qbx_core that answers to exports.qbx_core)
if not lib.checkDependency('lemon_core', '1.18.0', true) then return end

local QBX = exports.qbx_core
local utils = require 'client.utils'

---@diagnostic disable-next-line: duplicate-set-field
function utils.hasPlayerGotGroup(filter)
    return QBX:HasGroup(filter)
end
