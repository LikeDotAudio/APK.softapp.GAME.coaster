# Architecture — Diamond Coaster

One file, `index.html`: inline CSS, four screens and one `<script>`; `show(id)` switches screens.

## Using it

1. **Login** — type a name (or play as Guest). A saved player gets their purse and outfit back; anyone new starts with $4,000 and a bare avatar.
2. **Shop** — twelve emoji in five slots (`shopItems`, $100–$1,000). Buying replaces what is in the slot; buying what you already wear costs nothing.
3. **Ride** — tap 🏃 to climb the first 800 of 2000 track units; at the top the Lucky Face Block spins and settles on one of five faces (`facePrizes`, $10–$1,000 per tap); on the way down tap 💰 to earn that much per tap. The track's wiggle grows with outfit value (`complexity = max(1, value/400)`).
4. **Ride Over** — the takings go to the bank and the game saves.

## Inside

| Piece | Where | What |
| --- | --- | --- |
| Save | `migrateSave()`, `readSaves()`, `save()`, `load()` | One key, many players, keyed by lower-cased name, `v: SAVE_VERSION` (2). `migrateSave()` steps v0 (one slot) → v1 (unnumbered `players`) → v2 by number; a newer `v` returns null and `save()` leaves it alone. |
| Login | `login()` | Trim name, reset outfit, load or start on `DEFAULT_BALANCE`. |
| Shop | `renderShop()`, `buy()`, `updateShop()` | |
| Track | `buildTrack()`, `gameAreaSize()`, `outfitValue()`, `trackComplexity()` | Laid out in `#game-area`'s own box (margins 10 %, at most 100 px); `trackPath` points every 20 units; a diamond every 40. |
| Ride | `goToRide()`, `gameLoop()`, `handleGameAction()` (`ridePayout()`), `triggerLuckyBlock()`, `finishRide()` | `requestAnimationFrame` loop stepped by elapsed time (tuning in 60 Hz frames, capped at 4 per step); states ASCENT → SPINNING → DESCENT. |

## Colours

Two tiers in `:root`: tier 1 is the palette (each literal once), tier 2 names what each colour is
for (`--page-bg`, `--stage-bg`, `--money`, `--button-bg`, `--glow`, `--prize-bg`, …). Every rule and
the script's floating-money style use tier 2 only (checked by the test). The page links the house
palette `/FrontEnd/shared/apk-palette.css` (WEB.Frontend-Assets): tier 1 reads `--pal-orange`,
`--pal-white`, `--pal-ink-700`, `--pal-ink-300`, and the buttons read `--accent`, `--accent-hover`,
`--on-accent`, each with the old literal as the fallback for a page opened from disk. The green
field, gold, neon and the ride's night sky are the game's art and stay local.

## Tests

`node --test` runs `test/rules.test.js` (12 cases) against the page's own inline script in a `vm`.
