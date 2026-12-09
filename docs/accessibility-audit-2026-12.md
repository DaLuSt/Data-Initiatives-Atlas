# Accessibility audit, December 2026

A second scripted pass for roadmap #497, after the features added since the first
([`accessibility-audit-2026-10.md`](accessibility-audit-2026-10.md)): the overview with countries that open on
click (#958), the Country filter grouped by UN region with "All" and "None" per region and the Compare view by
region (#957), and the `member-of` links (#986). **It is not a full audit and not a conformance claim**; what
needs a person is unchanged and listed at the end of the October report. Done 2026-12-04 in Chromium (headless,
Playwright 1.63 client) with axe-core 4.14.0, on the site as built from `main`.

## What was run

| Check | How | Result |
|---|---|---|
| Automated rules | axe-core, tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`; the start card, Global Atlas overview, List, Compare (also by region), Explorer, Explorer with a path, the detail panel and phone width; light and dark, reduced motion, with every filter group opened: 17 runs | **Before: 1 violation** on every desktop view (below). **After the fix: 0 violations.** |
| Keyboard: the overview | Arrow keys on the graph until a country has focus, then Enter | Reaches a country (Afghanistan, first in order) and opens it in place (`open=AF` in the address) |
| Keyboard focus (2.4.7) | Tab through three views (overview, Compare, overview with a country open): about 1,350 tab stops checked for an outline or shadow | All show an indicator, including the new controls: "Show all", "Close all", the region "All" and "None" buttons, the Compare "by region" box (reached two stops after "Skip to content") |
| Reflow (1.4.10) | 320 px and 683 px (200 % zoom on a laptop): overview, List, Compare, detail panel | No horizontal scrolling |
| Graph contrast (1.4.11), measured for the first time | colour and opacity of each line and ring, against the page, both themes | Focus and selection ring 5.36:1 (light) / 7.09:1 (dark); highlighted edges 4.53 / 8.68; relationship edges 3.72 / 4.96; edge labels 6.28 / 7.82. **"Shared context" and "Mentions" lines 1.37 and 1.18 (light), 1.51 and 1.23 (dark)**: see below |

## Defects found, and fixed

1. **Label in name (2.5.3).** The "None" button of each region in the Country filter had the accessible name
   "Clear the countries in Africa", which does not contain its visible text, so a speech-input user saying
   "click None" would not reach it. Now "None: clear the countries in Africa". ("All" was already "Select all
   countries in …".)
2. **Faint lines shown on their own (1.4.11).** The "Shared context" and "Mentions" lines are deliberately faint
   beside the typed relationships, and are off by default. When a visitor turns the typed relationships off and
   shows only those, they are the content, and they were below 3:1. By the owner's decision (2026-12-04) they now
   keep their faint style when mixed with relationships and are drawn at least 3:1 when shown alone (measured
   4.97:1 light, 6.55:1 dark). The browser suite checks this in both themes.

## Not changed

The faint style when "Shared context" or "Mentions" are shown together with the typed relationships stays below
3:1 on purpose: it keeps the default graph readable, and the same links are listed as text in each entity's
detail panel. `ACCESSIBILITY.md` says so.

## Emulated manual pass, 2026-12-09

The manual part of roadmap #497, as far as a browser can emulate it: Chromium (headless, Playwright), on the site
as built from `main`, at 1366 x 800 unless stated. The owner's decision (2026-12-09) was to run these, fix what
they find and move the real screen-reader check to #452, which needs people anyway.

| Check | How | Result |
|---|---|---|
| Focus not obscured (2.4.11) | Tab through each view; for every stop, test five points of the focused control with `elementFromPoint`: overview, List, Compare, Explorer, detail panel, phone width (390 px) and 200 % zoom (683 x 400) | Compare: a focused entity button ended up under the sticky header or first column. Phone and 200 % zoom: about 270 stops per pass were **off screen**, in the closed filter drawer. Both fixed (1, 2) |
| Keyboard-only tasks | Escape the start card; skip link; `/` to search; pick a result; read the detail panel; follow a relationship; Escape; List view; open a row; close; sort; filter by country; Compare | All could be done, but reaching the detail panel after a search pick took **285 Tab presses**, and opening a List row or closing the panel dropped focus to the page body (3) |
| Sort state | Sort a List column, read the header's attributes | No `aria-sort`, so a screen reader did not say how the list is sorted (4) |
| Filter drawer on a phone | Open with Enter, Tab, Escape | Focus stayed outside the opened drawer; Escape did not close it (5) |
| Reduced motion (2.3.3, AAA) | Read the code for every animation | The graph's re-centre (150 to 250 ms) ignored the setting (6) |
| Forced colours, looked at | Screenshots of the overview, List, Compare and detail panel with `forced-colors: active` | Entity buttons styled as links read as plain text; the Compare legend's three keys were the same empty box (7) |
| Overlap at desktop widths | The status line under the graph against the graph controls, seven widths from 390 to 1366 px | At 1366 px the status line ran under the "Re-layout" button (8) |
| Screen-reader stand-in | Playwright's accessibility tree of the overview, List and detail panel | Landmarks named (banner, "View" navigation, "Filters and statistics", main, the entity's complementary region, contentinfo); headings in order; the graph is an `application` with instructions that point to the List; no unnamed control |

### Defects found, and fixed

1. **Compare: focus under the sticky header or first column.** `scroll-padding` on the List and on the table
   wrappers keeps a focused control clear of both.
2. **The closed filter drawer stayed in the Tab order** at phone width and at 200 % zoom (it was moved off screen,
   not hidden). It is now `visibility: hidden` when closed, after the slide-out; the Tab order at those sizes fell
   from about 290 stops to about 20.
3. **Focus after opening and closing an entity.** A search pick, a List row and a Compare cell now move focus to
   the detail panel's heading; following a relationship inside the panel does the same; closing the panel by
   keyboard (Escape, or the close button pressed from the keyboard) returns focus to the search field or the
   List or Compare button. A tap on the canvas does not move focus, so a phone's keyboard does not pop up.
4. **`aria-sort`** on the List's column headers.
5. **The filter drawer** takes focus when opened, and Escape closes it and returns focus to the Filters button.
6. **Reduced motion:** the graph re-centre is instant when the system asks for it.
7. **Forced colours:** entity buttons use `LinkText` and an underline; the Compare legend keys and cells use a
   solid, a dashed and a dotted border for implemented, applies and nothing recorded.
8. **The status line** stops 8 rem short of the right edge, clear of the graph controls.

The browser suite (`tools/test_ui.mjs`, "emulated manual checks") holds 3 to 5, 7 and 8 in CI; 1, 2 and 6
were checked by the scripts of this pass. Both shards passed with axe required (117/117 and 91/91).

### What is still not done

A real screen reader (NVDA, JAWS, VoiceOver, TalkBack), Firefox and Safari, Windows High Contrast itself, and
people using the site by keyboard who do not know it. Roadmap #452 (sessions with real visitors and devices) was
closed by the maintainer on 2026-12-09: several people have used the site on different platforms and said it
works, and they report problems as they find them. None of these checks was recorded as such.
