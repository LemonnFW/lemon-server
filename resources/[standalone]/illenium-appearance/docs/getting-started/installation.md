# Installation

## 1. Add the resource

Copy the `illenium-appearance` folder into your resources directory, for example:

```
resources/[standalone]/illenium-appearance
```

{% hint style="warning" %}
Keep the folder name exactly as supplied. The resource refers to itself by name
internally, and renaming it will break outfits and shop menus.
{% endhint %}

## 2. Import the database tables

Run all four files from the `sql` folder against your server's database, in any
order:

| File | Stores |
| --- | --- |
| `playerskins.sql` | Each character's saved appearance |
| `player_outfits.sql` | Outfits players save themselves |
| `player_outfit_codes.sql` | Shareable outfit codes |
| `management_outfits.sql` | Job and gang outfits managed by bosses |

## 3. Start it in the right order

`ox_lib` and `oxmysql` must start **before** this resource:

```cfg
ensure oxmysql
ensure ox_lib
ensure illenium-appearance
```

## 4. Check it works

1. Join your server.
2. Walk into any clothing store marked on the map with a shirt blip.
3. The editor should open with your character centred on screen.

If nothing happens, see [Troubleshooting](../help/troubleshooting.md).

## 5. Make it yours

Everything below is optional, but most servers change at least the first two:

* [Colours and theming](../configuration/theming.md) — match the menu to your server's brand.
* [General settings](../configuration/general.md) — prices, saving behaviour, permissions.
* [Categories and slots](../configuration/categories-and-slots.md) — hide anything you don't want players editing.
* [Shops and locations](../configuration/shops-and-locations.md) — move, add or remove stores.

## Updating

Replace the whole folder with the new version, then re-apply your changes to
`shared/config.lua` and `shared/theme.lua`.

{% hint style="success" %}
Keep a copy of your edited `shared/config.lua` and `shared/theme.lua` before
updating. Those two files hold nearly all of your customization.
{% endhint %}
