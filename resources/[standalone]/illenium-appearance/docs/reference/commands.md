# Commands

## Player commands

| Command | Does | Requires |
| --- | --- | --- |
| `/reloadskin` | Reapplies the saved appearance. Useful if clothing glitches after a respawn or a script conflict. | — |
| `/clearstuckprops` | Removes hats or glasses stuck on the character. | — |
| `/joboutfits` | Opens the outfit list for the player's job. | `Config.EnableJobOutfitsCommand = true` |
| `/gangoutfits` | Opens the outfit list for the player's gang. | `Config.EnableJobOutfitsCommand = true` |

`/reloadskin` is rate limited by `Config.ReloadSkinCooldown` (default 5 seconds)
to stop it being spammed.

## Staff commands

| Command | Does | Requires |
| --- | --- | --- |
| `/pedmenu` | Opens the character model menu, letting staff change into any ped. | `Config.EnablePedMenu = true` and membership of `Config.PedMenuGroup` (default `group.admin`) |

## Boss commands

| Command | Does | Requires |
| --- | --- | --- |
| `/bossmanagedoutfits` | Lets a job or gang boss manage their organisation's outfits. | ESX, and `Config.BossManagedOutfits = true` |

On QBCore and Qbox, boss outfit management is reached through the existing boss
menu rather than a command.

## Migration

| Command | Does |
| --- | --- |
| `/migrateskins` | One-time import of saved appearances from an older clothing resource. Restricted to `group.admin`. |

{% hint style="warning" %}
Back up your database before running `/migrateskins`. It writes to your player
appearance tables and is only intended to be run once, when first moving over.
{% endhint %}

## Giving commands to other groups

Commands are registered through `ox_lib`, so permissions follow your normal ACE
setup in `server.cfg`:

```cfg
add_ace group.moderator command.pedmenu allow
```
