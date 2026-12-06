# One-Sentence Moon Restaurant Review

[![make.fun · u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/lixiong8703/moon-restaurant-line/rank.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/lixiong8703/moon-restaurant-line/reward.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba?utm_source=github&utm_medium=readme&utm_campaign=u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

One sentence reviewing the Moon as a restaurant, from a diner who ate there last night: the food is grey, the service is silent, and the bill is the only thing with any weight. It was picked from an 18-candidate pool by a pairwise elimination tournament run in the judge's stated criteria order (on-subject first, then commitment to the Moon as a restaurant, critic's voice, one fresh comic idea, and sentence build); the full pool and tournament are recorded in the header comment of `main.ts`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program self-checks the entry at runtime (UTF-8, 1–240 characters, single line, single sentence, non-blank, Moon/bill/weight anchors present) and throws if any gate fails.
