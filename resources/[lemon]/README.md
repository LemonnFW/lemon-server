# [lemon]

Put the Lemon scripts here. Download each `lemon_` script from the Cfx portal
(portal.cfx.re → Granted Assets) and unzip it into this folder, so you get
`resources/[lemon]/lemon_bridge/`, `resources/[lemon]/lemon_ui/` and so on.

Keep each folder's name exactly as it comes (`lemon_banking`, not `lemon_banking-1.0.1`):
the scripts find each other by folder name.

`server.cfg` starts the whole folder with `ensure [lemon]`, after `lemon_bridge`, `lemon_ui`,
`lemon_economy`, `lemon_director`, `lemon_weathersync` and `lemon_chat`, which it starts first by name.
