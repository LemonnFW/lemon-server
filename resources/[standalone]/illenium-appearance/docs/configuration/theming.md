# Colours and theming

The whole interface is driven by one small table in `shared/theme.lua`. Change
the colours there, restart the resource, and the menu matches your server's
brand. **No build step, no compiling, no editing the interface files.**

## How it works

```lua
Config.Theme = {
    currentTheme = "lemon",
    themes = {
        {
            id = "lemon",
            fontFamily = "Inter",

            accent = "253, 217, 3",
            accentContrast = "0, 0, 0",

            black = "0, 0, 0",
            white = "255, 255, 255",
            background = "0, 0, 0",
            surface = "10, 10, 10",
            surfaceRaised = "18, 18, 18",
            border = "26, 26, 26",

            text = "255, 255, 255",
            textMuted = "189, 189, 189",

            radius = "10px",
            radiusSm = "6px",
            radiusPill = "999px"
        }
    }
}
```

`currentTheme` picks which theme in the list is used. Edit the `lemon` theme in
place, or add your own and point `currentTheme` at its `id`.

{% hint style="warning" %}
Colours are written as **`"R, G, B"`** — three numbers, no `#`, no brackets.
`"253, 217, 3"` is correct; `"#FDD903"` will not work.
{% endhint %}

## What each colour controls

| Token | Used for |
| --- | --- |
| `accent` | **The main brand colour.** Selected rows, the highlighted item on the dial, the Save button, focus rings, sliders. |
| `accentContrast` | Text and icons drawn **on top of** the accent — keep it readable against it. |
| `surface` | Panel backgrounds — the item list, the detail card, the button strip. |
| `surfaceRaised` | Slightly lighter panels layered on top. |
| `background` / `black` | Deep shadows and the modal backdrop. |
| `border` | Panel outlines and dividers. |
| `white` | Subtle hover tints and highlights. |
| `text` | Main text. |
| `textMuted` | Labels, secondary values, hints. |

Panels are deliberately semi-transparent so the character and the world stay
visible behind them. Transparency is handled for you — set the solid colour and
the interface applies the right opacity.

## Corner rounding

| Token | Applies to |
| --- | --- |
| `radius` | Large panels and the detail card |
| `radiusSm` | Rows, buttons and inputs |
| `radiusPill` | Fully rounded elements |

Use `"0px"` throughout for a sharp, squared-off look.

## Font

`fontFamily` accepts any font already available to the game client, for example
`"Inter"`, `"Roboto"` or `"Segoe UI"`. If the font is not available, a clean
sans-serif is used instead.

## Example: blue and white

```lua
{
    id = "myserver",
    fontFamily = "Inter",

    accent = "56, 152, 255",
    accentContrast = "255, 255, 255",

    black = "0, 0, 0",
    white = "255, 255, 255",
    background = "6, 10, 18",
    surface = "12, 18, 30",
    surfaceRaised = "20, 28, 44",
    border = "34, 44, 64",

    text = "255, 255, 255",
    textMuted = "168, 180, 199",

    radius = "10px",
    radiusSm = "6px",
    radiusPill = "999px"
}
```

Add that to the `themes` list and set `currentTheme = "myserver"`.

## Tips

* Keep `accentContrast` readable against `accent` — dark text on a bright accent,
  light text on a dark one.
* Keep `surface` dark. The interface is designed for light text, and a light
  surface will make labels hard to read.
* Change `accent` first. On its own it accounts for most of how the menu feels.

{% hint style="success" %}
Changes apply on `restart illenium-appearance` — no need to reboot the server.
{% endhint %}
