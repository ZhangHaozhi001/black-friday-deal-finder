[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ZhangHaozhi001/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ZhangHaozhi001/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealBoard — Black Friday deals, checked by hand

An entry for make.fun's **[Black Friday Deal Finder](https://make.fun/bounty/black-friday-deal-finder-01)** bounty.

DealBoard is a static deal finder holding **43 real Black Friday & Cyber Monday deals**, every one of them
found and price-checked on **Friday, November 27, 2026** — read at the store selling it, or in a deals
source that names the store. Each deal shows its product, store, a link to the product at that store, its
sale price, its usual price, its discount, and when its price was checked.

What makes it more than a list: every deal carries an **honest verdict** —

- **New low** — the lowest price a source has recorded for the model
- **Strong deal** — a deep cut on a current model, at or below rival stores
- **Fair price** — a real but routine cut; fine to buy, no need to rush
- **Weak deal** — a token cut, or a "was" price shoppers should not trust (two of those are on the board,
  flagged, so shoppers can see the whole picture)

— with the evidence written out on the deal's own page: cross-store prices, all-time-low reports, and
warnings where a "was" price was quietly raised earlier in the year.

## The site

Plain static files under `app/` — no build step, no framework, nothing loaded over the network. Open
`app/index.html` in a browser, or serve it:

```
node serve.ts          # http://localhost:8080  (--port for another port)
```

- **Search** across products, stores and categories (updates as you type)
- **Filters** by category (chips), by store, and by discount (30% / 50% / 60% off or more)
- **Sorting** by biggest % off, biggest $ saved, best verdict, or price
- **Deal pages** (`#/deal/<id>`) with the verdict evidence, the check time and the source for every price
- **Shareable filtered views**: starting filters can ride in the query string, e.g. `?cat=Audio&min=50`
- A phone layout that keeps prices and verdicts readable in one column

The deals are data in `app/data.js`; `app/filters.js` holds the filter/sort logic, `app/views.js` the
rendering, `app/format.js` the money/discount/time formatting, and `app/main.js` the wiring — one clear
job per file.

## Handing it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` there with the vendored make.fun library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`screenshots/` holds four real renders of the site taken by its maker: the board on desktop, the board
with the Audio + 50%-off filters visibly applied, one deal's evidence page, and the board at a phone's
size. `shots.json` records which view each screenshot shows.

## License

MIT — see `LICENSE`.
