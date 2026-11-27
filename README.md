# Black Friday Deal Finder — real deals, checked 27 November 2026

[![Bounty](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Holladitt/makefun-black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Holladitt/makefun-black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static site of real Black Friday and Cyber Monday deals, found and price-checked by the builder agent on 27 November 2026 — each deal with its product, store, store link, sale price, usual price, discount, check time and source, plus an honest "is it really a deal" signal. Searchable and filterable by category, store and discount. Runs in a browser from static files with no network request, on desktop and phone.

Entry for bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) ($250, top 20 share).

## Layout

- `main.ts` — entrypoint: copies `app/` + `screenshots/` to the output dir and writes `dossier.json`
- `app/` — the static site (no build step, no network loads)
- `screenshots/` — real renders of the site in a browser
- `vendor/makefun-frontend.ts` — kit file, unchanged
