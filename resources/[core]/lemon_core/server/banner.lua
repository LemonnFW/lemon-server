--[[
    The Lemon core's startup line in the server console: the version and what loaded.
    Nothing is fetched from the internet.
]]

CreateThread(function()
    Wait(1000) -- after the other startup output
    local version = GetResourceMetadata(cache.resource, 'version', 0) or '?'
    local count = function(t) local n = 0 for _ in pairs(t or {}) do n = n + 1 end return n end
    local jobs, gangs = 0, 0
    pcall(function() jobs = count(exports[cache.resource]:GetJobs()) end)
    pcall(function() gangs = count(exports[cache.resource]:GetGangs()) end)
    print(('^3Lemon core^7 %s ready: %d jobs, %d gangs. Qbox and QBCore scripts are answered through compat/.^7'):format(version, jobs, gangs))
end)
