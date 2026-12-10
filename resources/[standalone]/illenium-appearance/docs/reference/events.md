# Events

Use these to open the editor from your own scripts — a custom shop, a house
wardrobe, an item, or an admin panel.

All are **client** events, triggered on the player you want to open the menu for.

## Opening shops

```lua
TriggerEvent("illenium-appearance:client:openClothingShop")
TriggerEvent("illenium-appearance:client:OpenBarberShop")
TriggerEvent("illenium-appearance:client:OpenTattooShop")
TriggerEvent("illenium-appearance:client:OpenSurgeonShop")
```

Each opens the editor limited to that shop's categories, and charges the
matching price from `shared/config.lua`.

## Outfits

```lua
-- Save the current outfit (prompts for a name)
TriggerEvent("illenium-appearance:client:saveOutfit")

-- Import an outfit from a share code (prompts for the code)
TriggerEvent("illenium-appearance:client:importOutfitCode")
```

## Fixing appearance

```lua
-- Reapply the saved appearance
TriggerEvent("illenium-appearance:client:reloadSkin")

-- Clear stuck hats and glasses
TriggerEvent("illenium-appearance:client:ClearStuckProps")
```

`reloadSkin` is handy after any script that temporarily changes clothing —
prison uniforms, hospital gowns, animations that swap props.

## Example: a wardrobe item

```lua
-- in your own client script
RegisterNetEvent("myscript:useWardrobe", function()
    TriggerEvent("illenium-appearance:client:openClothingShop")
end)
```

## Example: a custom location

```lua
-- open the barber from your own zone
if insideMyBarberZone then
    TriggerEvent("illenium-appearance:client:OpenBarberShop")
end
```

{% hint style="info" %}
If you only need a new location rather than custom logic, adding it to
`Config.Stores` is simpler and gets you blips, peds and target support for free.
See [Shops and locations](../configuration/shops-and-locations.md).
{% endhint %}
