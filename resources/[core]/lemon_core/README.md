# lemon_core

The Lemon core: characters, money, jobs and gangs, player data, the connection queue and vehicle persistence. Every `lemon_*` resource is built on it.

Scripts written for Qbox or QBCore run on it unchanged: it answers to `qbx_core` and `qb-core` through the compatibility layer in `compat/`.

## Layout

| Folder | What's in it |
|---|---|
| `client/`, `server/`, `shared/` | The core itself |
| `config/` | Settings you can change: `client.lua`, `server.lua`, `shared.lua`, `queue.lua` |
| `data/` | Jobs, gangs, vehicles, weapons, starting locations and nationalities. Edit `data/jobs.lua` and `data/gangs.lua` to add your own |
| `modules/` | Helper libraries other resources load (`@lemon_core/modules/lib.lua`, `hooks.lua`, `playerdata.lua`) |
| `compat/` | The compatibility layer: `exports.lua` (every export also answers as `qbx_core`), `qb/` (the QBCore object and its events), `inventory-import.lua` (moves old qb-inventory items into ox_inventory) |
| `sql/` | The database tables |
| `locales/` | Translations |

## Install

1. Import `sql/lemon_core.sql` into your database.
2. In server.cfg, `ensure lemon_core` after ox_lib and oxmysql, and before ox_inventory.
3. Keep `setr inventory:framework "qbx"`: ox_inventory drives lemon_core through its Qbox bridge.
4. `add_ace resource.lemon_core command allow`.

## Settings (server.cfg)

Each setting has a `lemon:` name. The older `qbx:` name still works if the `lemon:` one isn't set, so existing server.cfg files keep working.

| Setting | Default | What it does |
|---|---|---|
| `lemon:enablequeue` | `true` | The connection queue when the server is full |
| `lemon:enablebridge` | `true` | The QBCore compatibility object (`compat/qb/`) |
| `lemon:max_jobs_per_player` / `lemon:max_gangs_per_player` | `1` | How many jobs / gangs one character can hold |
| `lemon:setjob_replaces` / `lemon:setgang_replaces` | `true` | Whether setting a job or gang replaces the current one |
| `lemon:enableVehiclePersistence` | `false` | Keep players' vehicles in the world across restarts |
| `lemon:vehiclePersistenceType` | `semi` | `semi` or `full` |
| `lemon:bucketlockdownmode` | `inactive` | Entity lockdown in the main routing bucket |
| `lemon:cleanPlayerGroups` | `false` | Remove jobs and gangs that no longer exist from saved characters |
| `lemon:discordlink` | `our Discord` | The Discord shown in kick messages |
| `lemon:logAvatar` | (none) | Avatar picture for core logs posted to Discord |
| `lemon:motd` | (none) | A message shown to players when they load in |
| `lemon:allowmethodoverrides` / `lemon:disableoverridewarning` | `true` / `false` | Whether other scripts may override player methods |

## For script authors

- Lemon code: `exports.lemon_core:Fn()`, `dependencies { 'lemon_core' }`, `'@lemon_core/modules/lib.lua'`.
- Qbox code: `exports.qbx_core:Fn()` and `dependencies { 'qbx_core' }` work as they are.
- QBCore code: `exports['qb-core']:GetCoreObject()` works as it is.
- Events keep their names (`QBCore:*`, `qbx_core:client:*`, `qbx_core:server:*`), so listeners written for either framework fire.
- A few things need the real resource name and can't be aliased: `@qbx_core/...` file includes, `LoadResourceFile('qbx_core', ...)` and `lib.checkDependency('qbx_core', ...)`. Point those at `lemon_core`.

## Licence and credits

lemon_core is free software under the GNU GPL v3.0 or later ([LICENSE](LICENSE)). If you share a server that includes it, ship this resource's source with it, unescrowed. The `lemon_*` resources are separate work and aren't covered by this licence. Credits and the history of this code are in [NOTICE.md](NOTICE.md).
