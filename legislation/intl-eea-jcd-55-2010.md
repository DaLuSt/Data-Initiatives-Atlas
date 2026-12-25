---
id: INTL-EEA-JCD-55-2010
type: decision
name: Decision of the EEA Joint Committee No 55/2010
alternative_names:
  - "2010/423"
description: >
  Decision of the EEA Joint Committee of 30 April 2010 amending Annex XX
  (Environment) to the Agreement on the European Economic Area. It is
  the instrument that incorporates Directive 2007/2/EC — the INSPIRE
  Directive, establishing an Infrastructure for Spatial Information in
  the European Community — into the EEA Agreement, making it applicable
  in Iceland, Liechtenstein and Norway. Entered into force 1 July 2011.

level: international
country: null
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: 2011-07-01
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-GEOSPATIAL
organisations: []
related_entities:
  - INTL-EEA-AGREEMENT
  - EU-INSPIRE
  - "NO"
  - NO-GEODATALOVEN
relationships:
  - type: amends
    target: INTL-EEA-AGREEMENT
    source: fact
    evidence: "CLOSES A PREVIOUSLY-FLAGGED GAP (discovery/unresolved.md row #108). Confirmed via europalov.no's own tracking page for the INSPIRE directive, read directly (2026-09-13): EEA decision 'Nr. 55/2010', dated 30 April 2010, entering into force 1 July 2011, amending EEA Agreement Annex XX (Environment). Independently corroborated by lovdata.no's own text of Norway's implementing act (LOV-2010-09-03-56), read directly, which cites 'EØS-avtalen vedlegg XX nr. 1j' as the incorporation point."
    confidence: medium
    valid_from: 2011-07-01
    valid_until: null
  - type: references
    target: EU-INSPIRE
    source: fact
    evidence: "Confirmed via europalov.no's own tracking page, read directly (2026-09-13): the Decision incorporates 'direktiv 2007/2/EF' (Directive 2007/2/EC, the INSPIRE Directive) into EEA Agreement Annex XX at point 1j. Norway's own implementing act (lovdata.no, LOV-2010-09-03-56) independently names the same directive by number."
    confidence: medium
    valid_from: 2011-07-01
    valid_until: null
  - type: applies-in
    target: "NO"
    source: fact
    evidence: "Confirmed via europalov.no's own tracking page, read directly (2026-09-13), naming Norway's implementing act (LOV 2010-09-03 nr 56, the geodataloven, enacted 3 September 2010) and implementing regulations (FOR 2010-09-03 nr 1247; FOR 2012-08-08 nr 797, the geodataforskriften). Independently confirmed by lovdata.no's own text of the geodataloven, which cites the EEA Agreement incorporation point directly."
    confidence: medium
    valid_from: 2011-07-01
    valid_until: null

sources:
  - title: "Inspiredirektivet om europeisk infrastruktur for geodata"
    url: "https://europalov.no/rettsakt/inspiredirektivet-om-europeisk-infrastruktur-for-geodata/id-292"
    publisher: "Europalov.no"
    accessed: "2026-12-25"
  - title: "Lov om infrastruktur for geografisk informasjon (geodataloven) — LOV-2010-09-03-56"
    url: "https://lovdata.no/dokument/NL/lov/2010-09-03-56"
    publisher: "Lovdata"
    accessed: "2026-12-25"
---

# Decision of the EEA Joint Committee No 55/2010

> **Re-checked 2026-12-25** (roadmap #1096, `tools/reverify_quotes.py`): all 2 cited sources opened again; every passage this entity quotes in single quotes was found there. Earlier paraphrases that stood in quote marks were replaced by the page's own words.

> **Created 2026-09-13**, closing `discovery/unresolved.md` row #108:
> whether INSPIRE was incorporated into the EEA Agreement, and by which
> Norwegian act, was previously unresearched — "cannot be answered by
> assuming the member-state answer." `europalov.no` (a Norwegian
> EU/EEA-law tracking site) and `lovdata.no`'s own text of the
> implementing act were both read directly.

## Description

Confirmed via `europalov.no`'s own tracking page for the INSPIRE
directive, read directly: **EEA Joint Committee Decision No 55/2010**,
dated **30 April 2010**, amending **Annex XX (Environment)** to the EEA
Agreement, entering into force **1 July 2011**. It incorporates
**Directive 2007/2/EC** — [[EU-INSPIRE]] — into the Agreement, extending
it to Iceland, Liechtenstein and Norway.

## Norway's implementing act, confirmed on its own text

Confirmed by reading `lovdata.no`'s own text of **LOV-2010-09-03-56**
directly: **"Lov om infrastruktur for geografisk informasjon
(geodataloven)"**, enacted **3 September 2010**, cites **"EØS-avtalen
vedlegg XX nr. 1j"** (EEA Agreement Annex XX point 1j) and incorporates
**"direktiv 2007/2/EF"** by its own Official Journal number — matching
`europalov.no`'s independent record of this Decision exactly. Now
modelled as [[NO-GEODATALOVEN]].

## Relationships

- `amends` [[INTL-EEA-AGREEMENT]] — the target continues to exist under
  its own name and date.
- `references` [[EU-INSPIRE]], the directive incorporated.
- `applies-in` [[NO]] — the EEA EFTA state whose implementing act was
  confirmed. Iceland and Liechtenstein are not independently confirmed
  this pass and are not asserted.

## Not modelled

- Iceland's and Liechtenstein's own implementing measures, if any — not
  researched this pass.
- The Decision's own full text — not independently read; `europalov.no`'s
  tracking-page summary and Norway's own implementing act supply the
  facts recorded here.

## Sources

Listed in frontmatter, both read directly 2026-09-13. `europalov.no` is
a secondary tracking source (not EFTA's or EUR-Lex's own text, both
previously found difficult to retrieve in this environment), corroborated
independently by Norway's own primary legal text.
