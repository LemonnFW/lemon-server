-- Turn on GTA's Pillbox hospital interior and turn off the story-mode exterior states
-- that would hide it (same IPL set as Jobscraft's ipl.lua).
CreateThread(function()
    RemoveIpl('rc12b_fixed')
    RemoveIpl('rc12b_destroyed')
    RemoveIpl('rc12b_default')
    RequestIpl('rc12b_hospitalinterior_lod')
    RequestIpl('rc12b_hospitalinterior')
end)
