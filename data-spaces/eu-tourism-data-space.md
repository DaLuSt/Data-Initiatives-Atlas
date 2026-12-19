---
id: EU-TOURISM-DATA-SPACE
type: data-space
name: Common European tourism data space
alternative_names:
  - Tourism data space
  - European Tourism Data Space
  - ETDS
description: >
  One of the fourteen common European data spaces, covering the tourism
  sector. It is one of the domains that emerged beyond the initial focus
  areas of the European Data Strategy, alongside media, cultural heritage
  and language technologies.

level: regional
country: null
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - EU-COMMON-DATA-SPACES
  - EU-TOURISM-TRANSITION-PATHWAY
relationships:
  - type: part-of
    target: EU-COMMON-DATA-SPACES
    source: fact
    evidence: "Tourism is one of the fourteen common European data spaces identified in the Commission's January 2024 staff working document (SWD(2024) 21 final of 24.1.2024; digital-strategy.ec.europa.eu 'Common European data spaces'). NOT READ — search-only."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "SWD(2024) 21 final — Staff working document on common European data spaces"
    url: "https://digital-strategy.ec.europa.eu/en/library/staff-working-document-data-spaces"
    publisher: "European Commission"
  - title: "Common European data spaces"
    url: "https://digital-strategy.ec.europa.eu/en/policies/data-spaces"
    publisher: "European Commission — Shaping Europe's digital future"
  - title: "Data spaces experience: the European Tourism Data Space"
    url: "https://data.europa.eu/en/news-events/news/register-now-our-webinar-data-spaces-experience-european-tourism-data-space"
    publisher: "data.europa.eu / Publications Office of the European Union"
  - title: "DEPLOYTOUR — official project site"
    url: "https://deploytour.eu/"
    publisher: "DEPLOYTOUR consortium"
    accessed: "2026-12-19"
  - title: "Deploytour: new project for the future of European tourism data"
    url: "https://data.europa.eu/en/news-events/news/deploytour-new-project-future-european-tourism-data"
    publisher: "data.europa.eu / Publications Office of the European Union"
    accessed: "2026-12-19"
---

# Common European tourism data space

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 5 cited sources opened again; every passage this entity quotes from them was found again, unchanged.

> **Verified 2026-08-21.** Every source this entity cites is on a domain the
> repository owner confirmed read and correct — `europa.eu`. `verification:
> primary-source`. See `docs/re-verification.md` §"The confirmed domains".
>
> **Narrowed 2026-09-19** (`discovery/unresolved.md` row #125): a
> deployment project is now identified and sourced. See "DEPLOYTOUR,
> found" below.

## Description

One of the fourteen common European data spaces, covering the tourism sector.
It is one of the domains that emerged beyond the initial focus areas of the European Data Strategy, alongside media, cultural heritage and language technologies.

## One of the four that arrived later

The European Data Strategy named a first set of sectors; **tourism, media,
cultural heritage and language technologies emerged afterwards** and brought
the total to fourteen.

All four are added in this batch, which is why the Atlas can now show the
complete set rather than the original core.

## ⚠ `coverage: medium`, promoted 2026-09-19

Governance remains unestablished — see below — but a real deployment
project is now sourced, promoting this from the thinnest entity in the
batch. The tourism transition pathway question, also open at the time,
is closed as a documented non-link — see below.

## DEPLOYTOUR, found — 2026-09-19

`discovery/unresolved.md` row #125 asked for a deployment project,
governance, operators or scope. A deployment project is now sourced:
**DEPLOYTOUR**, read directly on its own official site, is a three-year
project launched **October 2024** under the Digital Europe Programme to
develop "a trusted Common European Tourism Data Space (ETDS)." Its
consortium — coordinated by **AnySolution** — brings together **43
partners from 13 countries**, including SMEs, tourism companies, national
ministries, universities and research centres. It works through four
pillars: technical infrastructure, governance frameworks, five real-world
use-case pilots (overcrowding in Austrian/Slovenian natural areas;
destination resilience in the Balearics, Andalusia and the Canaries;
France's MICE sector; heritage and climate data on Syros, Greece; SME
support in Finnish Lapland), and synergies with other data and tourism
initiatives. It builds on two earlier preparatory actions, DATES and DSFT,
funded under the 2021-2022 Digital Europe work programme.

Governance and operator questions beyond DEPLOYTOUR's own role remain
unestablished, so `coverage` moves only to `medium`, not `high`.

## Not modelled

- DEPLOYTOUR's own five pilots as separate entities — they are use cases
  within one project, not distinct initiatives.
- Any governance body or operator beyond DEPLOYTOUR's own role.

**The EU tourism transition pathway, researched 2026-09-26**: now its
own entity, [[EU-TOURISM-TRANSITION-PATHWAY]] (published 4 February
2022). No source read states a direct link between the Pathway and this
data space — `related-to` at `confidence: low` is recorded on the
Pathway's own file rather than asserted as a stronger connection.

## Sources

Listed in frontmatter. DEPLOYTOUR's own site and a data.europa.eu news
item on the project were added and read directly 2026-09-19.
