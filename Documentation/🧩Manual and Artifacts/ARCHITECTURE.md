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
| Save | `readSaves()`, `save()`, `load()` | One key, many players, keyed by lower-cased name; old single-save format migrated on read. |
| Login | `login()` | Trim name, reset outfit, load or start on `DEFAULT_BALANCE`. |
| Shop | `renderShop()`, `buy()`, `updateShop()` | |
| Track | `buildTrack()`, `getOutfitValue()` | `trackPath` points every 20 units; a diamond every 40. |
| Ride | `goToRide()`, `gameLoop()`, `handleGameAction()`, `triggerLuckyBlock()`, `finishRide()` | `requestAnimationFrame` loop stepped by elapsed time (tuning in 60 Hz frames, capped at 4 per step); states ASCENT → SPINNING → DESCENT. |
