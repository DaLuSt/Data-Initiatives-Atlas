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
