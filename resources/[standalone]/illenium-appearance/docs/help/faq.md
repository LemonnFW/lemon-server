# FAQ

## Which frameworks are supported?

QBCore, Qbox and ESX. The correct one is detected automatically — there is no
framework setting to change.

## Do I need to compile or build anything?

No. The resource is ready to run as supplied, and all customization is done in
Lua config files.

## Can I match it to my server's colours?

Yes — one table in `shared/theme.lua` controls the entire interface. See
[Colours and theming](../configuration/theming.md).

## Will it work with my addon clothing packs?

Yes. The menu reads whatever the game reports as available, so addon clothing
appears automatically with no extra configuration.

## Can players type an item number directly?

Yes. Click the Drawable or Texture box and type it. This is the fastest way to
reach a specific item in a large pack — see [Controls](../using-the-editor/controls.md).

## Can I stop players changing certain things?

Yes, at three levels: whole categories, individual clothing and accessory slots,
and specific item numbers. See
[Categories and slots](../configuration/categories-and-slots.md).

## Can I charge players for clothing?

Yes, with separate prices for clothing, barber, tattoo and surgeon. Tattoos can
be charged per tattoo or per visit. See
[General settings](../configuration/general.md).

## Does it support job uniforms?

Yes — job and gang outfits, clothing rooms, and per-rank restrictions. Bosses can
manage their own organisation's outfits if you enable it.

## Can players share outfits?

Yes. A player generates a code for an outfit and another player imports it.

## Does it work with target scripts?

Yes, with `ox_target` and `qb-target`. Set `Config.UseTarget = true`.

## Will existing character appearances carry over?

Yes, if you are moving from a compatible clothing resource — run `/migrateskins`
once as an admin. Back up your database first.

## What languages are included?

13 are enabled out of the box — English, Spanish, French, German, Portuguese
(Brazil), Italian, Dutch, Czech, Hungarian, Romanian, Bulgarian, Arabic and
Indonesian. Simplified and Traditional Chinese are also supplied and can be
switched on. See [Languages](../reference/languages.md).

## Can I add my own shop locations?

Yes, and you can move or remove the built-in ones. See
[Shops and locations](../configuration/shops-and-locations.md).

## Does the menu pause the game?

No, but players are made invincible while it is open by default, so they cannot
be killed mid-edit. This can be turned off.

## Can I open it from my own script?

Yes — see [Events](../reference/events.md).
