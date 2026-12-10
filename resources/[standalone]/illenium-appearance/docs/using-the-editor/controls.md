# Controls

There are three ways to change any value. They all work everywhere in the
editor — clothing, hair, face sliders, colours and tattoos.

## Scroll

Hover anywhere over the dial or the detail card and scroll.

| Action | Changes |
| --- | --- |
| **Scroll** | The value shown on the dial — usually the drawable |
| **Alt + Scroll** | The next value down — usually the texture |

The card always spells out which is which, so players never have to guess:

```
SCROLL          DRAWABLE
ALT + SCROLL    TEXTURE
```

On hair that reads `STYLE` and `TEXTURE`; on a tattoo it reads `TATTOOS` and
`OPACITY`. It follows whatever is selected.

## Type a number

**Click any value box and type.** This is the fastest way to reach a specific
item — a player who knows they want jacket 167 does not have to scroll to it.

1. Click the **Drawable** or **Texture** box on the card. It becomes a text field
   with the current number selected, and shows the valid range next to it.
2. Type the number.
3. Press `Enter`.

| Key | Does |
| --- | --- |
| `Enter` | Apply the number |
| `Esc` | Cancel and keep the old value |
| Click away | Apply the number |

Numbers outside the range are pulled to the nearest end — typing `9999` where the
maximum is 255 gives you 255. Anything that is not a number is ignored and the
value stays as it was. If a number has been blocked by the server, the closest
available item is selected instead.

## Click the dial

Click any entry on the arc to jump straight to it. The dial rotates round to
centre on your choice.

## Keyboard

| Key | Does |
| --- | --- |
| `↑` `↓` `←` `→` | Previous / next item |
| `Page Up` / `Page Down` | Jump ten at a time |
| `A` / `D` | Spin the character |

## Camera and preview

The button strip above the Save button:

| Button | Does |
| --- | --- |
| 😀 **Head** | Zoom to the face |
| 🧍 **Body** | Zoom to the torso |
| 👟 **Legs** | Zoom to the feet |
| 🎩 **Hat** / 👕 **Top** / 🧦 **Shoes** | Temporarily hide that clothing layer to see what is underneath. Hiding is preview only — nothing is removed from the outfit. |
| 🔄 **Turn around** | Spin the character 180° |
| ↺ ↻ **Rotate** | Turn the character continuously |

## Tattoos

Tattoos work slightly differently because they stack:

1. Pick the **zone** on the left (torso, head, arms, legs).
2. Use the dial to browse designs in that zone.
3. Set **Opacity** with `Alt + Scroll` or by typing a number.
4. Press **Apply**.

Applied designs show **Remove** instead. **Remove all tattoos**, below the list,
clears every zone at once.

{% hint style="info" %}
Browsing tattoos previews them on the character. Only the ones you press
**Apply** on are actually added.
{% endhint %}
