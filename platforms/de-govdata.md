---
id: DE-GOVDATA
type: platform
name: GovData
alternative_names:
  - "GovData — Das Datenportal für Deutschland"
description: >
  Germany's central open data portal, bringing together freely available
  data from public administrations at federal, Land and municipal level
  (plus utilities, universities and research institutions) and making it
  findable through a single search — over 157,000 datasets, roughly 10,600
  high-value datasets and 35 applications as of this pass. Its operational
  basis is an administrative agreement (Verwaltungsvereinbarung) acceded to
  by the federation and all sixteen Länder, completed when Saarland joined.
  Product management sits at the FITKO in Frankfurt am Main, which took
  GovData into its product management as an IT-Planungsrat product on
  1 January 2023; SEITENBAU GmbH provides technical implementation and
  hosting.

level: national
country: DE
region: null

status: active
confidence: high
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - DE-FITKO
related_entities:
  - DE-DCAT-AP-DE
  - DE-DNG
  - NL-DATA-OVERHEID
  - DE-VV-GOVDATA
relationships:
  - type: maintained-by
    target: DE-FITKO
    source: fact
    evidence: "Confirmed by reading fitko.de's own product-management page and press release directly (2026-08-28): 'Die FITKO (Föderale IT-Kooperation) hat GovData zum 1. Januar 2023 als Produkt des IT-Planungsrats in ihr Produktmanagement aufgenommen.' (FITKO took GovData into its product management on 1 January 2023 as a product of the IT Planning Council.) govdata.de's own help page, also read directly, independently confirms that the product management sits at FITKO and names SEITENBAU GmbH as the technical operator/host — a fact not previously recorded on this entity."
    confidence: high
    valid_from: 2023-01-01
    valid_until: null
  - type: governed-by
    target: DE-VV-GOVDATA
    source: fact
    evidence: "CLOSES A PREVIOUSLY-FLAGGED GAP (`discovery/unresolved.md` ontology item #6, this entity's own 'not modelled' note). The Verwaltungsvereinbarung underpinning GovData, previously only described in prose as an unmodelled instrument, is now its own entity — see [[DE-VV-GOVDATA]] for the ontology decision (`type: law`, 2026-09-20) and full sourcing (the agreement's own text and Brandenburg's own Bekanntmachung, both read directly)."
    confidence: high
    valid_from: 2014-12-04
    valid_until: null

sources:
  - title: "GovData — Das Datenportal für Deutschland"
    url: "https://www.govdata.de/"
    publisher: "GovData"
    accessed: "2026-12-25"
  - title: "GovData | FITKO"
    url: "https://www.fitko.de/produktmanagement/govdata"
    publisher: "Föderale IT-Kooperation (FITKO)"
    accessed: "2026-12-25"
  - title: "GovData: Alle Länder und der Bund unterstützen das Open Data-Portal"
    url: "https://www.fitko.de/presse/pressedetail/govdata-alle-laender-und-der-bund-unterstuetzen-das-open-data-portal"
    publisher: "Föderale IT-Kooperation (FITKO)"
    accessed: "2026-12-25"
  - title: "Produkt 'GovData': Alle Länder und der Bund unterstützen das Open Data-Portal"
    url: "https://www.it-planungsrat.de/aktuelles/details/produkt-govdata-alle-laender-und-der-bund-unterstuetzen-das-open-data-portal"
    publisher: "IT-Planungsrat"
    accessed: "2026-12-25"
  - title: "Das Portal — GovData"
    url: "https://www.govdata.de/informationen/hilfe"
    publisher: "GovData"
    accessed: "2026-12-25"
---

# GovData

> **Re-checked 2026-12-25** (roadmap #1096, `tools/reverify_quotes.py`): all 5 cited sources opened again; every passage this entity quotes in single quotes was found there. Earlier paraphrases that stood in quote marks were replaced by the page's own words.

> **Re-verified 2026-08-28.** All five cited pages read directly.
> `verification: primary-source`; `confidence` raised to `high`.
>
> **Closed 2026-09-20**: the Verwaltungsvereinbarung this entity rests on
> is now its own entity, [[DE-VV-GOVDATA]] — see "Relationships" below.

## Description

GovData is Germany's central data portal. It brings together freely
available data from public administrations at **federal, Land and
municipal level** — and, per govdata.de's own help page (read directly),
also from utilities, universities and research institutions — making it
findable through a single search. Confirmed directly this pass on
govdata.de's own homepage: it currently hosts **over 157,000 datasets**,
roughly **10,600 high-value datasets**, and **35 applications**; FITKO's
own product page gives a slightly earlier snapshot of "over 150,000
datasets" including "19,000 building plans."

Its operational basis is a **Verwaltungsvereinbarung**, an administrative
agreement — now its own entity, [[DE-VV-GOVDATA]] (closed 2026-09-20).
All sixteen Länder and the federation have acceded to it; confirmed
directly this pass on the FITKO press release, **Saarland's accession
completed the set**, with IT-Planungsrat chair Patrick Burghardt quoted
directly: "wir ziehen Bund und Länder an einem Strang."

Product management sits at [[DE-FITKO]] in Frankfurt am Main, which took
GovData into its product management as a **product of the
[[DE-IT-PLANUNGSRAT]] on 1 January 2023** — confirmed directly this pass.
govdata.de's own help page, also read directly, names **SEITENBAU GmbH**
as the company providing technical implementation and hosting — a fact not
previously recorded here.

GovData established [[DE-DCAT-AP-DE]] as the recognised data exchange
standard for open government data, confirmed directly this pass on FITKO's
own product page, which also describes planned expansion toward
**protected public-sector data** (e.g. registry information) accessible
through **NOOTS** — a system not previously recorded on this entity and not
otherwise modelled here.

## The federal model made visible

Most German entities in this batch lose information at the Bund-Länder
boundary. GovData is the one where the federal structure is **the point**
rather than an obstacle: a portal that only works because sixteen Länder
and the federation separately signed an agreement to feed it, run as a
shared product by a jointly-owned institution.

The Dutch counterpart [[NL-DATA-OVERHEID]] needs no such construction.
**No relationship between them is asserted**, and the contrast is the
useful part: the same function requires an interstate treaty-like
instrument in one country and an ordinary government service in the other.

## Relationships

- Maintained by [[DE-FITKO]] — confirmed directly this pass, `confidence:
  high`.
- `governed-by` [[DE-VV-GOVDATA]] — added 2026-09-20, closing this
  entity's own previously-flagged "not modelled" note, `confidence: high`.

Inbound: [[DE-DCAT-AP-DE]] `applies-to` this portal.

**No relationship to [[DE-DNG]] is asserted**, though the connection is
tempting: the DNG is the federal open-data act and GovData is the federal
open-data portal. No source read this pass links them either, and the
portal predates the 2021 act. `related_entities` records the association
for navigation only.

## Sources

Listed in frontmatter, all five read directly this pass.
