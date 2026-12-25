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

## Save fields and prices

- `equipped` holds `hat, face, shirt, pants, shoes, acc`, each an emoji or an empty string (`index.html:267`).
- `balance` must be a finite number, or the saved player is not loaded (`index.html:338`).
- The shop has twelve items, $100 to $1000 (`index.html:343`). Lucky faces pay $10 to $1000 a press (`index.html:351`).
- The inline `onclick` handlers need the globals `login, goToRide, handleGameAction, resetToShop` (`index.html:195`, `:202`, `:227`, `:240`).
- A key in a saved `equipped` with no matching `eq-<key>` element stops `updateShop` with a `TypeError` (`index.html:427`).

## Audit coverage

Read in full: `index.html` (without its style sheet), `display.json`, `test/rules.test.js`.

Not read: the style sheet in `index.html`, the pictures, the vendored code in `vendor/`, `README.md` and the other pages in `Documentation/`.
