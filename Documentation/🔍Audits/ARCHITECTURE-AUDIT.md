# 🔍 Architecture audit — GAME.coaster (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
*Diamond Coaster*: a self-contained browser game (login, emoji boutique, coaster ride, saves per player in `localStorage`). One `index.html` (556 lines, inline CSS and script) plus `display.json`; no build, no bus, no network.

**Sampled:** every tracked file (`index.html`, `display.json`, README, wiki).

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| APK:OS launcher | `display.json` (`Games_Coaster`, group Games/Arcade), framed by `OS/Apps/Web/mount-web-app` | Conformist |
| browser storage | `localStorage` key `apk.games.coaster.save`, `{v: 2, players}` | own state, per viewer |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | No outward references, fetches or bus traffic; it only plugs into the launcher. |
| Boundary Integrity | 3 | The only external API is `localStorage`, wrapped in `try`/`catch` in `readSaves()`/`save()`/`load()` (`index.html:204-240`) with shape validation on read. |
| Duplication Control | 2 | Colours are two-tier (palette → roles) but the palette is local, not the shared one. Nothing is duplicated from a LIB.* module. |
| Testing & Contracts | 3 | `node --test` covers the save migration, save/load, the payout and track rules, the token tiering and the layout source. |
| Change management | 3 | The save carries `v: 2` and is migrated by number; a newer format is never overwritten; new outfit slots are merged on read. |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good: storage is optional and distrusted.** `load()` (`index.html:226`) accepts a save only if its shape is right and `Number.isFinite(balance)`. Storage errors are swallowed and play continues unsaved.
2. **Good: upgrades merge rather than overwrite.** `login()` merges `equipped` with `Object.assign`, and the old one-slot save is carried across on first read (README, "Persistence").
3. **Local palette.** The track now measures `#game-area` and the colours are two-tier (`:root` tier 1 palette → tier 2 roles), but tier 1 is the game's own values, not the shared palette.
