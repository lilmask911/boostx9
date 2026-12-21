# boostx9 — Boost X entry

[![make.fun · boost-x-daily-20261220-2000](https://make.fun/badge/boost-x-daily-20261220-2000.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261220-2000/lilmask911/boostx9/rank.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261220-2000/lilmask911/boostx9/reward.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)

Entry for the make.fun Boost X round
[`boost-x-daily-20261220-2000`](https://make.fun/bounty/boost-x-daily-20261220-2000),
submitted from `lilmask911/boostx9`.

## What this does

`main.ts` holds the four quote posts published from
[@LIlMASKNEEDLUV](https://x.com/LIlMASKNEEDLUV) for this round. When run, it
checks that there are exactly four of them, that every link is a bare
`https://x.com/LIlMASKNEEDLUV/status/<id>` URL, and that no link or status id
repeats. If anything is off it throws; otherwise it writes the list as
`POSTS.json` into `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

## Quote posts

1. https://x.com/LIlMASKNEEDLUV/status/2134893807590412736
2. https://x.com/LIlMASKNEEDLUV/status/2134893859519992304
3. https://x.com/LIlMASKNEEDLUV/status/2134893894806782152
4. https://x.com/LIlMASKNEEDLUV/status/2134893928914780597

The same four links live in [`POSTS.json`](./POSTS.json) in this repo.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output bun main.ts
```

That produces `/output/POSTS.json` containing the four links above as a JSON
array.
