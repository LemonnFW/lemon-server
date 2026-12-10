# Categories and slots

You can hide anything you don't want players changing. Hidden items disappear
from the menu completely — no empty categories or dead rows.

All options are in `shared/config.lua`.

## Character creation categories

Controls which categories appear when a **new character** is created:

```lua
Config.NewCharacterSections = {
    Ped = true,
    HeadBlend = true,
    FaceFeatures = true,
    HeadOverlays = true,
    Components = true,
    Props = true,
    Tattoos = true
}
```

| Key | Category in the menu |
| --- | --- |
| `Ped` | Character model |
| `HeadBlend` | Inheritance — mother, father, skin blend |
| `FaceFeatures` | Face shape sliders |
| `HeadOverlays` | Hair, beard, make-up, eye colour and so on |
| `Components` | Clothing |
| `Props` | Accessories |
| `Tattoos` | Tattoos |

{% hint style="info" %}
A common setup is to allow everything during creation, so players build their
character once, and then rely on shops for later changes — barbers for hair,
tattoo parlours for tattoos, surgeons for face shape.
{% endhint %}

## Clothing slots

Set any to `true` to hide that slot everywhere:

```lua
Config.DisableComponents = {
    Masks = false,
    UpperBody = false,
    LowerBody = false,
    Bags = false,
    Shoes = false,
    ScarfAndChains = false,
    BodyArmor = false,
    Shirts = false,
    Decals = false,
    Jackets = false
}
```

{% hint style="warning" %}
Many servers hide `BodyArmor` so players cannot equip armour by changing
clothes instead of buying it.
{% endhint %}

## Accessory slots

```lua
Config.DisableProps = {
    Hats = false,
    Glasses = false,
    Ear = false,
    Watches = false,
    Bracelets = false
}
```

## Blocking individual items

To block specific drawables rather than a whole slot, use `shared/blacklist.lua`.
Blocked items are skipped by the dial and cannot be reached by typing a number
either — typing a blocked number selects the closest allowed item instead.

This is the right place to hide broken or duplicate clothing that ships with the
base game or with an addon pack.
