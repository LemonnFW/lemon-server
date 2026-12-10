-- Pillbox Hill Medical Center interior.
-- GTA V's own upper-floor hospital (the story-mode RC12B interior), with Jobscraft's
-- cleaned-up models (no debris, fixed doors and elevator) streamed over the originals.
-- Source: https://github.com/jobscraft/PillboxHospital-by-Jobscraft (v1.2, free, no licence stated),
-- plus the entrance doors from https://github.com/jobscraft/PillboxHospital-doors (two .ymap files).
-- Run it on our own server only; it is NOT part of the Lemon package we sell.

fx_version 'cerulean'
game 'gta5'

name 'pillbox_hospital'
author 'Jobscraft (models); Lemon (loader)'
description 'Pillbox Hill Medical Center interior'
version '1.2.0'

this_is_a_map 'yes'

client_script 'client/ipl.lua'

-- everything in stream/ is streamed automatically
