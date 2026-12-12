# Patches to third-party resources

Re-apply these after updating the resource. Code patches are marked `[LEMON PATCH]`; config edits are listed below.

## lemon_core (our fork of qbx_core)

`[core]/lemon_core` is the Lemon core, based on Qbox **qbx_core 1.24.1** (GPL-3.0). Renamed 2026-12-03; restructured 2026-12-10 (layout below, version 2.0.0). It is open source: keep `LICENSE`, `LICENSES/` and `NOTICE.md` (the credits and change history), and ship its source. Don't escrow it. The paid, escrowed value lives in the `lemon_*` resources.

**Layout (2026-12-10):** the core in `client/ server/ shared/`; settings in `config/`; editable data (jobs, gangs, vehicles, weapons, locations, nationalities) in `data/`; the compatibility layer in `compat/` (`exports.lua` = qbx_core export aliases, `qb/` = the QBCore bridge, `inventory-import.lua`); tables in `sql/lemon_core.sql`. The internal state table is `Core` (was `QBX`), except `modules/playerdata.lua`, which keeps the public `QBX.PlayerData`. Paths other resources load stay put: `modules/lib.lua`, `modules/hooks.lua`, `modules/playerdata.lua`, `config/server.lua`, `data/nationalities.lua`.

**Compatibility.** Scripts written for Qbox or QBCore keep working unchanged:

- `provide 'qbx_core'` and `provide 'qb-core'` in `fxmanifest.lua` satisfy `dependencies` and resource-state checks.
- `compat/exports.lua` (loaded first) registers every export a second time as `exports.qbx_core:<name>`. FiveM's `provide` does not alias exports.
- The qb-core bridge still registers `exports['qb-core']`.
- Event names are unchanged: `QBCore:*`, `qbx_core:client:*`, `qbx_core:server:*`. Server settings are `lemon:*`, with the old `qbx:*` names still read as a fallback.
- `version` is Lemon's own (2.0.0 from the restructure). Scripts that check the core's version ask for 1.18 or newer, which it satisfies.

What `provide` can't cover, and needs the real name: `@qbx_core/...` file includes, `require '@qbx_core.modules.x'`, `LoadResourceFile('qbx_core', ...)`, `lib.checkDependency('qbx_core', ...)`, and resource aces (`add_ace resource.lemon_core ...`). Third-party scripts that use these are patched (see their sections: ox_inventory, ox_target, ox_doorlock, qbx_vehicles).

**Merging upstream fixes.** Compare against the qbx_core release, then re-apply the rows below by hand. Keep the renames:
- `exports.qbx_core:` → `exports.lemon_core:` inside the bridge.
- `source = 'lemon_core'` in logger calls.
- The `lemon_core/...` paths in messages.

There is no upstream version check, and `server/banner.lua` (was `motd.lua`) prints a Lemon startup line instead of downloading Qbox's service messages.

| File | Change | Why |
|---|---|---|
| `fxmanifest.lua` | `lemon_core`, Lemon author/description, version 2.0.0, `provide 'qbx_core'` / `'qb-core'`, `compat/exports.lua` first in `shared_scripts` | The Lemon core |
| `compat/exports.lua` (new) | Wraps `exports(...)` so each export is also registered as `qbx_core` | Backward compatibility |
|---|---|---|
| `server/commands.lua` (`/ooc`, `/me`) | Wrapped in `if GetConvar('lemon:qbxChat', 'false') == 'true'`, so they don't register by default | lemon_chat owns /ooc and /me (local range, staff far OOC, floating text). Set `lemon:qbxChat true` only if running without lemon_chat |
| `client/functions.lua` (`Notify`) | When `lemon_ui` is started, send to `exports.lemon_ui:Notify` and return early | All core notifications use the Lemon ticket UI instead of ox_lib's |
| `config/client.lua` | `startingApartment = false`, `pauseMapText = 'Lemon RP'`, Discord rich presence disabled | No qbx_spawn/apartments |
| `config/client.lua` | `useExternalCharacters = true` | `lemon_multichar` owns character select/creation; core's built-in registry is off |
| `config/server.lua` | `characterDataTables` trimmed to tables that exist: `playerskins`, `player_outfits`, `lemon_characters`, `player_groups`, `players` | Deleting a character cleans everything it owns, without warnings about npwd tables we don't run. **Add each new table that stores per-character rows here.** |
| `config/server.lua` | `AccountNumber` generator → `LS` + 10 digits | Same format as lemon_banking accounts (was `US0…QBX…`) |
| `config/server.lua` | `getSocietyAccount` / `removeSocietyMoney` → `exports.lemon_banking:GetSocietyBalance` / `RemoveSocietyMoney` | They called `Renewed-Banking`, which we don't run. Business accounts can fund paychecks if `money.paycheckSociety = true` |
| `config/server.lua` | `sendPaycheck` passes reason `Paycheck: <job label>` | Paychecks show by name on bank statements |
| `config/server.lua` | `characterDataTables` += `lemon_bank_cards`, `lemon_bank_members`, `lemon_bank_accounts` (owner), `lemon_bank_credit` | Deleting a character removes their cards, savings, owned shared accounts and score. **`lemon_bank_loans` is deliberately not listed** (2026-12-10): a deleted character's unpaid loan stays on file, defaults, and blocks lending to the player's other characters |
| `config/server.lua` | `characterDataTables` += `lemon_phone_contacts` (owner), `lemon_phone_settings`, `lemon_phone_mail`, `lemon_phone_profiles`, `lemon_phone_media`, `lemon_phone_listings`, `lemon_phone_shadow`, `lemon_network` | Deleting a character removes their phone data and what NPC contacts remember about them |
| `config/server.lua` | `giveVehicleKeys` → `exports.lemon_vehiclekeys:GiveTempKey`, `setVehicleLock` → `exports.lemon_vehiclekeys:SetLocked` | Both pointed at `qbx_vehiclekeys`, which we don't run; admin `/car` would error. Keys are physical items now |
| `config/client.lua` | `hasKeys` (QB bridge) asks `exports.lemon_vehiclekeys:HasKey(vehicle)` when lemon_vehiclekeys is started | Without it, QB-bridge scripts asking "does this player have keys?" always got yes, because qbx_vehiclekeys isn't running |
| `data/jobs.lua` | Added `mech_burton`, `mech_hayes`, `mech_sandy` (copies of `mechanic`, grade 4 = boss, off duty by default) | lemon_mechanic: each player-owned shop is its own job, so each gets its own lemon_banking business account |
| `config/server.lua` | `characterDataTables` += `lemon_ems_stats`, `lemon_police_notes`, `lemon_police_dna` | Deleting a character removes their EMS record, MDT notes and DNA profile (case files and evidence stay: they belong to the department) |
| `data/jobs.lua` | Added `dmv` (type `dmv`, off duty by default): Examiner, Senior Examiner | lemon_licenses player examiners |
| `config/server.lua` | `characterDataTables` += `lemon_licenses`, `lemon_licenses_points`, `lemon_licenses_apps`, `lemon_guns_orders` | Deleting a character removes their licences, points, applications and gun orders (registry, ballistics and stolen reports stay: they're police records) |
| `data/jobs.lua` | Added `doj` (type `doj`, off duty by default): Clerk, Public Defender, Prosecutor, Judge, Chief Justice | lemon_doj court staff; the old `judge` / `lawyer` jobs stay (a `lawyer` can defend) |
| `data/jobs.lua` | Added `realestate` (Dynasty 8, type `realestate`, off duty by default): Agent, Senior Agent, Broker | lemon_housing realtors (small retainer; commission on each deal) |
| `config/server.lua` | `characterDataTables` += `lemon_housing_storage` | Deleting a character removes their boxed-up belongings record. Homes they held are vacated by lemon_housing at the next start (the unit row stays) |
| `config/queue.lua` (`subQueues`) | `[LEMON PATCH]` A **VIP Queue** sub-queue between Admin and Regular, using `exports.lemon_store:IsVip(source)` (skipped when lemon_store isn't started) | lemon_store VIP: priority queue |
| `config/server.lua` | `characterDataTables` += `lemon_dept_duty`, `lemon_dept_apps`, `lemon_dept_certs`, `lemon_dept_bonuses` (column `cid`) | Deleting a character removes their shifts, applications, certifications and bonuses |
| `config/server.lua` | `characterDataTables` += `lemon_racing_racers`, `lemon_racing_times`, `lemon_racing_ratings`, `lemon_racing_results` (column `cid`) | Deleting a character removes their Redline account, best times, route ratings and race history |
| `config/server.lua` | `characterDataTables` += `lemon_crime_heat`, `lemon_crime_daily`, `lemon_crime_payouts` | Deleting a character removes their heat, daily laundering/fence totals and pending laundered payouts |
| `config/server.lua` | `characterDataTables` += `{'lemon_restoration_projects', 'owner'}` | Deleting a character removes their restoration project (the car Teddy gave them) |
| `data/jobs.lua` (`police`, `bcso`, `sasp`) | `defaultDuty = false` | lemon_police: officers clock on at a station; no paycheck until they do |
| `data/jobs.lua` (`ambulance`) | `defaultDuty = false` | lemon_ems: medics clock on in the Pillbox staff room; no paycheck until they do |
| `server/loops.lua` (`pay`) | When `lemon_economy` is started, the paycheck amount is `exports.lemon_economy:Wage(job, grade)` instead of the grade's `payment` | Wages are set live in the Economy Manager. Patched here (not in `sendPaycheck`) so a business-funded paycheck debits the same amount the employee receives. A grade still needs a `payment` above 0 in `shared/jobs.lua` to be paid at all |

## ox_lib

| File | Change | Why |
|---|---|---|
| `resource/interface/client/progress.lua` (`lib.progressBar`, `lib.progressCircle`, `lib.cancelProgress`, `lib.progressActive`) | When `lemon_progressbar` is started, they forward to `exports.lemon_progressbar:Progress / Cancel / IsActive` and return; ox's own runner is the fallback | Every progress action from any script (ox_inventory items, qbx, ox_lib users) runs in lemon_progressbar with Lemon's gauge. (An earlier version only swapped the drawn bar: ox_lib then never finished, because it waits for its own screen's `progressComplete` callback.) |
| `resource/interface/client/_lemon.lua` (new) | While `lemon_ui` is started, the messages for the text prompt, alert dialog, input dialog, context menu, list menu and skill check go to `exports.lemon_ui:Ox` instead of ox_lib's page. Answers come back as the local event `lemon_ui:ox` and run ox_lib's own NUI callbacks. The file wraps `SendNUIMessage` / `SendNuiMessage` / `RegisterNUICallback` and skips `lib.setNuiFocus` for those popups. Its name starts with `_` so it loads first; the other ox_lib files are untouched | Every ox_lib popup, from any resource (ours, ox_inventory, ox_doorlock, qbx_core, illenium-appearance), is drawn by Lemon in the server's UI theme. The radial menu still uses ox_lib's page |
| `resource/interface/client/notify.lua` (`lib.notify`) | When `lemon_ui` is started, send to `exports.lemon_ui:Notify` (title, description, type, duration; `inform` becomes `info`) and return early | Every ox_lib notification, from any resource, client or server (`ox_lib:notify`), shows as a Lemon notification. Falls back to ox's own if lemon_ui is stopped |

## ox_inventory

| File | Change | Why |
|---|---|---|
| `modules/bridge/qbx/server.lua` (line 1) | `lib.checkDependency('lemon_core', '1.18.1')` | The core is `lemon_core`; `exports.qbx_core` and the `qbx_core:*` events still work through the alias |
| `data/items.lua` | Added `vehicle_key` (unstackable, 20 g, metadata `plate`, `cut`, `temp`) | lemon_vehicles physical keys |
| `web/images/vehicle_key.svg` | New icon | Key item image |
| `data/items.lua` | Added `siphon_hose` (300 g) | lemon_fuel siphoning |
| `data/items.lua` | Added `bank_card` (unstackable; metadata `cardId`, `last4`, `holder`, `cloned`) and `atm_skimmer` | lemon_banking cards and skimming |
| `web/images/bank_card.svg`, `atm_skimmer.svg` | New icons | Banking item images |
| `web/images/siphon_hose.svg` | New icon | Siphon hose image |
| `data/items.lua`, `web/images/wheelchair.svg`, `crutches.svg` | Added `wheelchair` (6 kg, `lemon_ems.useWheelchair`) and `crutches` (1.5 kg, `lemon_ems.useCrutches`) | lemon_ems kit: set-down wheelchair, crutches that replace the limp |
| `data/items.lua`, `web/images/zipties.svg`, `head_bag.svg` | Added `zipties` (50 g) and `head_bag` (cloth sack, 200 g) | lemon_police restraint for everyone; sold at hardware stores (lemon_shops) |
| `data/items.lua`, `web/images/wheel_clamp.svg`, `police_camera.svg` | Added `wheel_clamp` (4 kg) and `police_camera` (department camera, 800 g, `lemon_police.useCamera`) | lemon_police batch 3: wheel clamps and scene photos filed as evidence (armory) |
| `data/items.lua`, `web/images/road_cone.svg`, `road_barrier.svg`, `spike_strip.svg` | Added `road_cone` (1 kg), `road_barrier` (3.5 kg), `spike_strip` (2.5 kg), each used through `lemon_police.useScene` | lemon_police scene kit: placed props, traffic slowing, spike strips |
| `data/items.lua`, `web/images/vpn.svg` | Added `vpn` (VPN dongle, 40 g, unstackable) with icon | lemon_phone: carrying it unlocks Shadow (dark web) |
| `data/items.lua`, `web/images/sandwich.svg`, `chips.svg`, `coffee.svg`, `beer.svg` | Added `sandwich`, `chips`, `coffee`, `beer` consumables (hunger / thirst / stress through ox's qbx status bridge) | Sold by lemon_shops |
| `data/items.lua`, `web/images/tourniquet.svg`, `splint.svg`, `naloxone.svg`, `iv_kit.svg`, `medbag.svg`, `aed.svg` | Added `tourniquet`, `splint`, `naloxone`, `iv_kit`, `medbag` (unstackable), `aed` (unstackable) with icons | lemon_ems treatments and equipment (Pillbox supply cabinet) |
| `data/items.lua`, `web/images/id_card.svg`, `driver_license.svg`, `weapon_license.svg`, `pilot_license.svg`, `boat_license.svg`, `hunting_license.svg`, `fishing_license.svg` | Added the seven licence cards (unstackable, `consume = 0`, `client.export = 'lemon_licenses.showCard'`; metadata `cid`, `name`, `dob`, `number`, `classes`) | lemon_licenses: using a card shows it to you and the nearest player |
| `data/items.lua`, `web/images/fishing_rod.svg`, bait, `meat_*`, `pelt_*`, `fish_*` icons | Added `fishing_rod` (export `lemon_wild.useRod`), three baits, three meats, four hides, thirteen fish | lemon_wild hunting and fishing |
| `config/server.lua` | `characterDataTables` += `lemon_guns_orders`, `lemon_wild_tags`, `lemon_wild_catch` | Gun orders, hunting tags and fish limits go with the character |
| `data/items.lua`, `web/images/house_key.svg` | Added `house_key` (unstackable, 15 g; metadata `unit`, `v` lock version, `label`) | lemon_housing physical keys |
| `data/items.lua` (`black_money`), `web/images/black_money.svg` | Relabelled **Marked bills** (weight 0.1 per dollar, description, icon) | lemon_crime dirty money: banks, ATMs and tills don't take it |
| `data/items.lua`, `web/images/spark_plugs.svg`, `engine_oil.svg`, `oil_filter.svg`, `brake_pads.svg`, `sandpaper.svg`, `body_filler.svg`, `paint_can.svg`, `polish_compound.svg` | Added the eight restoration parts (300 / 1000 / 300 / 1200 / 50 / 900 / 1200 / 400 g). Icons are game-icons.net art (Delapouite, Lorc; CC BY 3.0), background removed and recoloured | lemon_restoration counter and stages |
| `data/items.lua`, `web/images/car_tyre.svg`, `car_battery.svg`, `clutch_kit.svg`, `suspension_kit.svg`, `engine_kit.svg`, `body_panel.svg`, `obd_scanner.svg` | Added the mechanic parts (tyre 9 kg, battery 14 kg, clutch kit, suspension kit, engine rebuild kit, body panel) and the `obd_scanner` tool (unstackable). Icons are game-icons.net art (Delapouite, Lorc; CC BY 3.0), recoloured | lemon_mechanic repairs and the scanner |
| `data/items.lua` (`dyed_bills`), `web/images/dyed_bills.svg` | New item **Dyed bills** (weight 0.1, red-stained roll icon) | lemon_robbery dye packs; Saint launders them at a worse cut, the fence won't buy them |
| `data/items.lua` (`door_ram`, `door_key`), `web/images/door_ram.svg`, `web/images/door_key.svg` | New **Door ram** (police locker) and **Key** (`client.export = 'lemon_doors.useKey'`, metadata keyring) | lemon_doors |
| `data/items.lua` (`radio`, `radio_battery`), `web/images/radio_battery.svg` | `radio` gets `client.export = 'lemon_radio.use'` and a description; new **Radio battery** (`server.export = 'lemon_radio.useBattery'`) | lemon_radio |
| `data/items.lua` (`safe_stack`, `bolt_cutters`), `web/images/safe_stack.svg`, `web/images/bolt_cutters.svg` | New items **Banded cash** (use: `lemon_robbery.openStack`, breaks the band into marked bills, finds a GPS tracker) and **Bolt cutters** (sold at hardware stores) | lemon_robbery back-room safes |
| `data/items.lua`, `web/images/jewellery.svg`, `gold_watch.svg`, `laptop.svg`, `phone_stolen.svg`, `painting.svg`, `tv.svg` | Added six loot items (laptop, painting and tv unstackable) | lemon_crime: goods only the fence buys (burglary and robberies drop them) |
| `data/items.lua`, `web/images/mdt_tablet.svg` | Added `mdt_tablet` (unstackable, 700 g, `client.export = 'lemon_departments.useTablet'`; metadata `owner`, `dept`) | lemon_departments: the department tablet |
| `data/items.lua`, `web/images/gun_cleaning_kit.svg` | Added `gun_cleaning_kit` (`consume = 0`, `client.export = 'lemon_guns.cleanKit'`) | lemon_guns weapon upkeep |
| `data/items.lua`, `web/images/handcuffs.svg`, `evidence_bag.svg`, `evidence.svg` | Added `handcuffs`, `evidence_bag`, `evidence` (unstackable; metadata `evidenceId`) | lemon_police restraint and evidence |
| `data/items.lua` (`vpn`) | Description quoted with double quotes | The apostrophe in "shouldn't" ended the single-quoted string and broke the whole item list |
| `fxmanifest.lua` (`files`) | Added `'web/images/*.svg'` | Lemon item icons are SVG; without this every one of them failed to load in the inventory and the shops |
| `data/weapons.lua` (`at_skin_wood`), `web/images/at_skin_wood.svg` | Icon for the wood grips (no PNG ships for it) | Ammu-Nation shelf and inventory showed a blank icon |
| `data/licenses.lua` | Replaced with `return {}`; the original is kept as `data/licenses.lua.upstream` | Removes ox's "Purchase weapon license" point at Ammu-Nation: lemon_licenses issues every licence |
| `data/crafting.lua` | Replaced with `return {}`; the original is kept as `data/crafting.lua.upstream` | Removes ox's debug crafting benches (no crafting until a Lemon crafting resource exists) |
| `data/shops.lua` | Replaced with `return {}`; the original is kept as `data/shops.lua.upstream` | lemon_shops runs every store (economy prices, stock, card payments). This also removes ox's police armoury, medicine cabinet, black market and vending machines until Lemon versions exist |
| `web/src/` (ox 2.48.1 web source) | Added to the repo so the UI can be rebuilt | The Lemon ledger skin. **After updating ox_inventory:** put the new `web/src` in place, re-apply every `[LEMON PATCH]` below, then `npm install` and `npm run build` in `web/` (npm, not bun; `web/.npmrc` sets `legacy-peer-deps` because ox's react-redux 8 declares React ≤18). Preview in a browser with `npm start` (launch entry `ox-inventory`, port 5190) |
| `web/src/index.scss`, `web/src/styles/*.scss` | ox's stylesheet replaced by Lemon partials: tokens, base, panel, slot, controls, tooltip, menu, hotbar | The ledger-sheet look: bone paper with a red margin line, Big Shoulders and Public Sans, ruled cells |
| `web/src/components/inventory/InventoryGrid.tsx` | Header markup: form label (`formLabel(type)`: PERSONAL EFFECTS, BOOT, GLOVEBOX, GROUND…), owner, load; `data-empty` on an inventory with no slots | Ledger header; an empty right-hand side draws no paper (its space is kept) |
| `web/src/components/inventory/InventorySlot.tsx` | Slot inner markup: hotbar number, count stamp (stacks only), weight, typed name; drop-target highlight as an ink outline | Ledger cells. Handlers, drag/drop, refs and the disabled-slot filter are unchanged |
| `web/src/components/inventory/InventoryHotbar.tsx` | Same inner markup as a slot | The hotbar strip matches the cells |
| `web/src/components/inventory/SlotTooltip.tsx` | Each detail line as `.ledger-row` (label and value in two spans) | Tooltip rows; same conditions and values |
| `web/src/components/utils/WeightBar.tsx` | Colour mixer replaced by `data-level` (`over` above 90% weight, `low` under 25% durability); fill clamped to 0–100% | The ruler gauge and durability line take their colour from the stylesheet |
| `web/src/components/utils/ItemNotifications.tsx` | Action text as a stamp with `data-tone` (`out` when it starts with the "Removed" locale) | Notifications as stamped ledger cells |
| `web/src/App.tsx` | Sample data replaced with Lemon items and a car boot, dev only (`import.meta.env.DEV`) | Browser preview; never in the build |
| `web/src/main.tsx`, `web/src/fontsource.d.ts`, `web/index.html`, `web/package.json` | Lemon fonts bundled via `@fontsource-variable`; Google Fonts and Roboto removed | No external font requests from the game |
| `web/vite.config.ts` | `css.preprocessorOptions.scss.loadPaths = [src]` | Sass can't resolve relative `@use` paths under the `[core]` folder name |
| `web/src/styles/_themes.scss` (new), `web/src/index.scss` (`@use 'styles/themes'`) | Modern and Futuristic versions of the ledger skin under `:root[data-theme='modern' / 'future']`, with the same token values as lemon_ui's `themes.css`. Paperwork is the skin as it was | The inventory follows the server's UI theme (`/uitheme`) |
| `web/src/main.tsx`, `web/src/fontsource.d.ts`, `web/package.json` | Sets `<html data-theme>` from the `lemonTheme` NUI message, asks once on load (`lemonTheme` callback), `?theme=` in the browser preview; bundles Geist, Chakra Petch and Share Tech Mono | Same |
| `lemon_theme.lua` (new), `fxmanifest.lua` (`client_script 'lemon_theme.lua'`) | The `lemonTheme` NUI callback returns `GlobalState.lemonTheme`; a state bag handler pushes changes | Same |
| `web/.gitignore` | `/build` removed | The server loads `web/build`, which is committed; new build files must not be silently ignored |
| `fxmanifest.lua` (`files`) | Added `'web/build/assets/*.woff2'` | Without it the skin's fonts never reach players |

## qbx_vehicles

Installed 1.4.2 from github.com/Qbox-project/qbx_vehicles.

| File | Change | Why |
|---|---|---|
| `fxmanifest.lua` | `'@qbx_core/modules/lib.lua'` → `'@lemon_core/modules/lib.lua'` | File includes need the real resource name |
| `server/main.lua` | `lib.checkDependency('lemon_core', '1.2.0', true)`; `require '@lemon_core.modules.hooks'` | Same: metadata and require paths aren't covered by `provide` |

Both ox_inventory's Qbox bridge and lemon_core vehicle persistence assert it, so it counts as core. Its table is created by `server-data/sql/01_core_tables.sql` (run once before first boot), with ox_inventory's `glovebox` and `trunk` columns already included.

## illenium-appearance (Lemon reskin)

Source: the user's redesign of upstream 5.6.1, installed from `illenium-appearance-redesign-main.zip`. Reviewed before install: no outbound HTTP, no dynamic code loading. `ExecuteCommand("list_aces")` only runs if `Config.EnableACEPermissions` is on (upstream feature).

| File | Change | Why |
|---|---|---|
| `shared/theme.lua` | Two palettes added: `lemon_modern`, `lemon_future` | The appearance editor follows the server's UI theme |
| `game/nui.lua` (`get_theme_configuration`) | `[LEMON PATCH]` Returns `currentTheme = lemon_modern / lemon_future` when `GlobalState.lemonTheme` is modern / future; Paperwork keeps the configured `lemon` palette | Same. The page reads it when it loads, so a live `/uitheme` reaches the editor on the player's next join |
| `web/dist/index.html`, `web/dist/fonts/` (new), `fxmanifest.lua` (`files`) | Links `fonts/lemon-fonts.css` (Geist, Chakra Petch, bundled) | Fonts for the two palettes, without rebuilding the editor |
| `shared/config.lua` | `Config.UseTarget = true` | Stores use ox_target and shop peds instead of `[E]` prompts |
| `shared/config.lua` | `Config.HideRadar = true` | Minimap hidden while editing |
| `game/util.lua` (`setPlayerModel`) | `[LEMON PATCH]` Skips `SetPlayerModel` when the ped already has that model | Leaving a store re-applies the appearance; a new ped made inside an interior (tattoo parlour, barber) fell through the floor and died |
| `game/customization.lua` (`exitPlayerCustomization`) | `[LEMON PATCH]` For 5 s after leaving a store, a ped that drops 2 m below where it stood is put back | Backstop for the same fall |

Tables are created by `lemon_multichar/sql/0002_illenium_appearance.sql`, so there's nothing to import by hand.

## Versions installed (2026-11-11)

| Resource | Version | Source |
|---|---|---|
| FXServer (Windows) | 38435 (recommended) | runtime.fivem.net |
| lemon_core | fork of qbx_core 1.24.1 (renamed 2026-12-03) | github.com/Qbox-project/qbx_core |
| ox_lib | 3.42.2 | github.com/overextended/ox_lib |
| oxmysql | 2.14.3 | github.com/overextended/oxmysql |
| ox_inventory | 2.48.1 | github.com/overextended/ox_inventory |
| ox_target | 1.18.1 | github.com/overextended/ox_target |
| cfxlua-require | 1.0.2 | ships inside the ox_lib release |
| pma-voice | 7.0.0 | github.com/AvarianKnight/pma-voice |
| bob74_ipl | 2.7.1 | github.com/Bob74/bob74_ipl |
| pillbox_hospital (`[assets]/`) | Jobscraft 1.2 (commit 87157de), added 2026-12-04 | github.com/jobscraft/PillboxHospital-by-Jobscraft |
| patoche_free_cardealer (`[assets]/`) | 2.0.0 by Patoche, added 2026-12-05 | Patoche's free car dealer map (discord.gg/NvrTRdh) |
| mapmanager, spawnmanager, baseevents | master | github.com/citizenfx/cfx-server-data |

Note: the CommunityOx forks are archived; Overextended is the maintained upstream again.

## ox_doorlock

Release v1.23.0 from github.com/overextended/ox_doorlock (GPL-3.0). Licence kept. Re-apply after an update.

| File | Change | Why |
|---|---|---|
| `server/utils.lua` (framework list) | Adds `'lemon_core'`, which loads `server/framework/qbx_core.lua` | Detects the core under its new name |
| `config.lua` | `Notify = true`, `DrawSprite = false` | Lemon notifications; the door slip replaces the floating lock icon |
| `fxmanifest.lua` | Adds `client/lemon.lua` (after the client files) and `server/lemon.lua` (before `server/main.lua`) | The Lemon patch files |
| `client/lemon.lua` (new) | `lib.notify` → `lemon_ui:Notify`; reads the job via `exports.lemon_core:GetPlayerData()`; feeds lemon_ui overlay `doorslip` from `ClosestDoor`; `LemonTagsActive()` | Lemon look |
| `client/main.lua` (E to use the closest door) | `and not (LemonTagsActive and LemonTagsActive())` | E on a Tags strip mustn't also toggle the door |
| `server/lemon.lua` (new) | `LemonOfficialDoor`, `LemonCanPick`, `LemonBreached`, export `lemonForceState` | Server-side rules for lemon_doors |
| `server/main.lua` (`isAuthorised` lockpick branch, `setDoorState`) | Lockpicking requires `LemonCanPick(door)` (upstream only checked "lockpick" on the client); locking a breached door is refused | Security; breaching |
| `web/build/index.html`, `web/build/lemon.css`, `web/build/fonts/` | A Lemon stylesheet loaded after theirs | The editor in Lemon's look |

## [assets]: maps

Map and model resources live in `server-data/resources/[assets]/` (`ensure [assets]` in server.cfg). Free releases with **no licence stated**: we run them on our own server, and they are **not** shipped in the Lemon package.

- **patoche_free_cardealer** (2.0.0, Patoche): a car dealership interior, streamed as is (no changes).

## pillbox_hospital (Jobscraft's Pillbox interior)

From github.com/jobscraft/PillboxHospital-by-Jobscraft (v1.2, commit 87157de). Free release, **no licence stated**: we run it on our own server, and it is **not** shipped in the Lemon package. Their readme is kept as `README.jobscraft.md`.

| File | Change | Why |
|---|---|---|
| `stream/*` | Their 7 model files, unchanged (moved out of `stream/[PillboxHospital]/`) | The cleaned hospital |
| `stream/PhillBoxHospitaldoor.ymap`, `stream/rc12b_fixed.ymap` | From their separate doors add-on (github.com/jobscraft/PillboxHospital-doors, commit 8fbad6a), unchanged; `this_is_a_map 'yes'` added to the manifest as theirs had | Doors on the entrance (without it the entry is wide open) |
| `fxmanifest.lua` | Rewritten (cerulean); their broken `data_file` path dropped, since streamed files with vanilla names replace the originals anyway | Loads cleanly |
| `client/ipl.lua` | Their `ipl.lua`, switched on (it was commented out in their manifest) | Turns on GTA's `rc12b_hospitalinterior` and turns off the story-mode exterior states |


Cloned from github.com/alberttheprince/rpemotes-reborn (GPL-3.0, commit 888e625, 2026-11-11). Licence and credits kept. Re-apply after a `git pull`.

| File | Change | Why |
|---|---|---|
| `config.lua` | `EnableCancelKeybind = false` (X is lemon_police's hands up, which stops an emote first), `EmojiMenuEnabled = false`, `AdultEmotesDisabled = true`, `AnimalEmotesEnabled = false`, `StripRichText = true`, `CheckForUpdates = false`, `MenuTitle = 'Gestures'` (ragdoll was already off, abusable emotes already disabled) | Serious RP; Lemon notifications |
| `client/NUI/css/overrides.css` + `client/NUI/fonts/*.woff2` (+ `fxmanifest.lua` `files`) | Lemon theme: bone binder with rings, ink index strip, Big Shoulders / Public Sans, Lemon colours, title instead of the banner | The F4 menu looks like Lemon |
| `client/NUI/css/themes.css`, `client/NUI/js/lemon-theme.js`, `client/NUI/index.html` (both linked), `client/NUI/lemon_theme.lua` + `fxmanifest.lua` (client script), `client/NUI/fonts/geist-*.woff2`, `chakra-petch-*.woff2` | Modern and Futuristic versions of the binder under `:root[data-theme]`; the page asks for the theme on load (`lemonTheme` callback, `GlobalState.lemonTheme`) and follows live changes | The F4 emote menu follows the server's UI theme (`/uitheme`) |
| `client/Favorites.lua` | New export `GetFavoriteList()` (favourites sorted by label: name, type, label) | lemon_emotes' Z wheel shows the first eight |
| `client/Utils.lua` (`SimpleNotify`) | Sends to `exports.lemon_ui:Notify` (title "Emotes") when lemon_ui is started | Shared-emote requests and messages look like Lemon |

## ox_target

| File | Change | Why |
|---|---|---|
| `client/framework/qbx.lua` (line 1) | `lib.checkDependency('lemon_core', '1.18.0', true)` | The core is `lemon_core`; the file still uses `exports.qbx_core` through the alias |
| `client/main.lua`, `client/state.lua`, `client/utils.lua` | **Tags**: the eye and the menu are replaced. Holding Left Alt still targets (`canTarget` checks), the centre becomes a paper eyelet and the tag is pinned beside it; the visible options go to lemon_ui overlay `tags`, and reads the mouse wheel (choose) and E (tear; hold for options with `hold = true`). New option fields: `tag` (title/kicker, or a function), `hold`, `blocked(entity, distance, coords) -> reason`. The old NUI page is never shown; option handling (`onSelect`/export/event/serverEvent/command, menus) is unchanged in `selectOption`. Zone sprites recoloured as bone eyelets | Lemon's own interaction style (spec `docs/superpowers/specs/2026-11-16-tags-target-design.md`) |
