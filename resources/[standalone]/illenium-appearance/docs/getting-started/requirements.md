# Requirements

## Server

| | |
| --- | --- |
| **Framework** | QBCore, Qbox or ESX |
| **Database** | MySQL / MariaDB |
| **Game build** | Any build that supports `fx_version "cerulean"` |

## Required resources

These must be installed and started **before** this resource:

| Resource | Purpose |
| --- | --- |
| [`ox_lib`](https://overextended.dev/ox_lib) | Menus, notifications, commands and text UI |
| [`oxmysql`](https://overextended.dev/oxmysql) | Database access |

## Optional resources

Only needed if you switch the matching option on in `shared/config.lua`.

| Resource | Enables |
| --- | --- |
| `ox_target` or `qb-target` | Opening shops by looking at a ped instead of walking into a zone — see [Shops and locations](../configuration/shops-and-locations.md) |
| `qb-radialmenu` or `ox_lib` radial | Opening outfits from the radial menu |
| `PolyZone` | Only if your framework build does not already provide zone support |

{% hint style="info" %}
If you are replacing another clothing resource, make sure it is fully removed
from your `server.cfg` first. Two clothing resources running at once will fight
over the player's appearance and cause clothing to reset.
{% endhint %}
