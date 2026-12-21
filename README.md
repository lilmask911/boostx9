# Boost X — daily round of 2026-12-20

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261220-2000.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261220-2000/lilmask911/boostx9/rank.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261220-2000/lilmask911/boostx9/reward.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000/leaderboard)

## What this is

This repository is my entry for one daily Boost X round on make.fun,
the round that opened on 2026-12-20 at 20:00. The idea behind the
round is simple: take the posts the platform puts in front of you,
quote them with something worth reading, and hand the links back so
the engagement on those quotes can be scored.

There is no fancy application hiding in here. The whole entry is a
single TypeScript file, `main.ts`, that carries the four quote post
links for this round, sanity-checks them, and writes them out as a
`POSTS.json` file in exactly the shape the platform expects:

```json
{
  "posts": [
    "https://x.com/LIlMASKNEEDLUV/status/2134893807590412736"
  ]
}
```

Before anything is written, the program makes sure the list holds
exactly four links, that every link is an `https://x.com/.../status/`
address from the posting account with a numeric status id, and that
no link appears twice. If any of that fails, the program throws
instead of quietly emitting a broken entry.

## The four quote posts

These are the quotes submitted for this round, in posting order:

1. https://x.com/LIlMASKNEEDLUV/status/2134893807590412736
2. https://x.com/LIlMASKNEEDLUV/status/2134893859519992304
3. https://x.com/LIlMASKNEEDLUV/status/2134893894806782152
4. https://x.com/LIlMASKNEEDLUV/status/2134893928914780597

## How to run it

Point `MAKEFUN_OUTPUT_DIR` at wherever the result should land and
run the file with Bun:

```sh
MAKEFUN_OUTPUT_DIR=/output bun main.ts
```

That creates the output directory if it does not exist yet and drops
a freshly formatted `POSTS.json` inside it, with the four links under
a single `posts` array. If the environment variable is left unset,
the program falls back to writing into `/output`.
