# The World in One Day — 28 November 2026

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/irwan11795/makefun-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/irwan11795/makefun-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

One image that sums up the world's news of Saturday, 28 November 2026:
45 dated stories from 7 regions, laid out as a broadsheet front page, with a
markets strip and a region colour legend. Every story happened, or was first
reported, on 28 November 2026 — each one date-checked against the day's
reporting (AP, Reuters, BBC, AFP, Al Jazeera and others). The lead story is
the blast beside a school in Kunar, Afghanistan: 7 pupils killed, 99 hurt.

## How it works

`main.ts` copies the baked-in `entry.png` (1024×1024, 181 KB) to
`/output/entry.png`, byte for byte. No network, no randomness — two runs
produce identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- Masthead: title, the date in red, and the story count.
- Top story: the Kunar blast, with a drawn illustration.
- 44 more stories in a five-column grid, each in its own box with a dateline,
  a pictogram, a headline, one supporting line, and its key figure in a red
  circle (numbers stand out by the circle, never by size).
- Markets strip (S&P 500, Nasdaq, Nikkei, FTSE, DAX, Brent) and a footer
  naming the sources.
- Region colours: North America navy, Latin America green, Europe purple,
  Middle East red, Africa orange, Asia teal, Oceania violet, World grey.

## License

MIT — see `LICENSE`.
