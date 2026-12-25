# Development ideas — Diamond Coaster

← [Repo README](../../README.md)

These are directions that the code and its history show. Roadmap items are only in the APK.audio `roadmap.htm`.

- **Saves carry a format number**, so the next change can migrate them.
- **Rules are pure functions** (`outfitValue`, `trackComplexity`, `ridePayout`), so tests need no screen.
- **The track follows its own box**, not the window, because the OS frames the page.
