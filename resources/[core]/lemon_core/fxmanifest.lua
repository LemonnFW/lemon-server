fx_version 'cerulean'
game 'gta5'

name 'lemon_core'
author 'Lemon'
description 'The Lemon core: characters, money, jobs and gangs, player data, the queue and vehicle persistence. Speaks Qbox and QBCore through compat/.'
-- Lemon's own release line. Scripts that check for a minimum core version (ox_inventory, ox_target,
-- qbx_vehicles) ask for 1.18 or newer, which every Lemon release satisfies.
version '2.0.0'

-- The base server's version (the lemon-server download: [core], [standalone], server.cfg, sql). lemon_bridge
-- compares it with the latest base and says in the console when there's a newer one. Notes: your dashboard.
lemon_base '1.0.3'

ox_lib 'locale'

-- ---------------------------------------------------------------------------
-- The core
-- ---------------------------------------------------------------------------

shared_scripts {
    '@ox_lib/init.lua',
    'compat/exports.lua',    -- first: every export is also registered under qbx_core
    'modules/lib.lua',
    'shared/locale.lua',
    'shared/functions.lua',
}

client_scripts {
    'client/main.lua',
    'client/groups.lua',
    'client/functions.lua',
    'client/loops.lua',
    'client/events.lua',
    'client/character.lua',
    'client/discord.lua',
    'client/vehicles.lua',
    'compat/qb/client/main.lua',
}

server_scripts {
    '@oxmysql/lib/MySQL.lua',
    'server/banner.lua',
    'server/main.lua',
    'server/groups.lua',
    'server/functions.lua',
    'server/player.lua',
    'server/events.lua',
    'server/commands.lua',
    'server/loops.lua',
    'server/character.lua',
    'server/vehicles.lua',
    'compat/inventory-import.lua',
    'compat/qb/server/main.lua',
}

-- files clients load with require (server files are read straight from disk)
files {
    'modules/*.lua',
    'data/*.lua',
    'shared/main.lua',
    'config/client.lua',
    'config/shared.lua',
    'compat/qb/client/functions.lua',
    'compat/qb/client/drawtext.lua',
    'compat/qb/client/events.lua',
    'compat/qb/shared/main.lua',
    'compat/qb/shared/export-function.lua',
    'locales/*.json',
}

dependencies {
    '/server:10731',
    '/onesync',
    'ox_lib',
    'oxmysql',
}

-- ---------------------------------------------------------------------------
-- Compatibility: scripts written for Qbox or QBCore find lemon_core under those names
-- (exports are aliased in compat/exports.lua; the QBCore object lives in compat/qb/)
-- ---------------------------------------------------------------------------
provide 'qbx_core'
provide 'qb-core'

lua54 'yes'
use_experimental_fxv2_oal 'yes'
