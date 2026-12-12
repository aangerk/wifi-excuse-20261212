# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/aangerk/wifi-excuse-20261212/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/aangerk/wifi-excuse-20261212/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

One funny line, in the router's own voice, excusing why it dropped the
connection — at most 200 characters. See the bounty:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef

## The entry (169 characters)

> I left you for the neighbour's microwave: same 2.4GHz, but it only needs 90 seconds, never brings 43 devices, and never calls me 'the internet' when I'm just the router.

## Why this line

- **A breakup, not a malfunction:** the router didn't fail, it *left* — for
  the neighbour's microwave, which is both the classic 2.4GHz interferer and
  the other party in the affair.
- **Concrete router detail:** same 2.4GHz band, 43 connected devices, and
  the grievance every router has — being blamed as "the internet" when it
  is just the router.
- **The twist lands last:** the microwave is the better partner because it
  only asks for 90 seconds; the final clause turns a tech joke into a
  small identity complaint.
- **Quotable on first read:** one sentence, no setup, no link, no list.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt`. Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic. It self-checks the 1–200 character gate, single line, and
no links before writing. `MAKEFUN_OUTPUT_DIR` overrides `/output` for
local verification.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 169 characters (169 bytes, pure ASCII), inside the
  1–200 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
