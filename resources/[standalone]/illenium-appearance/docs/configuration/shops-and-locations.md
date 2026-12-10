# Shops and locations

All locations live in `shared/config.lua`.

## Shop types

| Type | Lets players change |
| --- | --- |
| `clothing` | Clothing and accessories |
| `barber` | Hair, beard, eyebrows, make-up |
| `tattoo` | Tattoos |
| `surgeon` | Face shape and inheritance |

## Adding a shop

Add an entry to `Config.Stores`:

```lua
{
    type = "clothing",
    coords = vector4(425.91, -801.03, 29.49, 177.79),
    size = vector3(4, 4, 4),
    rotation = 45,
    usePoly = false,
    showBlip = true,
    points = {
        vector3(419.55, -798.36, 29.49),
        vector3(431.61, -798.31, 29.49),
        vector3(431.19, -812.07, 29.49),
        vector3(419.14, -812.03, 29.49)
    }
}
```

| Key | Meaning |
| --- | --- |
| `type` | One of the four shop types above |
| `coords` | Position and heading. The heading is which way the character faces in the menu. |
| `size` / `rotation` | Box zone dimensions, used when `usePoly = false` |
| `points` | Corner points, used when `usePoly = true` |
| `usePoly` | `false` uses `size` + `rotation`; `true` uses `points` |
| `showBlip` | Overrides the map blip setting for this one shop |

Optional per-shop overrides: `targetModel` and `targetScenario` change the shop
ped when `Config.UseTarget` is on.

{% hint style="info" %}
To remove a shop, delete or comment out its entry. To move one, change `coords`
and the `points` to match.
{% endhint %}

## Map blips

```lua
Config.Blips = {
    ["clothing"] = {
        Show = true,
        Sprite = 366,
        Color = 47,
        Scale = 0.7,
        Name = "Clothing Store",
    },
    -- barber, tattoo, surgeon follow the same shape
}
```

Set `Show = false` to hide all blips of that type.

## Shop peds

When `Config.UseTarget` is on, a ped is spawned at each shop:

```lua
Config.TargetConfig = {
    ["clothing"] = {
        model = "s_f_m_shop_high",
        scenario = "WORLD_HUMAN_STAND_MOBILE",
        icon = "fas fa-tshirt",
        label = "Open Clothing Store",
        distance = 3
    },
}
```

Peds can be turned off independently:

```lua
Config.EnablePedsForShops = true
Config.EnablePedsForClothingRooms = true
Config.EnablePedsForPlayerOutfitRooms = true
```

## Job clothing rooms

Where employees change into work uniforms:

```lua
Config.ClothingRooms = {
    {
        job = "police",
        coords = vector4(454.91, -990.89, 30.69, 193.4),
        size = vector3(4, 4, 4),
        rotation = 45,
        usePoly = false,
        points = { ... }
    }
}
```

Outfits offered in each room come from `Config.Outfits`, keyed by job name, then
by `Male` / `Female`. Each outfit lists a `grades` table controlling which job
ranks can wear it.

## Player outfit rooms

Private wardrobes, for example inside a house or apartment:

```lua
Config.PlayerOutfitRooms = {
    {
        job = "police",
        coords = vector4(287.28, -573.41, 43.16, 79.61),
        size = vector3(4, 4, 4),
        rotation = 45,
        usePoly = false,
        points = { ... },
        citizenIDs = { "BHH65156" }
    }
}
```

`citizenIDs` restricts the room to specific characters. A commented-out example
ships in the config file.
