# General settings

All of these live in `shared/config.lua`. Restart the resource after editing.

## Prices

```lua
Config.ClothingCost = 100
Config.BarberCost = 100
Config.TattooCost = 100
Config.SurgeonCost = 100

Config.ChargePerTattoo = true
```

`ChargePerTattoo` makes `TattooCost` the price of a **single** tattoo rather than
the whole visit. Individual tattoos can override it with a `cost` key in
`shared/tattoos.lua`.

Set any cost to `0` to make that shop type free.

## Opening shops

```lua
Config.UseTarget = false
Config.ShowNearestShopOnly = false
Config.HideRadar = false
```

| Option | Effect |
| --- | --- |
| `UseTarget` | `false` — walk into the zone. `true` — look at the shop ped and interact. Requires `ox_target` or `qb-target`. |
| `ShowNearestShopOnly` | Only puts a blip on the closest shop of each type instead of all of them. |
| `HideRadar` | Hides the minimap while the editor is open. |

## During customization

```lua
Config.InvincibleDuringCustomization = true
Config.AsynchronousLoading = false
Config.AlwaysKeepProps = false
```

| Option | Effect |
| --- | --- |
| `InvincibleDuringCustomization` | Players cannot be killed while the menu is open. Strongly recommended. |
| `AsynchronousLoading` | `false` loads all data before showing the menu. Set to `true` to show the menu sooner on slower machines. |
| `AlwaysKeepProps` | Keeps hats and glasses on when changing outfits. |

## Character defaults

```lua
Config.GenderBasedOnPed = true
Config.InitialPlayerClothes = { ... }
```

`InitialPlayerClothes` sets what brand new characters start wearing, per gender.
Each entry takes a `drawable` and `texture`; `-1` means nothing equipped.

## Outfits and uniforms

```lua
Config.PersistUniforms = false
Config.OnDutyOnlyClothingRooms = false
Config.BossManagedOutfits = false
Config.OutfitCodeLength = 10
Config.EnableJobOutfitsCommand = false
```

| Option | Effect |
| --- | --- |
| `PersistUniforms` | Job and gang outfits survive a reconnect. |
| `OnDutyOnlyClothingRooms` | Clothing rooms only open for players who are on duty. |
| `BossManagedOutfits` | Job and gang bosses can add and remove their own outfits in-game. |
| `OutfitCodeLength` | Length of generated outfit share codes. |
| `EnableJobOutfitsCommand` | Adds `/joboutfits` and `/gangoutfits`. |

## Permissions

```lua
Config.EnablePedMenu = true
Config.PedMenuGroup = "group.admin"

Config.EnableACEPermissions = false
```

`PedMenuGroup` controls who can run `/pedmenu` to change their character model.

Turn on `EnableACEPermissions` to gate features behind ACE permissions instead of
framework job checks.

## Hair fade

```lua
Config.AutomaticFade = false
```

Set to `true` to apply hair fades automatically and hide the Fade option from
the Appearance tab.

## Tracker

```lua
Config.PreventTrackerRemoval = true
Config.TrackerClothingOptions = { drawable = 13, texture = 0 }
```

Stops players removing a job tracker by changing the scarf and chains slot. When
a player has a tracker equipped, that slot is hidden from the menu entirely.

## Other

```lua
Config.ReloadSkinCooldown = 5000
Config.RCoreTattoosCompatibility = false
Config.Debug = false
```

| Option | Effect |
| --- | --- |
| `ReloadSkinCooldown` | Milliseconds between `/reloadskin` uses. |
| `RCoreTattoosCompatibility` | Only enable if you use `rcore_tattoos`. |
| `Debug` | Prints extra information to the console. Leave off in production. |
