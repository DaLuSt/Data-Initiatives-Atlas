# The Interactive Atlas

The Atlas publishes an interactive knowledge graph built automatically from
this repository's Markdown and YAML.

**[Open the Interactive Atlas →](https://dalust.github.io/Data-Initiatives-Atlas/)**

The repository is the source of truth. The graph is a **derived view** — a
second way of reading exactly the same knowledge base that Obsidian reads
locally.

```
                    Git repository
                          │
                ┌─────────┴─────────┐
                │                   │
             Obsidian          GitHub Pages
                │                   │
                ▼                   ▼
        Local knowledge       Interactive Atlas
             graph                  graph
```

---

## What you can do with it

### Start here

A bare address opens with a **Start here** card over the graph. It says what the
picture is and offers five ways in (a chain from a treaty to a regulator, an EU
directive and the national laws that carry it, the country comparison, the
European Data Protection Board, and one country as a table). Each is an ordinary
link, so it works in a new tab and can be shared. Close it with ✕ or Esc, and
reopen it from **Start here** in the top bar.

### Four views

| View | What it is for |
|---|---|
| **Global Atlas** | The landscape, laid out in bands by geographic level — international at the top, regional below it, national below that, subnational at the bottom — and within each band, one block per scope. Use it to see shape and scale. A bare address opens on an **overview** (the international and regional bodies and every country); **Show all** under the graph draws every entity, and choosing a filter or an entity brings in the rest by itself. |
| **Entity Explorer** | One entity and its neighbourhood, drawn as rings by hop distance. Use it to actually read a part of the graph without being overwhelmed. Depth runs 1–4 hops, and each option tells you how many entities it would show before you pick it — on a hub-heavy graph one extra hop can multiply the result several times over. |
| **Compare** | One supra-national instrument per row, one country per column. Use it to ask *"who did what about this directive?"* — see below. |
| **List** | A sortable, searchable table of every entity. Use it if you would rather not use a graph at all — it is a complete, non-visual route into the Atlas. **Download these rows as CSV** saves exactly what is on screen (after the search and filters) as a spreadsheet file. |

### Compare — one instrument, many countries

The most valuable thing the Atlas holds is cross-country comparison, and for a
long time it existed only as prose tables hand-written inside entity bodies —
where they went stale every time a country was added.

The Compare view generates them instead. Rows are supra-national instruments,
columns are countries, and each cell is one of three states:

| Cell | Meaning | Comes from |
|---|---|---|
| **A national entity** | That country implements the instrument | an `implements-requirement-from` edge pointing at the row |
| **Applies — none modelled** | The Atlas records that the instrument covers that country, but models no national instrument for it | an `applies-in` edge from the row |
| **—** | Nothing recorded either way | neither edge |

The third state is **not** a claim that the instrument does not apply there.
It means the Atlas has not established anything, which is a different
statement and is labelled as such.

Two details worth knowing:

- **Rows respect the sidebar filters; columns respect the country filter
  only.** Rows are supra-national instruments with `country: null`, so
  applying the country filter to them would empty the table. Selecting
  Germany and Poland narrows the *columns*; selecting the Cybersecurity
  domain narrows the *rows*.
- **An implementer with no country of its own** — the EU implementing a UN
  convention — belongs in no column. It is reported on the row rather than
  dropped.

### Search

Type in the search box (or press <kbd>/</kbd> from anywhere). It matches:

- entity **name** — "General Data Protection Regulation"
- entity **ID** — `EU-GDPR`, `DE-BDSG`
- **alternative names** — "DSGVO", "BDSG-neu", "Deutschland"
- **type, level, status, country, region and domain** — "regulation",
  "national", "Germany", "geospatial"

Results are ranked: exact ID match first, then prefix matches, then
substring, then metadata matches, with better-connected entities ahead of
isolated ones. Arrow keys navigate the list, <kbd>Enter</kbd> opens.

The descriptions are searched too. They are a large file, so the site fetches it only
when it is first needed: the first search (here or in **Find path to**), the List view,
the date filter or a CSV download. Until it arrives the results use names, types and
places, and the last row says "Also searching descriptions…"; matches in descriptions
are then added below the results already shown. If the file cannot be loaded, the last
row says so, and typing again retries.

Selecting a result switches to the Entity Explorer and focuses that entity.

### The List view

The List shows its rows at once. The three date columns show "…" while the dates load
and "—" when they could not be loaded; an empty cell means that no date is recorded.
Choosing **List** again retries. The CSV download waits for the dates, and downloads
nothing when they cannot be loaded.

### The hover card

Rest the pointer on an entity — a dot in the graph, a name in the List view or an entity in a Compare
cell — and a small card shows its core information: name (and the other-language name), level, type, status,
country or region, the first sentence of its description and the number of typed relationships. Keyboard
focus on a name in the List or Compare views, or arrow-key focus on the graph, shows it too. <kbd>Esc</kbd>
dismisses it, you can move the pointer onto it, and it goes when the pointer leaves. Clicking still opens the
detail panel. On a touch screen there is no hover, so a tap opens the panel as before and no card appears.
When the graph is too big for labels, the status line under it says that resting the pointer on a dot shows what it
is (not shown on touch screens). The sentence comes from the entity's own small file, which is fetched when the card opens,
so on a slow connection the card shows first and the sentence follows.

### Filters

Everything in the sidebar is derived from the repository at build time — no
country, level, type or status is hard-coded in the application.

The sidebar is ordered by how often each part is used: the **Explorer** controls
(in that view), then **Filters** with **Country**, **Entity type** and **Domain**
open and the rest (level, status, region) collapsed, then the **Legend**, then
**Connections shown**, **Layout** and **Statistics**. Each heading shows how many
options are ticked ("Country (2 of 89)"), and the top-bar **Filters** button shows
how many filter groups are active ("Filters (2)"), which matters most on a phone
where the sidebar is hidden.

| Filter | Source |
|---|---|
| Geographic level | `level` field (`metadata/schema.json` → `levels`) |
| Country | `country` field; labels come from the country anchor entities themselves |
| Region | `region` field |
| Domain | `domains:` field; labels come from the domain entities themselves |
| Entity type | `type` field |
| Status | `status` field |
| Relationship type | `relationships[].type` |
| Provenance | `relationships[].source` — `fact` or `interpretation` |
| Confidence | `relationships[].confidence` |
| Connections shown | which of the three edge classes to draw |

When a new country or domain joins the Atlas it appears in its filter
automatically. Nothing in `site/` needs editing.

The Country list is long and grows with the Atlas, so a **Find a country** box above it narrows it by name (case and
accents are ignored; a ticked country always stays in view).

The **domain** filter is the cross-cutting axis described in
`metadata/taxonomy.md` §1.1: it answers *"what connects to cybersecurity?"*
regardless of type, level or country. Selecting a domain keeps the entities
tagged with it **and the domain entity itself** — the hub they all point at,
which carries no `domains:` of its own.

**Provenance** and **confidence** apply to relationships only, because
shared-context links and mentions carry neither. Filtering to `interpretation`
isolates the connections the Atlas concluded rather than read; filtering to
`low` shows where the Atlas is least sure of its own edges. Both are the
audit route into the graph, and both were previously visible in the detail
panel but impossible to select on.

### Connections shown

The Atlas records three different kinds of link, and the graph keeps them
distinct rather than flattening them into one notion of "connected":

| Class | Drawn as | What it is |
|---|---|---|
| **Relationships** (typed relationships) | solid, arrowed | The `relationships:` block — typed, directed, and carrying `source: fact \| interpretation`, `evidence` and `confidence`. **On by default.** |
| **Shared context** (associations) | dashed, no arrow | ID references in `domains:`, `organisations:`, `related_entities:`, `previous_version:` and `successor:`. Real links in the data, but untyped and unprovenanced. |
| **Mentions** (wikilinks) | dotted, faint | `[[LINKS]]` in the entity body — the same links Obsidian follows. Navigational rather than semantic. |

Relationships marked `source: interpretation` are drawn in the accent
colour and labelled *interpretation* in the detail panel, because the Atlas
distinguishes what a source says from what the Atlas concludes.

### Names

Many records are named in their own language. Where the file has a short English
name (`name_en`), the Atlas shows it by default in the graph, list, comparison
and search, and the detail panel gives both names. It is the Atlas's own label,
not necessarily an official translation. The **Names** control in the sidebar
switches to official titles only; both names stay searchable. Records without an
English name show their official title either way.

### Entity details

Click any node, or any entity name in the List view. The panel shows only
metadata that actually exists on that entity — name, ID, type, level,
country, region, status, description, alternative names, an **About this
record** block (legal rank, sourcing, Atlas confidence, research depth and the
date last checked, with a line saying these describe how well the Atlas knows
the entity, not the entity itself), start and end dates, domains,
organisations, version lineage, relationships in both directions, and sources.
Each relationship's evidence is collapsed under an **Evidence** link, and a
relationship whose cited page was found by search but never read is tagged
**source not read**. (In the repository these fields are `verification`,
`confidence` and `coverage`.)

On a phone the panel sits under the graph instead of over it, so the graph is
fitted to the space left; it starts as a short strip, and **Show more** opens it
to most of the screen.

Every panel ends with **Open entity on GitHub**, linking to the Markdown
file the entity is defined in. The List view links to the same file from
every row.

### Deep links

`…/#EU-GDPR` opens the Atlas focused on that entity. The URL updates as you
navigate, so any view of the graph can be shared or bookmarked. `all=1` in the
address means "Show all" was chosen.

The footer has **Copy link to this view**, which copies that address, and links
to the generated `graph.json` and `details.json` for anyone who wants the data
itself.

---

## Reading the picture

- **Colour = geographic level.** Purple international, blue regional, green
  national, olive subnational.
- **Shape = entity type.** Diamonds are legislation, rounded rectangles
  organisations, hexagons standards, pentagons frameworks, stars country and
  region anchors, and so on.
- **Size = number of typed relationships.** Well-connected entities are
  larger.
- **Arrows = direction.** `EU-GDPR --applies-in--> DE` is drawn as an arrow
  from the regulation to the country, never as an undirected line.

Colour and shape carry different facets on purpose, so neither is the only
cue.

### Position

The Global Atlas places nodes rather than simulating them, so the same
repository always produces the same picture.

- **Vertical band = geographic level**, in order: international, regional,
  national, subnational. This is the Atlas's core claim about how instruments
  descend, and it is the one thing the layout will not trade away.
- **Block within a band = scope.** For national entities the scope is the
  country, so the national band reads as seven separate clumps rather than
  one continuous ribbon. It is worth knowing why that works so cleanly:
  **every typed relationship between two country-attributed entities stays
  inside one country — 131 of 131.** Not one crosses a border. The blocks
  are not a drawing convention; they are what the data does.
- **Position inside a block = connectivity.** Each block leads with its
  best-connected member and trails off into its periphery.

Connectivity is measured over the **edges currently on screen**, not the
whole Atlas, so turning wikilinks on re-orders the blocks. That is
deliberate: the ordering describes what you are looking at.

### Force-directed as an alternative

The sidebar's **Layout** control offers a second arrangement for the Global
Atlas, in which connected entities are pulled together by simulation instead
of placed on a grid.

It is an alternative, not a replacement, because it trades away the one
thing the grouped layout exists to show: **geographic level stops being
positional and survives only as colour.** Use it to see clusters and
bridges; use the grouped layout to see the UN → EU → national descent.

With the default connections (typed relationships only) the positions are the
ones worked out for the whole Atlas when the site was built, so the layout
appears at once; a filtered view shows each entity where it sits in that full
picture. If you also switch on shared-context links or mentions, the page
works the layout out itself, which takes a few seconds on a large view and is
refused above 900 entities.

Edge weight drives distance, and it is worth knowing how much of that
actually survives the simulation:

| | Effect |
|---|---|
| Typed relationships | **Pull hardest** — the tightest class, ~72 px against ~132 px for associations |
| Low-confidence relationships | **Held ~22% further apart** than medium ones — 203 px against 166 px |
| `confidence: high` | **No claim.** Only 2 of 354 relationships carry it, so any average over them is noise |
| Wikilinks | Given almost no pull, so 1,392 of them cannot reshape the graph — but a slack spring is not a long one, and they end up floating at whatever spacing the other forces leave |

The layout is **seeded from the grouped positions rather than randomised**,
so the same graph produces the same picture rather than a different one each
time.

Above **900 visible entities** the simulation is declined and the grouped
layout is kept, with the sidebar saying so. Narrow the filters to use it on
a large graph.

Your choice of layout is **not remembered between visits** — the page stores
nothing about you (see `SECURITY.md`).

Labels fade out when they would be too small to read and return as you zoom
in. In a dense view the status line tells you so.

---

## Accessibility

- The **List view** is a complete non-graph alternative — every entity,
  sortable, searchable, with links to the source Markdown.
- <kbd>/</kbd> focuses search; arrow keys and <kbd>Enter</kbd> drive the
  results; <kbd>Esc</kbd> closes the panel.
- A skip link, a single `h1`, labelled controls, live regions for status,
  and visible focus outlines.
- Light and dark themes follow the operating system setting.
- On the graph, once it has focus, the arrow keys move between entities (in the
  List view's alphabetical order) and <kbd>Enter</kbd> opens the one in focus. The
  "Skip to content" link moves focus to the main area of the view you are in, so you
  do not have to tab through the filters first.
- The drawing itself (layout and lines) is not conveyed to a screen reader; the List
  view exists so the graph is never the only way in.
- `ACCESSIBILITY.md` at the top of the repository is the full statement: what has
  been checked, the known limits and how to report a barrier.

---

## Related documents

- [`graph-architecture.md`](graph-architecture.md) — how data becomes nodes
  and edges, and why the design is what it is.
- [`graph-development.md`](graph-development.md) — running and debugging the
  graph locally.
- [`github-pages.md`](github-pages.md) — how the site is built and deployed.
