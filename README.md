# GAME.coaster

Documentation: [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

> 🎢 **Diamond Coaster**: name yourself, dress an emoji avatar from a twelve-item boutique, then ride a diamond-studded coaster. The value of your outfit sets how wild the track is, and a Lucky Face Block on the way down sets how much each tap earns. It is one HTML file with no build and no bus traffic.

---

## 🧩 Where it sits

| | |
| :-- | :-- |
| **Group** | Softapps → `GAMES` (submodule of `APK.softapp.GAMES`) |
| **Launcher** | `Games` → `Arcade` → *Diamond Coaster* (`display.json`) |
| **Manifest id** | `Games_Coaster`, `kind: "web"`, `class: "artifact"`, `autostart: false` |
| **Manifest topic** | `APK.audio/Gui/Display/Games_Coaster` (declared in `display.json`; the page itself never connects to a broker) |
| **Remote** | https://github.com/LikeDotAudio/APK.softapp.GAME.coaster |

## 📂 Files

| File | What it is |
| :-- | :-- |
| `index.html` | The whole game: CSS, markup and script inline (about 530 lines) |
| `display.json` | Launcher manifest. `app` = `APK:Softapps/GAMES/GAME.coaster/index.html` |
| `README.md` | This file |

## ⚙️ What it does

Four screens, switched by `show(id)`:

1. **Login** (`#login-screen`): you type a name, or play as `Guest`. If a save exists for that name (case-insensitive), it loads. Otherwise you start with `DEFAULT_BALANCE` ($4,000) and a bare avatar — every player the same.
2. **Shop** (`#shop-screen`): twelve items in five slots (`shopItems`: 3 hats, 3 shirts, 2 pants, 2 shoes, 2 accessories, $100–$1,000). Buying an item puts it in its slot and replaces whatever was there, with no refund; buying what you already wear costs nothing. Shoes are drawn as a pair.
3. **Ride** (`#game-screen`): the track is `TRACK_LEN = 2000` units long, with a diamond every 40.
   - *Ascent*: the first `ASCENT_LEN = 800` units climb diagonally to the centre of the window. Each tap of 🏃 adds speed, and gravity pulls it back.
   - *Lucky Face Block*: at the top the block spins 21 random faces at 100 ms each, then settles on one of five — it starts each ride back at ❓ / *Spinning...* — (`facePrizes`: 🤢 $10, 😱 $50, 😎 $200, 🤑 $500, 🤩 $1,000). Your avatar keeps that face.
   - *Descent*: the rest of the track snakes down. Its amplitude and frequency grow with `complexity = max(1, outfitValue / 400)`. Each tap of 💰 earns the face's value, so the payout is *value × taps*, not a fixed prize.
4. **Ride Over** (`#game-over-screen`): the ride's takings are added to the bank, the game saves and you return to the shop.

**Persistence**: one `localStorage` key, `apk.games.coaster.save`, holds every player on this browser: `{ v: 2, players: { <lower-cased name>: { player, balance, equipped } } }`. `migrateSave()` walks the format number (v0 one-slot, v1 unnumbered multi-player, v2 now); a save from a newer version is read as none and never overwritten. It is written after a purchase and at the end of a ride. `load()` accepts a player's save only if the balance is a finite number. Older saves are merged into the current slots, so a slot added later is not lost. A storage fault shows one problem card, and the game carries on unsaved.

## 🚀 Run / build / test

- **Run on its own**: open `index.html` in a browser. Nothing needs installing or serving.
- **In the OS**: Launch Pad → *Games* → *Arcade* → *Diamond Coaster*. The OS frames the `app` path in an iframe (`OS/Apps/Web/mount-web-app/mount-web-app.js`).
- **Build**: none.
- **Tests**: `node --test` in this folder (Node 18+, no dependencies). `test/rules.test.js` runs the
  page's inline script in a `vm` (stub DOM, in-memory `localStorage`) and checks the save
  migration and `save()`/`load()`, `outfitValue()`, `trackComplexity()`, `ridePayout()`, that the
  CSS rules use only tier-2 tokens, and that the track is laid out from the game area.
- **Deploying an edit**: softapps are baked into the web-static image only. After a change, run `up-stack.sh WEB.Frontend-Assets` — see [Delivery](Documentation/🌍Publishing/DELIVERY.md).
- **Wiki**: [Documentation/README.md](Documentation/README.md) — [principles](Documentation/🏛Philosophy/PRINCIPLES.md), [architecture](Documentation/🧩Manual%20and%20Artifacts/ARCHITECTURE.md), [delivery](Documentation/🌍Publishing/DELIVERY.md).

---

## 🧭 Philosophy

The principles this file actually follows, and where it shows them:

- **A game carries no person.** Everyone starts on `DEFAULT_BALANCE`; the table that gave one real, named player a rich start is gone. Full list with code references: [PRINCIPLES.md](Documentation/🏛Philosophy/PRINCIPLES.md).
- **Tunables are data, not branches.** The shop (`shopItems`) and the prizes (`facePrizes`) are arrays as well, so adding an item or a face does not touch the logic.
- **Distrust what you read back.** `load()` checks the shape of the save, the name and `Number.isFinite(balance)` before using it, and returns `null` instead of guessing. This is a small case of *Refusal over fabrication*.
- **Merge, don't overwrite, on upgrade.** `login()` merges `equipped` with `Object.assign` so a save from before a slot existed cannot delete that slot.
- **Storage is optional.** Both `save()` and `load()` wrap `localStorage` in `try`/`catch`. A blocked or private browser still plays, and only loses the save.
- **One page, nothing to install, off the bus.** There are no fetches, no build and no publishing. It reaches the launcher only through `display.json` (Soft Apps law 1) and cannot touch the bench (*A frame may not write to hardware*).

**Where it departs from soft-app doctrine** (`Documentation/🏛Philosophy/Soft Apps/goldenrule.md`): its colours are two-tier (`:root` palette, then roles); tier 1 reads the house palette (`/FrontEnd/shared/apk-palette.css`) for the brand orange, white and inks and the buttons take the house accent roles, while the green field, gold, neon and night sky are the game's own art. There is no light or high-contrast theme (rule 9). The track is laid out from the game area's box (`gameAreaSize()`); the cart offset `-40/-100` is still fixed pixels. It uses inline `onclick=` and `alert()`.

---

## 🗺 Plans

None in this repo. Plans live in `Documentation/🛣Roadmap/roadmap.htm` of the APK.audio repo.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
