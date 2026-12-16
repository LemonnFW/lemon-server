# Lemon server

The base server for **Lemon**, the plug-and-play custom FiveM roleplay server: `server.cfg`, a blank `secrets.cfg`, the database
setup, and every resource Lemon runs on. The Lemon scripts themselves are not in this repo: you get them
from the Cfx portal with your subscription and put them in `resources/[lemon]`.

```
SETUP.md          step by step setup guide
server.cfg        load order and settings
secrets.cfg       licence key, database, webhooks, tokens (blank: fill it in, never commit it filled)
sql/              one-time database setup
PATCHES.md        what Lemon changed in the third-party resources below
resources/
├─ [cfx]/         mapmanager, spawnmanager, baseevents
├─ [core]/        lemon_core, ox_lib, oxmysql, ox_inventory, ox_target, qbx_vehicles, cfxlua-require
├─ [standalone]/  pma-voice, bob74_ipl, illenium-appearance, ox_doorlock, rpemotes-reborn
├─ [assets]/      maps by other authors, included with permission (credits in its CREDITS.md)
└─ [lemon]/       the Lemon scripts from the Cfx portal (empty here)
```

## Install

**[Download the server](https://github.com/LemonnFW/lemon-server/archive/refs/heads/main.zip)**,
then follow the **[setup guide](SETUP.md)**.

Join the **[Lemon Discord](https://discord.gg/BWv9KX2jUN)** for help and update news.

## Licences

The third-party resources keep their own licences (each folder's `LICENSE`). `lemon_core` is based on
Qbox's qbx_core and is GPL-3.0: see its `NOTICE.md`. Maps are credited in `resources/[assets]/CREDITS.md`.
The Lemon scripts are licensed separately through your subscription and are not covered here.
