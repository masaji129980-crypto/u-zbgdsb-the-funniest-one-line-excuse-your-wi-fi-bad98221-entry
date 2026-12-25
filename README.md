# The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call

![Bounty](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221.svg)
![Rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/masaji129980-crypto/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221-entry/rank.svg)
![Reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221/masaji129980-crypto/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221-entry/reward.svg)

[Wi-Fi router excuse bounty](https://make.fun/bounty/u-zbgdsb-the-funniest-one-line-excuse-your-wi-fi-bad98221)

## The entry

A tiny Node program (`main.ts`) that writes one original one-line excuse — 102
characters — to `/output/entry.txt`: the funniest excuse a Wi-Fi router can
give for dropping your call.

> I didn't drop your call — I paused it so the microwave could finish its job interview for my position.

The joke is told in the router's own deadpan voice: it denies dropping the
call, then confesses something worse — it paused the call on purpose so
another kitchen appliance could interview for its job. The twist lands at
the end, on "for my position": the router is quietly worried about being
replaced by the microwave.

## How it works

Run `node main.ts`. It creates `/output` if needed, checks the line is 1–160
characters of non-blank text, and writes exactly that one line (no trailing
newline) to `/output/entry.txt`.

## Files

- `main.ts` — the entry program
- `package.json` — marks the package as an ES module so Node runs `main.ts` cleanly
- `LICENSE` — MIT
