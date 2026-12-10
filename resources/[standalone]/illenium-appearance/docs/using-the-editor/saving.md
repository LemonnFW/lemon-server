# Saving and leaving

Two buttons sit at the bottom of the left column.

## Save

Applies the changes to the character permanently and writes them to the
database. A confirmation appears first, so a misclick costs nothing.

If the player is in a shop that charges, the fee is taken at this point. If they
cannot afford it, the purchase is refused and nothing is saved.

## Exit

Closes the editor and puts the character back exactly as it was. A confirmation
appears first.

{% hint style="warning" %}
Exit discards everything changed in that session. There is no undo afterwards.
{% endhint %}

The Exit button can be hidden for first-time character creation, so new players
have to finish making their character before they can play. See
`Config.NewCharacterSections` in [General settings](../configuration/general.md).

## What gets saved

Everything visible in the editor: model, face shape, hair, overlays, colours,
clothing, accessories and tattoos.

Saved appearances load automatically when the player next joins.

## Outfits

Outfits are separate saved looks a player can switch between without opening the
editor.

| | |
| --- | --- |
| **Save an outfit** | From the outfits menu at a clothing store or outfit room |
| **Wear an outfit** | Pick it from the same menu, or from the radial menu if enabled |
| **Share an outfit** | Generate a code and give it to another player, who imports it from the same menu |

Job and gang outfits are set by the server, or by bosses if you have enabled
boss-managed outfits. Players cannot edit those.
