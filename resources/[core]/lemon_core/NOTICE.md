# Notices

lemon_core is based on **qbx_core 1.24.1** by the Qbox Project (https://github.com/Qbox-project/qbx_core), licensed under the GNU General Public License v3.0 or later. lemon_core is distributed under the same licence; see [LICENSE](LICENSE).

## Changes by Lemon

- **2026-12-03:** renamed to lemon_core. It also answers to `qbx_core` and `qb-core`, so existing scripts keep working.
- **2026-12-10:** restructured as the Lemon core:
  - The compatibility layer moved into `compat/` (the QBCore bridge, the `qbx_core` export aliases and the qb-inventory import).
  - Editable data moved into `data/`, and the database tables into `sql/`.
  - Server settings gained `lemon:` names, with `qbx:` kept as a fallback.
  - The internal state table was renamed.
  - The startup message no longer downloads upstream service messages.
  - Lemon's own release line starts at 2.0.0.
- **2026-12-13:** vehicles get 4 seconds (was 1) to take their plate and properties when spawned (`modules/lib.lua`, `config/client.lua`).
- Other fixes and features are listed in the Lemon repository's history.

## Third-party code inside

These parts keep their own copyright and licence notices in the files:

| File | From | Licence |
|---|---|---|
| `modules/hooks.lua`, part of `compat/qb/client/functions.lua` | Overextended (Linden, Dunak, Luke and contributors) | LGPL-3.0-or-later ([LICENSES/](LICENSES/)) |
| `shared/functions.lua` (part) | Overextended | MIT |
| `compat/inventory-import.lua`, part of `compat/qb/shared/compat.lua` | Overextended (ox_inventory) | as noted in the file |
