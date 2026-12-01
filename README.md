[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/lerrboyy/one-pack-one-seriously-upgraded-bowl/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4/lerrboyy/one-pack-one-seriously-upgraded-bowl/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4)

# One Pack, One Seriously Upgraded Bowl

Entry for the [make.fun bounty "One Pack, One Seriously Upgraded Bowl"](https://make.fun/bounty/u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4) — one complete recipe that turns a single pack of chicken-flavour instant noodles into a proper bowl: a boosted broth (soy, sesame oil, chilli, garlic), a pan-fried sliced chicken thigh, fresh vegetables, a soft-boiled egg and finishing toppings, with exact amounts, timed steps, two variations and three tips.

## How it works

`main.ts` writes the recipe text to `/output/entry.txt` (726 characters, inside the 1–1000 gate). Before writing it validates the entry: character count, all five amount groups (broth boost, protein, vegetables, egg, toppings), timed cooking steps with heat levels, two variations and three tips — and after writing it round-trips the file to prove the bytes on disk match the validated text exactly.

## Run it

```sh
node main.ts
```

It prints the character count and sha256 of the written entry. Run it twice: the output is byte-identical every time.
