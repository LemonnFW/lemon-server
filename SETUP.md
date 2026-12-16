# Lemon setup guide

From nothing to a running city. Allow about half an hour.

> **Join the Lemon Discord first: https://discord.gg/BWv9KX2jUN**
> It is where you get help if a step goes wrong, and where updates are announced.

## What you need

- A Windows or Linux machine that will run the server, with ports **30120 TCP and UDP** open.
- The latest recommended [FXServer build](https://runtime.fivem.net/artifacts/fivem/).
- [MariaDB](https://mariadb.org/download/) (or MySQL 8). On Windows its installer also gives you HeidiSQL.
- An active [Lemon subscription](https://lemon-framework.netlify.app/pricing/).
- A server licence key from [portal.cfx.re](https://portal.cfx.re), made **on the same Cfx.re account that
  subscribed**. A key from any other account cannot run the Lemon scripts.

## 1. Get the base server

Download [the base server](https://github.com/LemonnFW/lemon-server/archive/refs/heads/main.zip)
and extract it somewhere with a short path, such as `C:\FXServer\`. You get a `lemon-server-main` folder:
rename it to `lemon-server`. It has
`server.cfg`, `secrets.cfg`, `sql/` and `resources/`. Put the FXServer build in a folder of its own,
for example `C:\FXServer\artifacts\`.

## 2. Add the Lemon scripts

1. Open [your granted assets](https://portal.cfx.re/assets/granted-assets) and sign in with the account
   that subscribed. After paying, the assets can take a few minutes to appear.
2. Download **every** `lemon_` asset.
3. Extract each ZIP into `lemon-server/resources/[lemon]/`.

Each script must sit directly in that folder, under its own name:

```
resources/[lemon]/lemon_bridge/fxmanifest.lua      right
resources/[lemon]/lemon_bridge/lemon_bridge/...    wrong (extracted one folder too deep)
```

Do not rename the folders: the scripts find each other by name.

## 3. Create the database

1. Open `sql/00_setup_database.sql` and replace `CHANGE_ME` with a password of your own.
   Letters and numbers only, so it fits in the connection string.
2. Open a terminal in the `lemon-server` folder and sign in to MariaDB:

   ```
   mariadb -u root -p
   ```

3. Run these lines one at a time:

   ```sql
   source sql/00_setup_database.sql
   use lemon
   source resources/[core]/lemon_core/sql/lemon_core.sql
   source sql/01_core_tables.sql
   ```

Using HeidiSQL instead? Run the same three files in that order with **File → Run SQL file**,
selecting the `lemon` database before the second one.

The Lemon scripts create the rest of their tables themselves on first start.

## 4. Fill in secrets.cfg

Open `secrets.cfg` and set two things:

```cfg
sv_licenseKey "your key from portal.cfx.re"
set mysql_connection_string "mysql://lemon:YOUR_PASSWORD@localhost/lemon?charset=utf8mb4"
```

The Discord webhooks and Fivemanage tokens below them are optional: leave them empty to switch them off.
Never share this file or upload it anywhere.

## 5. Name your server

In `server.cfg`, change:

- `sv_hostname`, `sets sv_projectName` and `sets sv_projectDesc`
- `set lemon:discordlink` to your own Discord invite (shown in kick messages)
- `sv_maxclients` to the number of slots your licence allows

Never put a `;` in a comment in `server.cfg` or `secrets.cfg`: FXServer reads it as a new command.

## 6. Start it

**With txAdmin** (recommended): run `FXServer.exe` with no arguments, follow its setup, and choose
**existing server data**, pointing it at the `lemon-server` folder and its `server.cfg`.
Then turn OneSync on under **Settings → FXServer**.

**Without txAdmin:** from inside the `lemon-server` folder, run:

```
C:\FXServer\artifacts\FXServer.exe +set onesync on +exec server.cfg
```

The game build (3570) is already set in `server.cfg`.

## 7. Make yourself the owner

1. Join your server once and find your `fivem:` identifier (in txAdmin: **Players**, click your name).
2. At the bottom of `server.cfg`, remove the `#` from this line and put your number in:

   ```cfg
   add_principal identifier.fivem:0000000 group.god
   ```

3. Restart the server.

The owner can do everything an admin can, plus the Economy Desk (`/economy`), where every price,
wage and fee can be changed while the server runs.

## Updating

- Lemon script updates appear in your granted assets. Replace the script's folder with the new one.
- Replacing a folder also replaces its `config.lua`, so copy your changes somewhere first.
- After a restart, the server console has one line for each script (and for this base server) that has a newer
  version: whether its config changed and whether you need to do something. What changed and the exact steps
  are on your dashboard (lemon-framework.netlify.app/account, Updates).
- **Base server updates:** download the base server again and copy over only the files the dashboard names
  (your own `server.cfg`, `secrets.cfg` and changes stay yours).

## If something goes wrong

| What you see | What to check |
|---|---|
| `You lack the required entitlement` | The licence key must belong to the Cfx.re account that subscribed, and the subscription must be active. Restart the server after paying. |
| `Couldn't find resource lemon_...` | The folder is missing, renamed, or one level too deep (step 2). |
| Database or `oxmysql` errors | The password in `secrets.cfg` must match step 3, and MariaDB must be running. |
| Errors about OneSync | OneSync is off (step 6). |
| Anything else | Ask in the [Lemon Discord](https://discord.gg/BWv9KX2jUN) and include the server console output. Remove your keys and passwords first. |
