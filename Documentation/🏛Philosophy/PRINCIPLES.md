# Principles — Diamond Coaster

What `index.html` holds itself to, each pointed at the code that keeps it. Ecosystem laws: the monorepo's `Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md` and `goldenrule.md`, cited not copied.

## Kept

* **A game carries no person.** Everyone starts on `DEFAULT_BALANCE` (`index.html:198`); the table that gave one real, named player a $30,000 start is gone. The only name the game knows is the one typed at login.
* **A save per player.** `apk.games.coaster.save` holds `{ players: { <name>: {player, balance, equipped} } }` (`readSaves()`, `save()`, `load()` at `index.html:206–226`); a second login no longer overwrites the first. The old one-slot save is carried across on first read.
* **Distrust what you read back.** `load()` returns null unless the balance is a finite number; `login()` starts from a bare outfit and merges a saved one over it, so a slot added later survives an old save and a new player never wears the last player's kit.
* **Charge only for a change.** `buy()` (`index.html:298`) returns without charging when the item is already worn.
* **Every ride starts clean.** `triggerLuckyBlock()` (`index.html:494`) resets the face and the text before it spins.
* **Tunables are data.** `shopItems`, `facePrizes`, `TRACK_LEN`, `ASCENT_LEN` are tables and constants, not branches.
* **Storage is optional.** `save()`/`readSaves()` wrap `localStorage` in try/catch; a blocked browser still plays.
* **It declares itself and stays off the bus** (law 1): `display.json` only.

## Broken, said plainly

* No two-tier tokens or alternate themes (golden rules 3, 9); the track is laid out from `window.innerWidth/innerHeight` and fixed offsets (rule 6); inline `onclick=` and `alert()`.
* Saves are per browser: the same name on another machine starts over.
