---
id: DE-FACTORY-X
type: data-space
name: Factory-X
alternative_names:
  - Factory-X data space
description: >
  German lighthouse project under Manufacturing-X, building a sovereign
  data ecosystem for factory equipment suppliers and their customers in
  the mechanical and industrial engineering sector, built on the
  foundations of Catena-X and the principles of Plattform Industrie 4.0.
  Co-led by SAP and Siemens with 47 partners and ten associated partners,
  funded by the German Federal Ministry for Economic Affairs and Climate
  Protection (BMWK), the consortium project ran from January 2024 and
  concluded on 30 June 2026.

level: national
country: DE
region: EU

status: completed
confidence: medium
coverage: medium
verification: primary-source

start_date: null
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
  - DE-PLATTFORM-INDUSTRIE-4-0
relationships:
  - type: part-of
    target: DE-MANUFACTURING-X
    source: fact
    evidence: "PARTIALLY CLOSES discovery/unresolved.md row #131. Confirmed by reading Fraunhofer IOSB's own Factory-X page and factory-x.org's own page directly (2026-09-19): Fraunhofer ISST's own Manufacturing-X page (already cited on [[DE-MANUFACTURING-X]]) names Factory-X among Manufacturing-X's supported lighthouse projects; factory-x.org's own page speaks of 'our role as a lighthouse project within this initiative' (Manufacturing-X), adding that 'collaboration among the Manufacturing-X projects and within the MX community continues' after Factory-X's own conclusion."
    confidence: high
    valid_from: null
    valid_until: null
  - type: based-on
    target: DE-CATENA-X
    source: fact
    evidence: "Confirmed by reading factory-x.org's own page directly (2026-09-19), which describes Factory-X as 'an open and collaborative digital ecosystem for factory outfitters and operators, built on the foundations of Catena-X and the principles of Plattform Industrie 4.0.' Fraunhofer IOSB's own page, also read directly, independently corroborates: 'The German Federal Ministry for Economic Affairs and Climate Protection (BMWK) has launched Catena-X, a corresponding data room for the automotive industry. This was followed by the more comprehensive Manufacturing-X initiative,' with Factory-X as its mechanical-engineering-specific lighthouse."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: DE-PLATTFORM-INDUSTRIE-4-0
    source: fact
    evidence: "CLOSES the Plattform Industrie 4.0 gap this entity's own 'Not modelled' section flagged (the platform did not yet exist as an Atlas entity when this file was created 2026-09-19; it was added 2026-09-20 as [[DE-PLATTFORM-INDUSTRIE-4-0]]). No new source read: factory-x.org's own page, already cited above, states Factory-X is 'built on ... the principles of Plattform Industrie 4.0' -- the same evidence already on file, now given its edge. `related-to` matches the type [[DE-PLATTFORM-INDUSTRIE-4-0]]'s own file uses for its edge to [[DE-MANUFACTURING-X]]: a concept/principles basis, not a stated organisational relationship."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Factory-X — a sovereign data room for mechanical and industrial engineering"
    url: "https://www.iosb.fraunhofer.de/en/projects-and-products/factory-x.html"
    publisher: "Fraunhofer IOSB"
    accessed: "2026-12-25"
  - title: "Factory-X"
    url: "https://factory-x.org/"
    publisher: "Factory-X"
    accessed: "2026-12-25"
---

# Factory-X

> **Re-checked 2026-12-25** (roadmap #1096, `tools/reverify_quotes.py`): all 2 cited sources opened again; every passage this entity quotes in single quotes was found there. Earlier paraphrases that stood in quote marks were replaced by the page's own words.

> **Created 2026-09-19**, partially closing `discovery/unresolved.md` row
> #131 ("Factory-X, Aerospace-X, energy data-X, Plattform Industrie 4.0
> not modelled"). Sourced from Fraunhofer IOSB's own page and factory-x.org's
> own page, both read directly. Aerospace-X, Construct-X, HealthTrack-X
> and Plattform Industrie 4.0 remain unmodelled — see "Not modelled" below.
>
> **Domain added 2026-09-25**: [[DOMAIN-MANUFACTURING]], created because
> "Vervaardiging" is one of the Dutch Cyberbeveiligingswet's own named
> sectors.

## Description

Factory-X is a **lighthouse project under [[DE-MANUFACTURING-X]]**,
building a sovereign, open and collaborative data ecosystem for **factory
equipment suppliers and their customers** in the mechanical and industrial
engineering sector. Confirmed by reading factory-x.org's own page
directly: it is "built on the foundations of [[DE-CATENA-X]] and the
principles of Plattform Industrie 4.0."

**Co-led by SAP and Siemens**, per Fraunhofer IOSB's own page, read
directly, with **47 partners and ten associated partners** drawn from
industry, SMEs, associations and research institutions — including BASF,
Trumpf, DMG Mori, Festo, Hilscher, Lenze, Phoenix Contact, Schunk, SICK and
Wittenstein, plus Fraunhofer IOSB and other Fraunhofer institutes as
shareholders. It was **funded by the German Federal Ministry for Economic
Affairs and Climate Protection (BMWK)**, grant number 13MX001F.

## A concluded consortium project, still part of the MX family

The project **ran from January 2024 to 30 June 2026** — confirmed
independently by both sources read this pass, with factory-x.org's own
page stating the consortium project "concluded on June 30, 2026" while
noting that "collaboration among the Manufacturing-X projects and within
the MX community continues." `status: completed` reflects the consortium
project's own end date; it does not mean the underlying data ecosystem or
its technical outputs cease to exist.

Coordination of the cross-project **MX Guidance Board**, which
Factory-X initiated, has since passed to **VDI TZ**.

## Not modelled

- **Aerospace-X**, **Construct-X** and **HealthTrack-X** — the other
  lighthouse/sibling projects named on [[DE-MANUFACTURING-X]]'s own entity,
  not independently researched this pass.
- The **Factory-X kernel**, the decentralised technical architecture
  Fraunhofer ISST co-developed, and the specific open standards it uses
  (AAS, OPC-UA, EDC) — named in search results but not confirmed by a
  direct read this pass.
- Factory-X's **47 named partners and ten associated partners**
  individually.

**Plattform Industrie 4.0, linked 2026-09-26**: the concept base
Manufacturing-X and Factory-X both build on is now [[DE-PLATTFORM-INDUSTRIE-4-0]]
(created 2026-09-20, after this entity) — the edge below uses evidence
already on file, not a new source.

## Relationships

- `part-of` [[DE-MANUFACTURING-X]] — `confidence: high`.
- `based-on` [[DE-CATENA-X]] — `confidence: high`.
- `related-to` [[DE-PLATTFORM-INDUSTRIE-4-0]] — `confidence: medium`.

## Year only (2026-11-17)

The sources read give the year 2024, not a day. `start_date` was `2024-01-01`, a placeholder for "in 2024" that `metadata/metadata-schema.md` rules out, and is now empty; so are the 2 `valid_from` dates that repeated it. The year stays in the description and the text above.

## Sources

Listed in frontmatter, both read directly.
