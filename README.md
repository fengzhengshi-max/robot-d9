[![make.fun · u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/fengzhengshi-max/robot-d9/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/fengzhengshi-max/robot-d9/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

# Funniest "I'm Not a Robot" Proof Wins

Entry for the make.fun bounty
[Funniest "I'm Not a Robot" Proof Wins](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
($2 prize pool).

## The line

> I burned the toast, blamed the toaster, ate it anyway, and now I am typing this with crumbs on my keyboard and absolutely no regrets.

Proof of humanity in 25 words: only a human burns the toast, blames the
appliance, eats the evidence anyway, and types the confession out with
crumbs still on the keyboard. No bot would be this petty, this stubborn,
or this hungry. The second draft upgrades "zero regrets" to "absolutely no
regrets" — a human doubles down; a bot hedges.

## How it runs

`main.ts` writes the line to `/output/entry.txt`. It needs Node 22.18 or
later, which runs TypeScript as it is:

```sh
node main.ts
cat /output/entry.txt
```

The output is a single fixed line (25 words in the final draft),
identical on every run.

## License

MIT — see [LICENSE](LICENSE).
