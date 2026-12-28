# Research Queue

**Purpose.** A list of specific, scoped research leads that are not yet
entities: something named or implied by an existing entity's sources, but
not itself researched, sourced and written up. This is the Atlas's
to-do list for turning a loose end into a real entity — not a place to
store findings, and not a historical log.

## How to use this file

- **Adding an item.** One row per lead. Name the entity or edge you'd
  create, say why it matters (what it would connect to, what gap it
  closes), and note where it was seen (which existing entity's sources
  mentioned it, or where you found it). Keep it to what's needed to pick
  the item back up cold — this file is a pointer, not a draft.
- **Closing an item.** Once a lead has a `type`, an ID, at least one
  authoritative source read directly, and a clear relationship to the
  rest of the graph, create the entity (or add the relationship) and
  **delete the row**. Don't strike it through — a struck-out row still
  takes up space and this file is supposed to get shorter as work
  closes, not longer.
- **Batches.** When picking up several items in one pass, it's fine to
  work through them together and land them in one commit/PR, but still
  delete each row as its item closes rather than batching the deletions
  into a single end-of-pass edit.
- **When a lead turns out to be unfounded, or the source doesn't hold
  up**, delete the row anyway and say why in the commit — a closed
  question (even "no, that's not real") doesn't belong on an open-work
  list either. If it's worth remembering *that* it was checked and came
  back empty, that belongs in `discovery/unresolved.md` instead.

## Where this differs from the other `discovery/` files

- **`discovery/candidates.md`** is for weaker, less-verified leads —
  compiled from search results rather than a source actually read, or
  not yet clearly scoped enough to research directly. A candidate
  graduates to this file once it's specific enough to act on, and
  graduates again to a real entity once it's sourced.
- **`discovery/unresolved.md`** is for open *questions* about existing
  entities — a fact that couldn't be verified, a relationship that seems
  plausible but isn't directly sourced — not for missing entities.
- **`progress/completed.md`** is the historical record of what has
  already been researched and closed, batch by batch. Once a row here
  closes, its story belongs there and on the entity itself, not in this
  file.

## All queued leads

This page uses the same master-table layout as `discovery/unresolved.md`
(one table, sorted by area; closed rows are deleted, not struck through;
row IDs are `Q1`, `Q2`, … so they cannot be confused with the numeric rows
in `unresolved.md`, and are not renumbered when a row is removed).

| # | Area | Entity / Topic | Lead | Why it matters / where seen | Status | Noted |
|---|---|---|---|---|---|---|
| 2 | Statistics oversight | Portugal (Conselho Superior de Estatística) | **Re-tried 2026-12-09:** `ine.pt` (Statistics Portugal, which hosts the Council's pages) and `pgdlisboa.pt` do not connect, and `diariodarepublica.pt` is still a JavaScript shell. The national statistical system's steering body under Lei 22/2008 (arts. 10-13), per search summaries of acts that cite it: three-year terms, members named by the Prime Minister. Create it when the law or the Council's own page can be read (`diariodarepublica.pt` is a JavaScript shell) | Sweden's ROS (SE-ROS) and Germany's Statistischer Beirat (DE-STATISTISCHER-BEIRAT) were added 2026-10-11 from their own pages and the statute. Austria and Ireland on 2026-10-11 earlier; Spain's CSE is consultative and was not added | Open | 2026-10-11 |
| 3 | European statistics | EU (Regulation (EU) 2025/2458) | European statistics on population and housing: the frame for the population and housing census and yearly and quarterly statistics, repealing Regulations (EC) No 763/2008 and (EU) No 1260/2013. Its first implementing act, (EU) 2026/2723 of 14 December 2026, sets the data sets and metadata. Readable at the Publications Office (CELEX 32025R2458) | Belongs beside [[EU-REG-223-2009]]; found in the check of new EU acts on 2026-12-28 | Open | 2026-12-28 |

**2 leads are queued.** Delete a row when its entity exists; when the table is empty again, say so here.
