# Diamond Coaster — player manual

← [Repo README](../../README.md)

## Purpose

You dress an emoji person, ride a coaster and earn play money.

## Before you start

- Open the game from the OS **Games** menu, or open `index.html` in a browser.

## The screen

![The name screen of Diamond Coaster](../%F0%9F%93%B8Shots/diamond-coaster.png)

The first screen asks for a name. The next screens are the shop, the ride and the ride result.

## Play

1. Type a character name.
2. Press **Enter Shop**.
3. Buy clothes with the bank money.
4. Press **Get on the Coaster!**.
5. Press the run button many times to climb.
6. Wait for the lucky face block.
7. Press the money button many times on the way down.
8. Press **Back to Shop**.

A new name starts with $4,000. A more expensive outfit makes a wilder track.

## Troubleshooting

| Problem | Cause | Action |
|---|---|---|
| "Not enough money!" | The bank is too small | Ride again. |
| The bank is $4,000 again | A different name, or a different browser | Type the same name in the same browser. |
| `bad_json` | The saved data is damaged | Play. The next save replaces it. |
| `bad_input` | A newer version wrote the save | Play; nothing is saved. Open the newer version. |
| `storage_full` or `permission_denied` | The browser does not allow storage | Play; the bank is lost on close. |

## Limits

- Saves stay in one browser.
- A replaced item gives no money back.
- There is no light or high-contrast theme.
