# Contracts — Diamond Coaster

← [Repo README](../../README.md)

| Item | Content | Kept at |
|---|---|---|
| `localStorage['apk.games.coaster.save']` | `{v: 2, players: {<lower-case name>: {player, balance, equipped}}}` | `index.html:290` |
| `SAVE_VERSION` | 2; `migrateSave` steps v0 → v1 → v2; a newer version is never overwritten | `index.html:291`, `:293` |
| `DEFAULT_BALANCE` | 4000 | `index.html:273` |
| `describe()` | problems `storage_full`, `permission_denied`, `bad_json`, `bad_input` | `index.html:689` |

## Network

No bus topic and no request.

## Launcher manifest

`display.json`: id `Games_Coaster`, group `Games`, sub-group `Arcade`, `kind: web`, `class: artifact`, topic `APK.audio/Gui/Display/Games_Coaster` (the window address; the page publishes nothing on it).
