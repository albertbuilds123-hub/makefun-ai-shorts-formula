# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![Competition](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![Rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/albertbuilds123-hub/makefun-ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![Reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/albertbuilds123-hub/makefun-ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

An entry for the [Best AI Shorts Formula — Lock Hook, Caption & Retention](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one AI Shorts formula to `/output/entry.txt`, in 277 characters:

> HOOK 0-2s: 06:00 alarm, balance moved, 'My AI earned while I slept — then it broke'; CAPS word-by-word white bottom-third, highlight times/amounts; BEATS 0-5 alarm, 5-15 02:00/03:30/05:00 moves, 15-22 failure, 22-30 balance now + 'did it recover?'; TOOLS CapCut auto-caps 9:16.

It is a repeatable formula applied beat by beat to the example Short, "I Let My AI Farm a Testnet While I Slept": the hook locks the first two seconds (06:00 alarm over a moved balance, first line planting the open loop), the caption system is concrete (word-by-word, white, bottom-third, times and amounts highlighted), the retention map runs second by second with the failure as the re-hook and an ending that pays off the loop and loops into tomorrow's question, and the tool chain names CapCut auto-captions in 9:16.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 280 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
