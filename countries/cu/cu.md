---
id: CU
type: country
name: "Cuba"
alternative_names:
  - "Republic of Cuba"
description: >
  Country anchor entity for Cuba. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. It carries no national entities yet.

level: national
country: CU
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
relationships:
  - type: participates-in
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Cuba' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Cuba' with 'Date of Admission: 24-10-1945'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Cuba', M49 code 192, ISO-alpha2 code CU, ISO-alpha3 code CUB."
  - title: "Cuba — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Cuba"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Republic of Cuba' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Cuba

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `CU` and the date of UN admission (1945-10-24) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Republic of Cuba" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Cuba (ISO 3166-1 alpha-2: **`CU`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Cuba have somewhere to attach. No national legislation, body or initiative has been sourced
yet; the country-group roadmap issues record what was tried.
