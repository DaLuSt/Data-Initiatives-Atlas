---
id: YE
type: country
name: "Yemen"
alternative_names:
  - "Republic of Yemen"
description: >
  Country anchor entity for Yemen. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Since 2026-12-01 it carries the Central Bank of Yemen
  and the Central Bank Law of 2000.

level: national
country: YE
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
  - YE-CBY
  - YE-LAW-14-2000
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Yemen' with 'Date of Admission: 30-09-1947'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1947-09-30
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of YEMEN' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Yemen' with 'Date of Admission: 30-09-1947'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Yemen', M49 code 887, ISO-alpha2 code YE, ISO-alpha3 code YEM."
  - title: "Yemen — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Yemen"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Republic of Yemen' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Yemen

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `YE` and the date of UN admission (1947-09-30) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Republic of Yemen" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Yemen (ISO 3166-1 alpha-2: **`YE`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Yemen have somewhere to attach. Since 2026-12-01 it carries the Central Bank of Yemen ([[YE-CBY]]) and Law No. 14 of 2000 on the Central Bank
([[YE-LAW-14-2000]]), read on centralbank.gov.ye, the source the repository owner chose.
