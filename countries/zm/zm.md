---
id: ZM
type: country
name: "Zambia"
alternative_names:
  - "Republic of Zambia"
description: >
  Country anchor entity for Zambia. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: ZM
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
  - ZM-ZAMSTATS
  - ZM-STATISTICS-ACT-2018
  - UN
relationships:
  - type: participates-in
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Zambia' with 'Date of Admission: 01-12-1964'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1964-12-01
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Zambia (Zambia) among the 55 Member States, with 'Date of joining the OAU or AU': 16 December 1964."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-COMESA
    source: fact
    evidence: "COMESA's Member States page (read directly 2026-12-03) lists 21 Member States: Burundi, Comoros, D.R Congo, Djibouti, Egypt, Eritrea, Eswatini, Ethiopia, Kenya, Libya, Madagascar, Malawi, Mauritius, Rwanda, Seychelles, Somalia, Sudan, Tunisia, Uganda, Zambia and Zimbabwe. Zambia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. Zambia is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Zambia' with 'Date of Admission: 01-12-1964'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Zambia', M49 code 894, ISO-alpha2 code ZM, ISO-alpha3 code ZMB."
  - title: "Zambia — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Zambia"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Republic of Zambia' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Zambia

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `ZM` and the date of UN admission (1964-12-01) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Republic of Zambia" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Zambia (ISO 3166-1 alpha-2: **`ZM`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Zambia have somewhere to attach. Since 2026-11-30 it carries the national
statistics office ([[ZM-ZAMSTATS]]), from the UN Statistics Division's list and the office's own site.
