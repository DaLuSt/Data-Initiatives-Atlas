---
id: EU-EIB
type: organisation
name: "European Investment Bank (EIB)"
alternative_names:
  - "EIB"
description: >
  "The lending arm of the European Union", one of the largest multilateral financial institutions in the world, backed by
  27 shareholders (the EU Member States). In the Atlas for its data programme, EIB open data, which gives open access to
  data from the projects it finances, the equity funds it supports and its investment and climate surveys.

level: regional
country: null
region: EU

status: active
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-FINANCE
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU
  - EU-EIB-OPEN-DATA
relationships:
  - type: part-of
    target: EU
    source: fact
    evidence: "The EIB's 'About' page (eib.org, read directly 2026-12-04): 'The European Investment Bank is the lending arm of the European Union.' Its Key figures page speaks of 'the unified vision of its 27 shareholders'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "About the EIB"
    url: "https://www.eib.org/en/about/index"
    publisher: "European Investment Bank"
    accessed: "2026-12-04"
  - title: "Key figures — EIB"
    url: "https://www.eib.org/en/about/key-figures/index"
    publisher: "European Investment Bank"
    accessed: "2026-12-04"
---

# European Investment Bank (EIB)

> **Created 2026-12-04** (roadmap #511; under `metadata/ontology.md`'s default of 2026-11-01, a development bank is added once a data programme of its own is read). The EIB is an EU body, so it is `EU-` scoped and `part-of` [[EU]] rather than `INTL-`. Read directly on `eib.org`: the About, Key figures and EIB open data pages. `start_date` is empty: no founding date was read. Its shareholders are the EU Member States by the page's count of 27, but they are not named on the pages read, so no edges are drawn to them.

## Relationships

`part-of` [[EU]]; maintains [[EU-EIB-OPEN-DATA]].

## Sources

Listed in frontmatter, read directly.
