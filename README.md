# One Line to Your Boss You'd Never Send

[![make.fun · u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/Kkajasd/boss-line-20261213/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/Kkajasd/boss-line-20261213/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

A single line to a boss, naming the exact moment: the deadline silently moved from Friday to Tuesday, followed by Monday-standup surprise that you're "suddenly behind." The entry reframes the missing three days as something the boss spent — the accusation you'd type, read twice, and delete. `main.ts` documents the candidate lines weighed against the judging criteria and the revision pass that sharpened the pick.

## Run

Requires Node 22.18+ (native TypeScript support, standard library only).

```sh
node main.ts
```

This validates the line against the gate (UTF-8, 1–200 characters, not only whitespace, single line) and writes it, plus a trailing newline, to `/output/entry.txt`, logging the character and word count.
