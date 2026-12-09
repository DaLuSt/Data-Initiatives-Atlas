# Accessibility

This is what the Data Initiatives Atlas does about accessibility, what has
and has not been checked, what is known to be hard, and how to tell us about a
barrier. It describes the interactive site at
<https://dalust.github.io/Data-Initiatives-Atlas/> and, more briefly, the
Markdown files in this repository. Last reviewed **2026-12-09**.

## Our commitment

We want the Atlas to be usable by everyone who has a reason to read it,
including people who use a keyboard, a screen reader, a magnifier, a phone, or
a high-contrast or dark setting. We use **WCAG 2.2 level AA** as the target.

**We do not claim conformance.** The site has had automated checks and a
developer's review, but not a full audit against WCAG and no testing with
disabled users (see "What has been checked"). Until that has happened, treat
this page as a description of effort, not a guarantee. The audit is on the
public roadmap: [issue #497](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/497)
did everything a browser can emulate (closed 2026-12-09). The item for sessions with
real visitors ([issue #452](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/452)) was
closed the same day by the maintainer: several people have used the site on different
platforms and said it works, and they report problems as they find them. No structured
sessions were held and no screen-reader test was recorded, so a report from you (below) is
the way those gaps get found.

The Atlas is an unfunded open-data project, so we cannot promise response
times of the kind a funded service would. What we can promise is that a report
of a barrier is read, answered, and, where it is a defect in our code, put on
the roadmap.

## Supported environments

The site is a static page with no account, no cookies and no tracking. It
needs JavaScript, because the graph is drawn in the browser, and it loads its
only third-party code (Cytoscape.js) from the same address.

| | What we know |
|---|---|
| **Browsers tested** | Chromium (recent, headless) at desktop width (1366 px), phone width (390 px and 320 px), and a width equal to 200 % zoom on a laptop (683 px). Other browsers (Firefox, Safari) have **not** been tested. |
| **Screen readers** | **None tested.** |
| **Keyboard** | Tested by scripted key presses in Chromium, including whole tasks (search and open an entity, follow a relationship, use the List, sort, filter, open and close the filter drawer on a phone) on 2026-12-09. Not tested by a person who does not know the site. |
| **Colour schemes** | Light and dark follow the operating-system setting. Chromium's forced-colours emulation was run through the automated checks (no violations) and, on 2026-12-09, looked at in screenshots of the overview, List, Compare and detail panel; two problems found there are fixed. Windows High Contrast itself has **not** been tested. |
| **Motion** | The loading spinner and the sidebar slide-in slow down or stop when the system asks for reduced motion. The graph layouts are not animated; the only movement is a short re-centre when you select an entity or move to one with the arrow keys, and since 2026-12-09 that re-centre is instant when the system asks for reduced motion. |

## What is in place

- **Not only a graph.** The **List** view (every entity, sortable, with a CSV
  download) and the **Compare** view (instruments against countries, as a real
  table) give the same information without the drawing, and the detail panel for
  an entity is ordinary text.
- **Keyboard.** A "Skip to content" link, the `/` key for search, <kbd>Esc</kbd>
  to close a panel, and, on the graph, the arrow keys to move between entities
  (in alphabetical order, the same as the List) and <kbd>Enter</kbd> to open the
  one in focus.
- **Structure.** One page heading, labelled controls, regions for the filters
  and the content, and status messages announced through live regions (result
  counts, the graph status line, the CSV download, copying a link).
- **Focus.** A visible 3 px focus outline on every control. Opening an entity
  (from search, the List or Compare) moves focus to its heading in the detail
  panel; closing the panel by keyboard puts focus back where you were. A focused
  control is not hidden under the List's or Compare's sticky header or first column.
- **Phones and zoom.** The filter drawer, when closed, is out of the Tab order;
  opening it moves focus into it and <kbd>Esc</kbd> closes it.
- **Touch.** Controls on phones are at least 40 px high.
- **Reflow.** No horizontal scrolling at 320 px or at 200 % zoom on a laptop
  (checked in Chromium on 2026-10-08).
- **Colour.** Light and dark themes; level and type are also named in text in
  the list, the detail panel and the legend, not shown by colour alone in those
  places.

## What has been checked

- **Automated:** axe-core (WCAG 2.2 A and AA rules plus best practice) on 20
  combinations of view and setup (the Global Atlas, List, Compare, the Explorer
  and a path, in light, dark, phone width and forced colours) on 2026-10-09:
  it found two problems (contrast in the dark theme and in one level colour, and
  two controls under 24 px), now fixed, and **no violations** after. The browser
  suite in CI keeps those fixed. Automated tools find only a part of the real
  problems, so this is a floor, not a pass. The scripted checks, their results and
  what still needs a person are in
  [`docs/accessibility-audit-2026-10.md`](docs/accessibility-audit-2026-10.md).
- **Scripted, beyond axe:** all 380 Tab stops show a focus indicator; no
  horizontal scrolling at 320 px or at 400 % zoom; nothing clips with the
  WCAG text-spacing overrides; the five level colours are at least 3:1 against the
  page in both themes.
- **Scripted:** odd addresses, random sequences of clicks and key presses, and
  the CSV download, in Chromium, for errors and broken states.
- **Reviewed by the developer** on 2026-10-06 (`docs/ux-analysis.md`): first
  screen, wording, mobile layout, detail panel.
- **Added since the audit:** the "Find a country" box above the Country filter (2026-10-13). It has a label
  for screen readers, is reached in the normal Tab order and its behaviour is checked by the browser suite, but the axe run
  above did not include it.
- **Added since the audit:** the hover card on entities (2026-10-15). It follows WCAG 2.2 1.4.13: Escape dismisses it, the
  pointer can move onto it and it stays until dismissed or the pointer or focus leaves; it is a `tooltip` and is not in the
  Tab order. Keyboard users get it on focus in the List and Compare views and with the arrow keys on the graph. The browser
  suite checks these and the card's text contrast in both themes. axe-core (2026-10-15, light and dark, graph and List view,
  with the card showing, and with the Country filter box in use) reported no violations; it first reported one, that the card
  sat outside any landmark, now fixed. A screen-reader pass has not been done.
- **Second scripted pass, 2026-12-04**, after the overview with countries that open on click, the Country filter
  grouped by region and the Compare view by region: axe-core 4.14 on 17 combinations of view and setup found one
  problem (a "None" button whose spoken name did not contain its visible word), now fixed, and **no violations**
  after; the keyboard reaches and opens a country in the overview; every Tab stop shows focus; no horizontal
  scrolling at 320 px or at 200 % zoom. It also **measured the graph's lines and highlights for the first time**
  (see Known limitations, 3). Details in
  [`docs/accessibility-audit-2026-12.md`](docs/accessibility-audit-2026-12.md).
- **In CI since 2026-12-04:** the browser suite runs axe-core (WCAG A and AA rules) on five views in light and
  dark on every pull request, so a new violation fails the check instead of waiting for the next audit.
- **Emulated manual pass, 2026-12-09** (issue #497): keyboard-only tasks, focus not obscured (2.4.11) on about
  2,000 Tab stops in seven views and sizes, 200 % zoom, reduced motion, forced colours looked at in screenshots, and
  the accessibility tree read as a stand-in for a screen reader. It found eight problems, all fixed, most now held by
  the browser suite (details in [`docs/accessibility-audit-2026-12.md`](docs/accessibility-audit-2026-12.md)).
- **Informal use, reported 2026-12-09:** several people have used the site on different platforms (which ones
  was not recorded) and told the maintainer it works; they report problems as they find them.
- **Not done:** a recorded test with NVDA, JAWS, VoiceOver or TalkBack; a recorded test in Firefox or Safari;
  structured sessions with disabled users. No roadmap item is open for these since 2026-12-09; a barrier report
  (below) puts one back.

## Known limitations

1. **The graph drawing is not accessible as a picture.** The canvas is marked as
   an application with instructions, and arrow keys and <kbd>Enter</kbd> move
   through and open entities, but the layout and the lines between entities
   are not conveyed to a screen reader. Use the List and Compare views and an
   entity's "Relationships" section for the same facts.
2. **Reaching the graph by Tab is long without the skip link.** The filters in
   the sidebar come first (about 150 controls). Use "Skip to content", which
   moves focus to the main area of the view you are in.
3. **Colour on the graph carries meaning** (level, type, selection). The five
   level colours (2026-10-09), and the focus and selection ring, highlighted and
   relationship lines and edge labels (2026-12-04) are at least 3:1 against the
   page in both themes. The "Shared context" and "Mentions" lines are drawn faintly
   (about 1.2:1 to 1.5:1) **when shown together with the typed relationships**, on
   purpose, to keep the graph readable; shown on their own they are drawn at
   least 3:1. The same links are listed as text in each entity's detail panel.
   Text drawn over the canvas has not been measured.
4. **Names in many languages.** The page language is English, but entity
   names, and some quotations in the detail panel, are in the languages of the
   sources (Dutch, German, French, Spanish and others) and are not marked with a
   `lang` attribute, so a screen reader may pronounce them with English rules.
   English display names are shown by default where the Atlas has one; the
   official name is always available (the "Names" control).
5. **Dense overview.** The first view draws all entities at once, with labels
   hidden until you zoom in or filter. It is designed to be explored, not read
   in one pass. The List and Compare views are the plainer way in.
6. **Text sources.** Quotations and titles come from official documents and
   websites and are shown as they are written there; their own accessibility is
   outside our control.
7. **The Markdown files** in this repository are read on GitHub or in a text
   editor, with whatever accessibility those provide. Some entity files contain
   wide tables.

## Reporting a barrier

If something on the site or in this repository stops you from reading,
navigating or using it, please tell us.

- **[Report an accessibility barrier](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/new?template=accessibility-barrier.yml)**
  (a GitHub issue form). It asks what you were trying to do, what happened, the
  address of the page, and the browser and assistive technology you use. You do
  not need to know the cause.
- **If GitHub itself is the barrier,** say so through the owner's profile at
  <https://github.com/DaLuSt> and we will find another way.
- **A wrong or misleading fact** in an entity is a different kind of report:
  use the [data correction form](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/new?template=data-correction.yml).
- **A security problem** goes through `SECURITY.md`, not a public issue.

We aim to reply to a barrier report within **14 days**, say whether we accept
it as a defect, and put accepted defects on the [roadmap](docs/roadmap.md) with
the label `accessibility`. We will say plainly when we cannot fix something.

## How this page is kept honest

Each statement above is something that was checked or read in the code on the
date given. The emulated audit (issue #497) is done; when a screen reader, another
browser or a visitor turns up a problem, this page is updated with it: what fails,
what was fixed, and the date. Changes to the site that
affect accessibility should update this file in the same pull request.
