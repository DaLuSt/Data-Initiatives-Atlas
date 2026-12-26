# Load time on slow networks

Roadmap #507. The question: how long does a visitor on a slow connection or an
older phone wait for the first graph, and what happens as the Atlas grows?

## How the page loads

1. `index.html`, `app.css`, `app.js`, `csv.js`, `force-options.js` and `vendor/cytoscape.min.js`.
2. `opening.json`: the part of `graph.json` the overview shows, and the counts and filter lists. The first graph is drawn when it has arrived.
3. `graph.json` (every node and edge), and `layout.json` (the stored force layout, about 23 KB gzipped) beside it, as soon as the first
   graph is drawn. The picture does not change when they arrive; a choice that needs them is drawn then. A missing `layout.json` is not an error.

An address with a `#` part skips step 2 and waits for step 3, because it may point at any entity. That is all a plain visit
downloads. The rest is fetched when it is needed (roadmap #1207):

4. `entities/<ID>.json`, one small file per entity, when that entity is opened or its hover card is
   shown: its description, dates, sources, evidence, research notes and the dates its timeline needs.
5. `details.json` (every entity's description, dates and confidence), once, on the first search, use of the path
   finder, List view, date filter or CSV download. A link that opens the List view or sets a date loads it at the start.
   `TestLoadBudget` checks that the boot code does not fetch it, and `tools/test_ui.mjs` checks the same in a browser.

GitHub Pages sends text files gzipped, so sizes below are gzipped.

## Measured, 2026-10-13 (855 entities)

| File | Raw | Gzipped |
|---|---|---|
| everything on the first-graph path except `graph.json` | 0.6 MB (mostly Cytoscape) | 182 KB |
| `graph.json` | 1.2 MB | 112 KB |
| first-graph path in total | | 294 KB |
| `details.json` | 2.0 MB | 489 KB |

Time until the first graph is drawn, median of 3 runs, taken with
`tools/measure_load.mjs` (Chrome DevTools network and CPU throttling):

| Profile | First graph | `details.json` arrived |
|---|---|---|
| No throttling | 0.7 s | 0.9 s |
| Slow 4G, 4x CPU slowdown | 4.7 s | 7.4 s |
| Fast 3G, 4x CPU slowdown | 5.9 s | 9.1 s |
| Slow 3G, 6x CPU slowdown | 15.0 s | 25.1 s |

The "phone" here is emulated by slowing this machine's CPU, not a real phone.
Treat the numbers as a model: good for comparing one build with another, not
a promise about any device.

## What the time is made of

CPU, more than bytes. With the network unthrottled and only the 4x CPU slowdown
the first graph takes 3.0 s, against 0.7 s without any throttling. Most of that
is building the graph and running the layout. The bytes add the rest: about
1.7 s on Slow 4G.

## Projection

Scaled test copies of the site (the real data duplicated, so edges are
over-counted, which is the cautious direction):

| Entities | `graph.json` gz | `details.json` gz | First graph, Slow 4G + 4x CPU | 4x CPU only |
|---|---|---|---|---|
| 855 (now) | 112 KB | 489 KB | 4.6 s | 3.0 s |
| 1,710 (2x) | 219 KB | 976 KB | 7.5 s | 5.8 s |
| 4,275 (5x) | 540 KB | 2.4 MB | 12.7 s | 8.7 s |

A direct measurement on the 194-country test build of `docs/scale-check.md` (1,087 entities) gave 5.2 s,
in line with this table. Growth is roughly linear in entities. Going from 89 to about 195 country
anchors (#508) adds about 100 entities, roughly 12%; the entities written for
each country add more over time.

## The budget

| Measure | Budget | Now |
|---|---|---|
| First graph, Slow 4G + 4x CPU | 5 s | **3.6 s** (overview, 2,101 entities, 2026-12-26; 15 runs) |
| `opening.json`, gzipped | 100 KB | 48 KB |
| Page + scripts + `opening.json`, gzipped | 350 KB | 248 KB (71%) |
| `graph.json`, gzipped | 400 KB | 249 KB (62%); does not hold up the first graph of a plain visit |
| `details.json`, gzipped | 1 MB | 303 KB, not part of a plain visit (#1207) |
| Each `entities/<ID>.json`, gzipped | 40 KB | 18 KB for the largest, 1.7 KB for the median |

The `details.json` and entity-file lines are those of 2,074 entities on 2026-12-24, the others those of 2,101 on 2026-12-26.
The first five lines except the time are enforced by `TestLoadBudget` in `tools/test_build_graph.py`, the entity-file line by
`TestSplit` in `tools/test_entities.py`. The time line is not a CI check (timings depend on the machine); re-measure with
`tools/measure_load.mjs` at each further 250 entities (last done at 2,101 on 2026-12-26).

**The limits were changed on 2026-12-26** (owner's decision). `graph.json` had 1.4 KB left of its 250 KB, so about a dozen
more entities would have failed the build. The first graph no longer waits for that file, so its limit is now 400 KB, and the
tight limits are on what the first graph does wait for. At 90 to 120 bytes per entity, 400 KB is room for roughly 1,250 to
1,650 more entities. `opening.json` grows with the international and regional bodies, the countries and the links between
them, not with each country's own entities.

**What the 400 KB does not protect:** an address with a `#` part still waits for all of `graph.json` (see the
measurements of 2026-12-26 below), and gets slower as the Atlas grows. Measure one of those addresses too.

## The hover card

The hover card (roadmap #640) finds the node under the pointer by scanning the visible nodes once per animation
frame while the pointer moves over the graph, because on a hub the lines drawn over a node take the pointer's
hit-test from Cytoscape. Measured: 1.1 ms per pointer move over 872 nodes (2.3 ms with the 4x CPU slowdown) and 3.0 ms
over the 1,087-node test copy. Nothing runs at boot and nothing runs when the pointer is still.

## The overview and the stored layout (2026-10-16, roadmap #508)

The graph reached 902 entities, and two changes keep it cheap from here on.

- **The first screen is an overview**: the international and regional entities
  and every country (307 of 902 today), not every entity. "Show all" draws the
  rest. What is drawn is what costs, so this scales with the number of
  countries and bodies, not with every entity written for each country.
- **The force layout is stored, not simulated.** `tools/build_layout.mjs`
  works the whole layout out at build time (3.5 s in Node) and the page draws
  it. The live simulation took about **12 s** at 902 entities in headless
  Chrome and 1.0 s at 258; stored, switching to the force layout is instant at
  any size. It is used only for typed relationships, the default; with shared
  context links or mentions switched on the page still simulates, and refuses
  above `FORCE_MAX` (900) nodes.

Measured on 2026-10-16, median of 3, `tools/measure_load.mjs` (902 entities):

| Profile | Every entity (`#all=1`, the old default) | Overview (the new default) |
|---|---|---|
| No throttling | 0.6 s | 0.4 s |
| Slow 4G, 4x CPU slowdown | 4.3 s | 3.3 s |

So the first graph is about a quarter faster, not several times faster: much of
the cost at boot is the page and Cytoscape themselves, and the overview still
draws 307 nodes and 834 connections. The larger effect is on the layouts:
force goes from "declined above 900, and 12 s below" to instant.

### Re-measured at 1,032 entities (2026-10-24)

Same machine and method as above, median of 3, the overview as the default: **0.6 s** unthrottled and **3.5 s** on Slow 4G with the
4x CPU slowdown (`details.json` arrived at 0.8 s and 6.5 s). Gzipped: `graph.json` 130 KB, `details.json` 537 KB, the page and its
scripts 183 KB (314 KB with `graph.json`). Entities grew 14% since 902 (2026-10-16) and the first graph 6% (3.3 s to 3.5 s), because the
overview grows with the number of bodies and countries, not with every entity. The budget of 5 s still has 1.5 s of room.

### Re-measured at 1,350 entities and 195 countries (2026-11-29)

Re-run for roadmap #508 once every UN member state had an anchor. Median of 3, `tools/measure_load.mjs`, in a cloud
container (not the machine of the earlier runs, so compare trends, not tenths): the overview's first graph took **0.5 s**
unthrottled and **3.8 s** on Slow 4G with the 4x CPU slowdown (`details.json` arrived at 0.7 s and 7.4 s); every entity
(`#all=1`) took **4.5 s** (`details.json` at 8.1 s). Gzipped: `graph.json` 163 KB, `details.json` 679 KB, the page and its
scripts with `graph.json` 347 KB. Entities grew 31% since 2026-10-24 and the overview's first graph about 9% (3.5 s to
3.8 s), so the 5 s budget still has about 1.2 s of room; of the size budgets the first-graph path is the closest, at 77%.

### Re-measured at 1,585 entities (2026-12-13)

Roadmap #1090. Median of 3, `tools/measure_load.mjs`, cloud container: the overview's first graph took **0.4 s**
unthrottled and **3.9 s** on Slow 4G with the 4x CPU slowdown (`details.json` at 0.6 s and 8.4 s); every entity
(`#all=1`) **4.7 s** on Slow 4G (`details.json` at 9.1 s). Gzipped: `graph.json` 198 KB (79%), `details.json`
836 KB (84%), the page and its scripts with `graph.json` about 387 KB (86%).

The time budget had about 1.1 s of room when this was written (1,585 entities). **The size budgets are now the limit.** Since 1,350 entities, each
entity has added about 0.67 KB gzipped to `details.json`, 0.15 KB to `graph.json` and 0.17 KB to the first-graph
path. At that rate `details.json` passes 1 MB at about **1,830 entities**, the first-graph path its 450 KB at about
1,950 and `graph.json` its 250 KB at about 1,935; `TestLoadBudget` then fails the build.

**Done the same day (#1100):** sources, evidence and research notes now live in `site/entities/<ID>.json`, fetched when
an entity opens; `details.json` fell from **836 KB to 239 KB** gzipped (24% of its budget). The largest entity file is
the UN's, 63 KB uncompressed.

**Next step chosen:** move the heavy per-entity fields (sources, evidence, and later the research notes of #1100)
out of `details.json` into one small file per entity, fetched when an entity is opened, and keep in `details.json`
only what the list, search and hover card need. It must land before about 1,800 entities; the same per-entity files
serve #1100 (notes in the panel) and #1103 (indexable pages). For `graph.json` and the first-graph path, the next
step after that is the one already listed below: collapse each country into one node in the overview.

### `details.json` only when it is needed (2026-12-24, roadmap #1207)

Until now every visit downloaded `details.json` after the first graph, used or not. It is now fetched on first use, and
each entity file carries what the detail panel and the hover card took from it (`details`, and `related_dates` for the
timeline). The format and content of `graph.json` and `details.json` did not change.

Sizes at 2,074 entities, from a build with the full git history (so with the `added` dates the live site has), gzip level 6:

| What is downloaded, gzipped | Before | After |
|---|---|---|
| Page, scripts, `graph.json` and `layout.json` | 464 KB | 464 KB |
| `details.json` on every visit | 303 KB | 0 |
| **A plain visit** | **766 KB** | **464 KB** (39% less) |
| Opening an entity: median / 95th percentile / largest (`EU-GDPR`) | 1.5 / 4.3 / 17.8 KB | 1.7 / 4.5 / 17.9 KB |
| All entity files together (hosting and the release zip, not a visit) | 3.87 MB | 4.27 MB |

These are sums of file sizes, without headers, and "after" does not count what the change adds to the page and
`app.js`. **Not measured yet:** load times with this change, in the emulated profiles or on the live site. The time to
the first graph is not expected to change much, because `details.json` was already fetched after it. What does change is
the first search on a slow line: matches on names, types and places appear at once, and matches on descriptions follow
when `details.json` has arrived.

### The opening file (2026-12-26)

`tools/build_graph.py` writes `opening.json` beside `graph.json`: the same format with only the overview's 599 entities and
the 1,979 typed links between them, and complete counts, filter lists and vocabularies. `graph.json` did not change.

Measured with `tools/measure_load.mjs` at 2,101 entities on Slow 4G with the 4x CPU slowdown, cloud container, before and
after in turn on the same machine:

| Address | First graph before | After | Downloaded in the whole visit, before | After |
|---|---|---|---|---|
| The bare address (15 runs each, in five rounds of three; the median of the rounds' medians) | 4.7 s (4.6 to 4.8) | **3.6 s** (3.4 to 3.7) | 470 KB | 519 KB |
| `#EU-GDPR` (3 runs each) | 6.4 s | 6.3 s | 488 KB | 489 KB |

The gain is about a second. The price is the opening file itself: 49 KB more in a whole visit. Until `graph.json` has
arrived, searching, filtering, opening a country and the other views wait for it and say so.

## What to do when the budget is missed

In order of expected effect:

1. ~~Lay out less at boot~~ (done 2026-10-16: the overview and the stored
   layout). Next in this line: collapse each country into one node and
   expand it on a click, so the overview stays the size of the number of
   countries however much each one holds.
2. ~~Split `graph.json` by level so the first draw reads a smaller file~~ (done 2026-12-26: `opening.json`).
3. Drop fields the first draw does not use from `graph.json` and move them to
   `details.json`.

Compression, the usual first fix, is already in place on GitHub Pages.

## Measuring again

```
python tools/build_graph.py
node tools/build_layout.mjs
npm install playwright-core
CHROME_PATH=/path/to/chrome node tools/measure_load.mjs
```

It prints, for each profile, the median time until the first graph, the gzipped KB downloaded, and whether
`details.json` was requested. On a plain address it should not be; with `HASH='#view=list'` it should.

`SITE=<folder>` measures another copy of the site; `HASH='#all=1'` loads a
particular address (the default is the overview); `PROFILE=<regex>` keeps only
the profiles whose name matches.
