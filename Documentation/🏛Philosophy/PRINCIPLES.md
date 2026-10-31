# Principles — Diamond Coaster

What `index.html` holds itself to, each pointed at the code that keeps it. Ecosystem laws: the monorepo's `Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md` and `goldenrule.md`, cited not copied.

## Kept

* **A game carries no person.** Everyone starts on `DEFAULT_BALANCE` (`index.html:198`); the table that gave one real, named player a $30,000 start is gone. The only name the game knows is the one typed at login.
* **A save per player, and it says its version.** `apk.games.coaster.save` holds `{ v: 2, players: { <name>: {player, balance, equipped} } }` (`migrateSave()`, `readSaves()`, `save()`, `load()`); a second login no longer overwrites the first. Old formats are migrated by number; a newer one is never overwritten.
* **Distrust what you read back.** `load()` returns null unless the balance is a finite number; `login()` starts from a bare outfit and merges a saved one over it, so a slot added later survives an old save and a new player never wears the last player's kit.
* **Charge only for a change.** `buy()` (`index.html:298`) returns without charging when the item is already worn.
* **Every ride starts clean.** `triggerLuckyBlock()` (`index.html:494`) resets the face and the text before it spins.
* **Tunables are data.** `shopItems`, `facePrizes`, `TRACK_LEN`, `ASCENT_LEN` are tables and constants, not branches.
* **Storage is optional.** `save()`/`readSaves()` wrap `localStorage` in try/catch; a blocked browser still plays.
* **Rules are pure and tested.** `migrateSave()`, `outfitValue()`, `trackComplexity()`, `ridePayout()`; `node --test`.
* **Laid out in its frame.** `buildTrack()` measures `#game-area`, not the window (rule 6).
* **It declares itself and stays off the bus** (law 1): `display.json` only.

## Broken, said plainly

* No alternate themes (golden rule 9); the art colours (field, gold, neon, sky) are its own; the cart's offset is fixed pixels; inline `onclick=` and `alert()`.
* Saves are per browser: the same name on another machine starts over.
