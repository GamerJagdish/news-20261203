# news-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/GamerJagdish/news-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/GamerJagdish/news-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

The world's news of Thursday 3 December 2026 on one 1024 × 1024 front page: thirteen drawn scenes (three leads and ten cards, each with a label on its picture), six numbers of the day, one-line dispatches by region, a story map and a date check listing nearby days' news that was left out.

The page is HTML and SVG (`page/front.html` draws it, `page/stories.js` holds the day's stories) and is captured to `entry.png` with headless Edge or Chromium (`node page/render.mjs`, which also writes a 300 px preview to `out/`). `main.ts` checks the PNG against the contest's file rules and copies it to `/output/entry.png`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
