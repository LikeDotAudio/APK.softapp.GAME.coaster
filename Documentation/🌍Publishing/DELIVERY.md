# Delivery — Diamond Coaster

How `GAME.coaster` is built, checked and shipped, and where it lands.

## Build and check

There is no build: `index.html` and `display.json` are served as they sit in the repo. There is no CI workflow; the unit tests are `node --test` in this folder (`test/rules.test.js`). The check used on 2026-10-30 was a scripted headless-Chrome run (Chrome DevTools Protocol) of the page, asserting on the DOM and on page errors:

* Ann buys a hat twice: one charge ($4,000 → $3,800); Bob logs in after her: $4,000 and no hat; Ann logs back in: $3,800 and her hat; the save holds both players;
* after a ride left the Lucky Face text up, the next spin starts at `⏳ Spinning...`.

## Where it lands

1. **GitHub** — `https://github.com/LikeDotAudio/APK.softapp.GAME.coaster`, pushed by hand or by the monorepo's `.apk.scripts/deploy_all.py` (push every submodule, then bump the pointers in `APK.softapp.GAMES` and APK.audio).
2. **The bench** — the repo is the submodule `PODS/POD.THIN/Softapps/GAMES/GAME.coaster`. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree (`COPY PODS/POD.THIN/Softapps /srv/www/Softapps`), and the launcher opens `APK:Softapps/GAMES/GAME.coaster/index.html` in an iframe (`display.json` → `app`). An edit reaches the running bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal (`DATABASE.server.SQL`) no longer carries Softapps (PLAN-3421.01), so it needs no rebuild.
3. **Anywhere else** — open `index.html` from disk or any static server.

There is no public live URL: no workflow publishes this repo to a site.

## Not automated

* No CI: `node --test` and the headless-Chrome check above are run by hand.
* Pushing, bumping the parent pointers and rebuilding the web-static image are manual steps.

## Delivered from the 2026-10-30 audit

GAME.coaster is a softapp tile in the APK:OS Launch Pad (Games → Arcade), served from the web-static image.

- **Save carries a version** — `apk.games.coaster.save` is now `{ v: 2, players }` (`SAVE_VERSION`); `migrateSave()` in `index.html` migrates by number (v0 one-slot → v1 unnumbered multi-player → v2); only the two pre-version formats are told apart by shape, once. A save with a newer `v` reads as none and `save()` refuses to overwrite it. Covered by 6 cases in `test/rules.test.js`.
- **Pure rules with a node test** — `migrateSave()`, `outfitValue()`, `trackComplexity()` and `ridePayout()` are pure functions in the page's script (the page stays one file); `test/rules.test.js` (`node --test`, 12 cases) runs the inline script in a `vm` with a stub DOM and in-memory `localStorage`. 12/12 pass. This replaces the manual README parse one-liner.
- **Track laid out from the game area; colours two-tier** — `buildTrack()` and the floating-money pop measure `#game-area` (`gameAreaSize()`, window as fallback) with margins as a share of it; the stylesheet is tier 1 palette → tier 2 roles and every rule uses roles only (asserted by the test). Tier 1 then reads the shared palette: the page links `/FrontEnd/shared/apk-palette.css` (WEB.Frontend-Assets, foundation W09); `--orange`, `--white`, `--ink`, `--grey` read `--pal-orange`/`--pal-white`/`--pal-ink-700`/`--pal-ink-300`, and the buttons read `--accent`/`--accent-hover`/`--on-accent`, each with the old literal as the off-disk fallback. The green field, gold, neon and night sky are the game's art and stay local. Asserted by the test. Live after `up-stack.sh WEB.Frontend-Assets`.

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`6d6afc8`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`0155454`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`83669a3`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`cd2de14`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`0893bed`)
- docs(smoke): pass — results in the wiki (`103a95c`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`877b5e8`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`086bcc1`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`84b4ee5`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
