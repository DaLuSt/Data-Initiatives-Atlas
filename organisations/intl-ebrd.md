---
id: INTL-EBRD
type: organisation
name: "European Bank for Reconstruction and Development (EBRD)"
alternative_names:
  - "EBRD"
description: >
  A multilateral development bank investing in the "EBRD regions". In the Atlas for its data programme: its Office of
  the Chief Economist runs regular large-scale surveys of households, enterprises and banks (the Life in Transition
  Survey, the Banking Environment and Performance Survey, the Business Environment and Enterprise Performance Survey
  and the Management, Organisation and Innovation Survey), publishes transition indicators and the Transition Report,
  and is "committed to making survey data publicly available".

level: international
country: null
region: null

status: active
organisation_role: executive
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-05"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-FINANCE
organisations: []
related_entities:
  - INTL-EBRD-LITS
  - INTL-WBG
relationships: []

sources:
  - title: "Office of the Chief Economist — EBRD"
    url: "https://www.ebrd.com/home/what-we-do/office-of-the-chief-economist.html"
    publisher: "European Bank for Reconstruction and Development"
    accessed: "2026-12-05"
    note: "Read directly: the overview, the Surveys section (LiTS, BEPS, BEEPS, MOI) and the Regional Economic Prospects section."
---

# European Bank for Reconstruction and Development (EBRD)

> **Created 2026-12-05** (discovery/unresolved.md row #168, roadmap #511) under the scope rule in
> `metadata/ontology.md` §6: a multilateral body is in scope when it runs a published data programme. Known from the
> Office of the Chief Economist's page only; the Bank's founding agreement, date, shareholders and the list of
> countries it invests in were **not read**, so none is recorded and no country has a `member-of` edge.

## Its data programme (the Office of the Chief Economist's page, read 2026-12-05)

- **Surveys:** "OCE runs regular large-scale surveys of households, enterprises and banks", most "funded in part by
  external donors and implemented in partnership with other institutions", and "The EBRD is committed to making survey
  data publicly available, subject to confidentiality concerns and agreement with our partners".
  - the **Life in Transition Survey** ([[INTL-EBRD-LITS]]), with the World Bank: waves in 2006, 2010, 2016 and 2022;
  - the **Banking Environment and Performance Survey** (2006, 2012, 2020-21);
  - the **Business Environment and Enterprise Performance Survey**, with the World Bank (1999, 2002, 2005, 2009,
    2012-14);
  - the **Management, Organisation and Innovation Survey** (1,800 manufacturing firms in ten transition countries,
    Germany and India).
- **Publications:** the annual Transition Report, the Regional Economic Prospects (two or three times a year) and
  transition indicators.

Only the Life in Transition Survey is modelled; the other surveys are listed here.

## Relationships

[[INTL-EBRD-LITS]] is `owned-by` this bank. The surveys run with the World Bank ([[INTL-WBG]]) are recorded on the
survey, not as an edge between the banks.
