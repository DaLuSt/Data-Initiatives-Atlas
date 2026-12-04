---
id: TO
type: country
name: "Tonga"
alternative_names:
  - "Kingdom of Tonga"
description: >
  Country anchor entity for Tonga. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: TO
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
  - TO-PRIVACY-ACT-2025
  - TO-PRIVACY-COMMISSION
  - TO-CRDI-ACT-2025
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Tonga' with 'Date of Admission: 14-09-1999'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1999-09-14
    valid_until: null
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Tonga is one of them. (Edge added 2026-12-03, when the country had an anchor; the page, re-read that day, still says '18 members'.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-12-03) lists its 27 members: American Samoa, Australia, Cook Islands, Federated States of Micronesia, Fiji, France, French Polynesia, Guam, Kiribati, Marshall Islands, Naoero, New Caledonia, New Zealand, Niue, Northern Mariana Islands, Palau, Papua New Guinea, Pitcairn Islands, Samoa, Solomon Islands, Tokelau, Tonga, Tuvalu, United Kingdom, United States of America, Vanuatu and Wallis and Futuna. Tonga is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Tonga' with year of membership 1972. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Tonga' with 'Date of Admission: 14-09-1999'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Tonga', M49 code 776, ISO-alpha2 code TO, ISO-alpha3 code TON."
  - title: "Tonga — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Tonga"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Kingdom of Tonga' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Tonga

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `TO` and the date of UN admission (1999-09-14) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Kingdom of Tonga" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Tonga (ISO 3166-1 alpha-2: **`TO`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Tonga have somewhere to attach. Since 2026-11-29 it carries the Privacy Act 2025 ([[TO-PRIVACY-ACT-2025]]), the Privacy Commission it
establishes ([[TO-PRIVACY-COMMISSION]]) and the Civil Registration and Digital Identification Act 2025
([[TO-CRDI-ACT-2025]]), all from the Attorney General's Office legislation site, read directly.
