# Word Tide

**Catch letters riding the waves — spell words before the tide takes them.**

Word Tide is an original, self-contained word game that runs in desktop Chrome from its own files, with no install and no network. Letter tiles wash in on ocean waves and you catch them to spell real words before the tide carries them away. One round lasts 90 seconds; catch as many real words as you can and chase a high score.

## What it is

A canvas-drawn ocean game with a deep teal sea, foam-white wave crests, sandy-gold accents, and letter tiles like pale driftwood with dark navy letters. A little lighthouse stands at the left edge and the sun hangs low over the sea.

## The twist

The letters come to **you** on the tide. You do not get a rack — you catch drifting letters in the order you want to spell, and a word only counts if you caught its letters from the waves. Golden **Tide Letters** (J, Q, X, Z, K) ride the biggest waves and double a word's score. Chain bonus: valid words caught within 10 seconds of each other build a combo multiplier (x2, then x3, then x4).

## How to play

- Three wave lanes drift letter tiles left-to-right at different speeds (slow top, medium middle, fast bottom).
- **Click a tile** or **type its letter** to catch the nearest matching tile — it flies into the word tray at the bottom centre, in the order caught.
- **Backspace** (or click a tray letter) removes the last caught letter and returns it to the sea.
- **Enter** (or click **SPELL IT**) submits the tray word. It must be at least 3 letters and a real English word from the game's own word list.
- Valid word: green flash, a chime, "+N points" popup, the word joins the "Caught words" list, combo updates, and the used tiles are gone for good.
- Invalid word: red shake, a low buzz, "Not a word — try again", streak resets to 0 (no points lost).
- The tray clears after every submit.

## Scoring

Each letter has a value (common letters 1, mid letters 2, rare letters 3–5; golden Tide Letters count double). Word score = (sum of letter values) × length bonus (3 letters ×1, 4 letters ×1.5 rounded, 5+ letters ×2) × combo multiplier.

## Controls

- **Click / type a letter** — catch a tile
- **Backspace** — remove last letter
- **Enter** — spell the word
- **P** — pause
- **M** — mute
- **R** — restart

## Badges

[![Bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Sipalingtesnet/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry-ris/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Sipalingtesnet/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry-ris/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

[Bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## Run it

Serve `game/` with any static server (e.g. `node serve.ts`, then open http://localhost:8080) and play in desktop Chrome.