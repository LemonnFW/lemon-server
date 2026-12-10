--[[
    Lemon patch (see Lemon's PATCHES.md). Loaded before ox_doorlock's server/main.lua.
      - LemonCanPick: only doors ticked "lockpick", and never official doors
        (police, EMS, prison), are pickable; checked on the server.
      - LemonBreached: a breached door (lemon_doors) can't be locked until it's repaired.
      - lemonForceState: lemon_doors opens a breached door without anyone's keys.
]]

local official = { police = true, bcso = true, sasp = true, ambulance = true, doc = true }

function LemonOfficialDoor(door)
    if type(door.groups) ~= 'table' then return false end
    for g in pairs(door.groups) do if official[g] then return true end end
    return false
end

function LemonCanPick(door)
    return door.lockpick == true and not LemonOfficialDoor(door)
end

function LemonBreached(id)
    local b = GlobalState['lemon_doors:breached']
    return type(b) == 'table' and b[tostring(id)] == true
end

exports('lemonForceState', function(id, state)
    source = nil -- no player: ox_doorlock treats it as the server
    return exports[GetCurrentResourceName()]:setDoorState(id, state)
end)
