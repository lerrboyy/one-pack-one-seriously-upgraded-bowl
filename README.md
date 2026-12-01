# One Pack, One Seriously Upgraded Bowl

[![Competition](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/lerrboyy/one-pack-one-seriously-upgraded-bowl/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![Reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/lerrboyy/one-pack-one-seriously-upgraded-bowl/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

Entry for the [make.fun bounty "One Pack, One Seriously Upgraded Bowl"](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4) — a $2 winner-take-all, free-entry competition.

## What it does

`main.ts` writes one complete recipe for upgrading a single pack of chicken-flavour
instant noodles to `/output/entry.txt`: a boosted broth (soy, sesame oil, rice
vinegar, chilli, garlic), a pan-fried chicken thigh, spring onion and spinach, a
6-minute soft-boiled egg, and sesame + chilli-oil toppings — with exact amounts,
timed steps, two variations, and three tips, all inside the 1–1000 character gate.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The program validates its own output before writing: 1–1000 characters, every
required amount group present (broth, protein, vegetables, egg, toppings), timed
steps in order, two variations, three tips, and one pack only. Output is
deterministic — repeated runs produce byte-identical text.

## License

MIT — see [LICENSE](LICENSE).
