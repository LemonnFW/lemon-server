# Lemon server

The base server for the **Lemon** roleplay framework: `server.cfg`, a blank `secrets.cfg`, the database
setup, and every resource Lemon runs on. The Lemon scripts themselves are not in this repo: you get them
from the Cfx portal with your subscription and put them in `resources/[lemon]`.

```
server.cfg        load order and settings
secrets.cfg       licence key, database, webhooks, tokens (blank: fill it in, never commit it filled)
sql/              one-time database setup
PATCHES.md        what Lemon changed in the third-party resources below
resources/
├─ [cfx]/         mapmanager, spawnmanager, baseevents
├─ [core]/        lemon_core, ox_lib, oxmysql, ox_inventory, ox_target, qbx_vehicles, cfxlua-require
├─ [standalone]/  pma-voice, bob74_ipl, illenium-appearance, ox_doorlock, rpemotes-reborn
├─ [assets]/      maps (some you download yourself: see its README)
└─ [lemon]/       the Lemon scripts from the Cfx portal (empty here)
```

## Install

You need a recent FXServer build, MariaDB (or MySQL 8), and game build 3570.

1. **Database.** Edit the password in `sql/00_setup_database.sql`, then run, in order:
   1. `sql/00_setup_database.sql` as root.
   2. `resources/[core]/lemon_core/sql/lemon_core.sql`, imported into the `lemon` database.
   3. `sql/01_core_tables.sql`.

   The Lemon scripts create their own tables on first start.
2. **Secrets.** Fill in `secrets.cfg`: your licence key from portal.cfx.re and the MySQL connection
   string. Webhooks and Fivemanage tokens are optional. Then keep your filled copy out of git:
   `git update-index --skip-worktree secrets.cfg`
3. **Lemon scripts.** Download every `lemon_` script from the Cfx portal into `resources/[lemon]`.
4. **Maps.** Add the one map listed in `resources/[assets]/README.md` (the others are included).
5. **Owner.** At the bottom of `server.cfg`, uncomment `add_principal identifier.fivem:... group.god`
   and put in your own FiveM identifier. God can do everything admin can, plus the Economy Desk.
6. **Start** with OneSync on (`+set onesync on`, or txAdmin → Settings → FXServer) and connect.

Never put a `;` in a comment in `server.cfg` or `secrets.cfg`: FXServer treats it as a new command.

## Licences

The third-party resources keep their own licences (each folder's `LICENSE`). `lemon_core` is based on
Qbox's qbx_core and is GPL-3.0: see its `NOTICE.md`. Maps are credited in `resources/[assets]/CREDITS.md`.
The Lemon scripts are licensed separately through your subscription and are not covered here.
