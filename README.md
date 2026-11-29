[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/An401500/news-image-20261129-makefun/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/An401500/news-image-20261129-makefun/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# The Sunday Globe — 29 November 2026

One image that sums up Sunday 29 November 2026, laid out as a newspaper
front page: **The Sunday Globe**, morning edition.

## What the page shows

- **Lead story — Taiwan decides.** In Taiwan's local elections the opposition
  Kuomintang took 11 of the 22 city and county top posts to the ruling DPP's
  10 (one independent), while the DPP flipped six seats including Taichung.
  On the same day, referendum No. 22 passed: voters backed scrapping the
  "nuclear-free homeland" policy and bringing nuclear power back, 7.43 million
  yes votes to 4.56 million no — 62% to 38%.
- **Three figures in black:** 11–10–1 (Taiwan's mayoral seats), 62% YES (the
  referendum), and 38.7 million (Spaniards voting today).
- **Around the world:** Spain votes in a snap general election for all 350
  Congress seats, with the PP leading the polls but likely needing Vox to
  govern; Iran says two tankers hit mines and caught fire near the Strait of
  Hormuz; a blast at a mining-explosives depot beside a school in Kunar,
  Afghanistan, killed at least 10 people, most of them children; and Los
  Angeles was shaken by a magnitude 5.0 earthquake off Manhattan Beach, its
  biggest since 2014.
- **Sport:** Carlos Alcaraz fired Spain past Britain 2–0 into the Davis Cup
  final against holders Italy; Brentford routed Manchester United 4–0 at Old
  Trafford; Real Madrid lost 2–1 at home to Alavés.
- **In brief:** the 100th Macy's Thanksgiving parade finally stepped off two
  days late, the US Air Force's Cloud One platform was breached, Netanyahu
  offered Eisenkot the first turn as prime minister in unity talks, and the
  WHO warned of measles immunity gaps in South-East Asia.

Every figure on the page comes from reporting published on the morning of
29 November 2026 (Focus Taiwan / Taiwan's Central Election Commission,
Reuters, Al Jazeera, AP, USGS, Xinhua/IRNA, ESPN). Claims that rest on one
side's word — such as Iran's account of the tankers — are worded as claims,
and casualty figures that were still being updated are given as "at least".

## How it works

`entry.png` is a 1024×1024 front page rendered from `design.html` (kept in
the build notes, not in this repository) and shipped as a file. `main.ts`
does no drawing and needs no network: it checks that `entry.png` is a whole,
well-formed PNG — the 8-byte signature, a 13-byte IHDR describing a
1024×1024 8-bit RGB/RGBA image, a valid CRC-32 on every chunk, and an IEND
chunk that ends exactly at the end of the file — then copies it byte for byte
to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and verifies the copy by length
and SHA-256. Running it twice writes identical bytes.

## Files

- `entry.png` — the front page (1024×1024, under 1 MiB)
- `main.ts` — validator and copier (Node 22, standard library only)
- `README.md` — this file
- `LICENSE` — MIT

## Licence

MIT — see `LICENSE`.
