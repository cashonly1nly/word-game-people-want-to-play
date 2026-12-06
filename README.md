# Letterloom — Weave Words on a Loom of Letters

[![Bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/cashonly1nly/word-game-people-want-to-play/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/cashonly1nly/word-game-people-want-to-play/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the make.fun bounty: [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## The entry

Letterloom is a small, complete, original word game that runs in a browser with no install and no network. A 6×6 loom of letter tiles; click neighbouring tiles to spell a word of 3–8 letters, then weave it. The twist: every tile is woven from one of three threads — Crimson, Gold, Azure. A word in a single thread scores ×2; a word using all three threads scores ×3. One tile per board is the Golden Shuttle ★ — weave it into a word to double that word again and re-thread the whole loom with fresh letters. Woven tiles leave the loom and new letters drop in from above. A round is 12 words to reach 300 points, and ends with a weaver's rank. The rules, the controls and the twist are on screen, and every weave gets readable feedback: a points breakdown, a reason when a word is refused, a history of woven words, and a progress bar to the target.

## Run it

```sh
node main.ts
```

Writes `game/`, `screenshots/` and `dossier.json` to `/output` (or `$MAKEFUN_OUTPUT_DIR` when set). Deterministic: identical bytes on every run. To play it locally, serve `game/` with any static server and open `index.html`.
