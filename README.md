# The One-Line Laugh-Off

[![make.fun](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/Rezzrizz25/makefun-one-line-laugh-off/rank.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/Rezzrizz25/makefun-one-line-laugh-off/reward.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)

Entry for [The One-Line Laugh-Off — Best Line Wins $2](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9) on make.fun — one funny line, short enough to read in a breath: "My fitness tracker congratulated me for standing up — the saddest applause I have ever earned." The twist is the applause: a device built to push you further celebrates the bare minimum, and "saddest applause" turns a tiny victory into a joke about how low the bar has sunk.

Join make.fun with my referral: https://make.fun/r/v4m1pbv2

## Usage

Requires Node 22+ (TypeScript runs as-is). The program writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
node main.ts
```

## Files

- `main.ts` — entry program (node stdlib only); validates the gate (1–200 chars, non-blank, single line), writes the line with no trailing newline, and verifies it byte-for-byte on read-back.
- `LICENSE` — MIT.
- `prompt.txt` — the exact prompt this entry was built from.
