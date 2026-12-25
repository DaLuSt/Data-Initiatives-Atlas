---
id: DE-AEROSPACE-X
type: data-space
name: Aerospace-X
alternative_names:
  - Aerospace-X data space
description: >
  German lighthouse project under Manufacturing-X, building a federated
  data-space platform for aerospace supply chains, covering use cases such
  as demand/capacity management, cross-company carbon-footprint
  calculation and digital product passports. Led industrially by Airbus
  Operations GmbH, with Fraunhofer ISST coordinating the participating
  Fraunhofer institutes, funded by the German Federal Ministry for
  Economic Affairs and Energy (BMWE) with NextGenEU support, the project
  ran from 1 April 2024 to June 2026.

level: national
country: DE
region: EU

status: completed
confidence: medium
coverage: medium
verification: primary-source

start_date: 2024-04-01
end_date: 2026-06-30
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-MANUFACTURING
organisations: []
related_entities:
  - DE-MANUFACTURING-X
  - DE-CATENA-X
  - DE-FACTORY-X
  - DE-PLATTFORM-INDUSTRIE-4-0
relationships:
  - type: part-of
    target: DE-MANUFACTURING-X
    source: fact
    evidence: "Confirmed by reading Fraunhofer ISST's own Aerospace-X page directly (2026-09-20), which states Aerospace-X operates 'as part of the Manufacturing-X initiative, which focuses on the digitalization of supply chains,' transferring lessons from Gaia-X, Catena-X and the Industrie 4.0 Platform to the aviation sector. Fraunhofer IPT's own page, also read directly, independently confirms the project is 'funded by the Federal Ministry of Economics and Energy (BMWE) as part of the Manufacturing-X funding program', funding code 13MX004A."
    confidence: high
    valid_from: "2024-04-01"
    valid_until: null
  - type: based-on
    target: DE-CATENA-X
    source: fact
    evidence: "Confirmed by reading Fraunhofer ISST's own page directly (2026-09-20): Fraunhofer ISST 'is transferring the results and experience from related projects such as Gaia-X, Catena-X, Plattform Industrie 4.0 and IDTA to the aviation industry'. Recorded as `based-on` [[DE-CATENA-X]] on the same basis [[DE-FACTORY-X]] already carries, since Catena-X is the family's own originating data space in the Atlas."
    confidence: medium
    valid_from: "2024-04-01"
    valid_until: null
  - type: related-to
    target: DE-PLATTFORM-INDUSTRIE-4-0
    source: fact
    evidence: "CLOSES the Plattform Industrie 4.0 gap this entity's own 'Not modelled' section flagged (the platform did not yet exist as an Atlas entity when this file was created 2026-09-20; [[DE-PLATTFORM-INDUSTRIE-4-0]] was created the same day, order unclear from timestamps alone). No new source read: the `part-of` edge's own evidence above already quotes Fraunhofer ISST's page saying the institute 'is transferring the results and experience from related projects such as Gaia-X, Catena-X, Plattform Industrie 4.0 and IDTA to the aviation industry' -- the same evidence already on file, now given its own edge to the Industrie 4.0 Platform entity specifically, rather than folded into the DE-MANUFACTURING-X edge's evidence alone. `related-to` matches the type [[DE-PLATTFORM-INDUSTRIE-4-0]]'s own file uses for its edge to [[DE-MANUFACTURING-X]]: a concept/lessons basis, not a stated organisational relationship."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Aerospace-X: Ecosystem for an efficient and sustainable Aerospace Supply Chain"
    url: "https://www.isst.fraunhofer.de/en/departments/industrial-manufacturing/projects/aerospace-x.html"
    publisher: "Fraunhofer ISST"
    accessed: "2026-12-25"
  - title: "Aerospace-X"
    url: "https://www.ipt.fraunhofer.de/en/projects/aerospace-x.html"
    publisher: "Fraunhofer IPT"
    accessed: "2026-12-25"
---

# Aerospace-X

> **Re-checked 2026-12-25** (roadmap #1096, `tools/reverify_quotes.py`): all 2 cited sources opened again; every passage this entity quotes in single quotes was found there. Earlier paraphrases that stood in quote marks were replaced by the page's own words.

> **Created 2026-09-20**, further narrowing `discovery/unresolved.md` row
> #131 ("Factory-X, Aerospace-X, energy data-X, Plattform Industrie 4.0
> not modelled"), whose Factory-X half closed in PR #276. Sourced from
> Fraunhofer ISST's own page and Fraunhofer IPT's own page, both read
> directly. Construct-X, HealthTrack-X and Plattform Industrie 4.0 remain
> unmodelled — see "Not modelled" below.
>
> **Domain added 2026-09-25**: [[DOMAIN-MANUFACTURING]], created because
> "Vervaardiging" is one of the Dutch Cyberbeveiligingswet's own named
> sectors — tagged here rather than [[DOMAIN-SPACE]], since this covers
> aerospace manufacturing supply chains, not space operations.

## Description

Aerospace-X is a **lighthouse project under [[DE-MANUFACTURING-X]]**,
building a federated data-space platform for **aerospace supply chains**.
Confirmed by reading Fraunhofer ISST's own page directly: its stated aim
is standardising and improving those supply chains, with named use cases
including demand/capacity management, cross-company **product
carbon-footprint** calculation, and **digital product passports** for
components and aircraft.

**Industrially led by Airbus Operations GmbH**, per Fraunhofer IPT's own
page, with **Fraunhofer ISST coordinating** the participating Fraunhofer
institutes (IFAM, IPT, ISST and IPK, per IPK's own page, not independently
re-fetched here). Partner counts differ slightly between the two sources
read directly: ISST's own page gives **33 organisations** including
Airbus, Rolls-Royce, MTU Aero Engines, SAP and Capgemini; IPT's own page
gives **14 top-class partners plus 16 associated partners** (30 total).
Both figures are recorded rather than reconciled, since neither source
read contradicts the other outright — they may be counting different
tiers of participation.

Funded by the German Federal Ministry for Economic Affairs and Energy
(BMWE), grant reference 13MX004F (ISST) / 13MX004A (IPT), with
**NextGenEU** support per ISST's own page.

## Timeline

Ran from **1 April 2024** to **June 2026** — confirmed independently on
both sources read directly.

## Not modelled

- **Construct-X**, **HealthTrack-X** — the remaining named lighthouse
  projects/siblings on [[DE-MANUFACTURING-X]]'s own entity, not
  independently researched this pass.
- Aerospace-X's **individual named partners** (Airbus, Rolls-Royce, MTU
  Aero Engines, SAP, Capgemini and others).

**Plattform Industrie 4.0, linked 2026-09-26**: now [[DE-PLATTFORM-INDUSTRIE-4-0]]
— the edge below reuses the "Industry 4.0 Platform" mention already quoted
in this entity's own `part-of` evidence, not a new source.

## Relationships

- `part-of` [[DE-MANUFACTURING-X]] — `confidence: high`.
- `based-on` [[DE-CATENA-X]] — `confidence: medium`.
- `related-to` [[DE-PLATTFORM-INDUSTRIE-4-0]] — `confidence: medium`.

## Sources

Listed in frontmatter, both read directly.
