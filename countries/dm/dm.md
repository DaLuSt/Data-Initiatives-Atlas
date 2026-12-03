---
id: DM
type: country
name: "Dominica"
alternative_names:
  - "Commonwealth of Dominica"
description: >
  Country anchor entity for Dominica. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: DM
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
  - DM-NTRC
  - DM-TELECOMMUNICATIONS-ACT-2000
relationships:
  - type: participates-in
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Dominica' with 'Date of Admission: 18-12-1978'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1978-12-18
    valid_until: null
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Dominica is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OECS
    source: fact
    evidence: "The OECS About page (read directly 2026-12-03): the OECS 'is now a twelve-member grouping comprising of the full Member States of Antigua and Barbuda, Commonwealth of Dominica, Grenada, Montserrat, Saint Kitts and Nevis, Saint Lucia and Saint Vincent and the Grenadines'. Dominica is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Dominica' with 'Date of Admission: 18-12-1978'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Dominica', M49 code 212, ISO-alpha2 code DM, ISO-alpha3 code DMA."
  - title: "Dominica — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Dominica"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Commonwealth of Dominica' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Dominica

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `DM` and the date of UN admission (1978-12-18) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Commonwealth of Dominica" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Dominica (ISO 3166-1 alpha-2: **`DM`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Dominica have somewhere to attach. Since 2026-11-29 it carries the National Telecommunications Regulatory Commission ([[DM-NTRC]]) and the
Telecommunications Act, 2000 ([[DM-TELECOMMUNICATIONS-ACT-2000]]), both from the Commission's own site, read directly.
