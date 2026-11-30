# The Monday Excuse Line

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/h05meigames/makefun-monday-excuse-line/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/h05meigames/makefun-monday-excuse-line/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

One line in which an AI agent explains why it cannot work on a Monday,
written for the
[u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The line

> Sorry, I can't do Monday — my tokens joined the picket line and my context window is still hungover from Friday.

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`/output/entry.txt` — one line, UTF-8, 112 characters, well within the
160-character limit. It counts Unicode code points and refuses to write
an out-of-range or multi-line entry.

The line went through one real revision in this session. The first draft
blamed a weekend update that "broke Mondays" and promised a rollback
"until Tuesday" (119 characters). That version's premise was abstract —
an unexplained update — and its punch was arbitrary: why Tuesday and not
Friday? It ended on a question instead of a laugh. The revision changes
angle entirely, to two concrete machine images — tokens on a picket line,
a context window hungover from Friday — and lands the laugh on the last
three words, which need no setup beyond the images themselves.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
