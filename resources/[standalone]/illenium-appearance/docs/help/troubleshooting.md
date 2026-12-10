# Troubleshooting

## The menu does not open

**Check the start order.** `ox_lib` and `oxmysql` must start before this
resource:

```cfg
ensure oxmysql
ensure ox_lib
ensure illenium-appearance
```

**Check the folder name.** It must stay exactly as supplied. Renaming it breaks
the internal references.

**Check the server console** when you walk into a shop. A missing dependency or
a Lua error in an edited `config.lua` will be printed there.

## The menu opens but is empty

Almost always a database problem. Confirm all four files in the `sql` folder
were imported, and that `oxmysql` is connecting without errors on startup.

## Clothing resets after changing

Another clothing resource is still running and fighting over the character.
Remove it from `server.cfg` completely — disabling its commands is not enough.

## Changes are not saved

Check the player actually pressed **Save** and confirmed. **Exit** discards
everything by design.

If Save is pressed and nothing persists, the appearance table did not import
correctly — re-run `sql/playerskins.sql`.

## Clothing is stuck after a script

Have the player run `/reloadskin`. For hats and glasses specifically, use
`/clearstuckprops`.

## A clothing item is invisible or broken

That item is missing from the game or from an addon pack. Add it to
`shared/blacklist.lua` so it is skipped — see
[Categories and slots](../configuration/categories-and-slots.md).

## Shop peds are missing

Peds only spawn when `Config.UseTarget = true`. Also check
`Config.EnablePedsForShops` is `true` and that `ox_target` or `qb-target` is
running.

## Theme colours did not change

* Restart the resource after editing — `restart illenium-appearance`.
* Check `currentTheme` matches the `id` of the theme you edited.
* Check colours are `"R, G, B"` and not hex codes.

See [Colours and theming](../configuration/theming.md).

## Blips are in the wrong place or missing

Blip positions come from `coords` on each entry in `Config.Stores`. Check
`Config.Blips` has `Show = true` for that shop type, and that
`Config.ShowNearestShopOnly` is not hiding the others.

## Tattoos do not apply

Tattoos only work on the standard multiplayer character models. Players using an
NPC model will not see the tattoo tab at all.

If you use `rcore_tattoos`, set `Config.RCoreTattoosCompatibility = true`.

## Before contacting support

Have this ready:

1. Your framework and version.
2. The full server console output from startup.
3. Any client console errors (`F8`).
4. Which options you changed in `shared/config.lua`.
