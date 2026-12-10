# Languages

13 languages are enabled out of the box. Every label in the menu, every
notification and every command description is translated.

| Language | File |
| --- | --- |
| Arabic | `ar.lua` |
| Bulgarian | `bg.lua` |
| Czech | `cs.lua` |
| Dutch | `nl.lua` |
| English | `en.lua` |
| French | `fr.lua` |
| German | `de.lua` |
| Hungarian | `hu.lua` |
| Indonesian | `id.lua` |
| Italian | `it.lua` |
| Portuguese (Brazil) | `pt-BR.lua` |
| Romanian | `ro-RO.lua` |
| Spanish | `es-ES.lua` |

All files live in the `locales` folder.

## Chinese

Simplified (`zh-CN.lua`) and Traditional (`zh-TW.lua`) translations are included
in the `locales` folder but are not loaded by default. To enable one, add it to
the `shared_scripts` list in `fxmanifest.lua`:

```lua
shared_scripts {
    -- ...existing locale entries...
    "locales/zh-CN.lua",
}
```

Then set `setr ox_locale "zh-CN"` in your `server.cfg`.

## Choosing a language

The resource follows the server's `ox_lib` locale setting. Set it in your
`server.cfg`:

```cfg
setr ox_locale "de"
```

## Editing wording

To change any wording, edit the matching file in `locales`. Keep the structure
and the quotes intact — only change the text between them:

```lua
components = {
    title = "Clothes",
    jackets = "Jackets",
    shirt = "Shirt",
}
```

## Adding a language

1. Copy `locales/en.lua` to a new file, for example `locales/pl.lua`.
2. Change the first line to your locale code: `Locales["pl"] = {`.
3. Translate the text values.
4. Add the file to the `shared_scripts` list in `fxmanifest.lua`.
5. Set `setr ox_locale "pl"` in `server.cfg`.

{% hint style="info" %}
The interface reads its labels from these files, so a translated language shows
up correctly everywhere, including on the dial and in the category tabs.
{% endhint %}
