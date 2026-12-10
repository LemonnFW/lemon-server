# The interface

The editor keeps the character in the middle of the screen and puts the controls
around the edges.

```
┌──────────────────────────────────────────────────────────┐
│  CLOTHES                                                 │
│  JACKETS                                          #163   │
│  167 · 4                                        #164     │
│                                                #165      │
│  [ PED ][ APPEARANCE ][ CLOTHES ][ TATTOOS ]  #166   ┌───────┐
│  ┌──────────────────┐                        #167 ●  │ (icon)│
│  │ ▌ Mask    15 · 0 │        character       #168    │JACKETS│
│  │   Jackets 167· 4 │        stands here      #169   │ 167   │
│  │   Shirt   15 · 0 │                       #170     │ 4     │
│  │   Legs    15 · 0 │                      #171      └───────┘
│  └──────────────────┘                                    │
│  [📷][👕][↺][↻]                                          │
│  [ EXIT ][ SAVE ]                                        │
└──────────────────────────────────────────────────────────┘
```

## Top left — where you are

Shows the current category, the item being edited, and its current values. In
the example above: the **Clothes** category, editing **Jackets**, currently set
to drawable 167, texture 4.

## Category tabs

Four tabs, though you will only see the ones your server has enabled:

| Tab | Contains |
| --- | --- |
| **Ped** | The character model, inheritance (mother/father/skin blend), and face shape sliders |
| **Appearance** | Hair, eyebrows, beard, make-up, blush, lipstick, ageing, complexion, blemishes, moles, eye colour |
| **Clothes** | Mask, jacket, shirt, hands, legs, shoes, bags, body armour, decals, scarf and chains — plus accessories: hats, glasses, ear, watches, bracelets |
| **Tattoos** | Every tattoo zone: torso, head, left and right arm, left and right leg |

{% hint style="info" %}
Inheritance, face shape and tattoos only appear on the standard multiplayer
character models. If a player is using an NPC model, those tabs hide themselves
because the game does not support editing them.
{% endhint %}

## The item list

Every row shows what it is currently set to, so a player can see their whole
outfit at a glance without clicking through it. The selected row is highlighted
in your accent colour.

## The dial

The arc on the right is the item picker. The value in the middle is the one
currently applied to the character, and the entries above and below are the
items either side of it. Colours appear as coloured dots rather than numbers.

## The detail card

Sits at the centre of the dial and shows every value for the selected item — for
clothing that is **Drawable** and **Texture**, for hair it is style, texture,
colour and highlight, and so on.

Each value shows its position and total, for example `168/544`, so players know
how much is left to browse.

See [Controls](controls.md) for how to change them.
