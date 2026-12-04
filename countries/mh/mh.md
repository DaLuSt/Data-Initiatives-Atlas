---
id: MH
type: country
name: "Marshall Islands"
alternative_names:
  - "Republic of the Marshall Islands"
description: >
  Country anchor entity for Marshall Islands. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: MH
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
  - MH-PERSONAL-DATA-PROTECTION-ACT-2025
  - MH-EPPSO
  - MH-CYBERSECURITY-ACT-2025
  - MH-DIGITAL-TRANSFORMATION-ACT-2025
  - MH-ELECTRONIC-TRANSACTIONS-ACT-2025
  - MH-CYBERCRIMES-ACT-2025
  - MH-TELECOMMUNICATIONS-REFORM-ACT-2025
  - MH-STATISTICS-ACT-1986
  - MH-EPPSO-ACT-2003
  - MH-DIGITAL-TRANSFORMATION-UNIT
  - MH-TELECOMMUNICATIONS-REGULATOR
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Marshall Islands' with 'Date of Admission: 17-09-1991'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1991-09-17
    valid_until: null
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' the Marshall Islands is one of them. (Edge added 2026-12-03, when the country had an anchor; the page, re-read that day, still says '18 members'.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-12-03) lists its 27 members: American Samoa, Australia, Cook Islands, Federated States of Micronesia, Fiji, France, French Polynesia, Guam, Kiribati, Marshall Islands, Naoero, New Caledonia, New Zealand, Niue, Northern Mariana Islands, Palau, Papua New Guinea, Pitcairn Islands, Samoa, Solomon Islands, Tokelau, Tonga, Tuvalu, United Kingdom, United States of America, Vanuatu and Wallis and Futuna. the Marshall Islands is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Marshall Islands' with year of membership 1990. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Marshall Islands' with 'Date of Admission: 17-09-1991'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Marshall Islands', M49 code 584, ISO-alpha2 code MH, ISO-alpha3 code MHL."
  - title: "Marshall Islands — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Marshall_Islands"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Republic of the Marshall Islands' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Marshall Islands

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `MH` and the date of UN admission (1991-09-17) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Republic of the Marshall Islands" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Marshall Islands (ISO 3166-1 alpha-2: **`MH`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Marshall Islands have somewhere to attach. Since 2026-11-29 it carries the Personal Data Protection Act 2025
([[MH-PERSONAL-DATA-PROTECTION-ACT-2025]]) and its competent authority ([[MH-EPPSO]]), and the Cybersecurity Act 2025
([[MH-CYBERSECURITY-ACT-2025]]), read on the Nitijela's site; on 2026-11-30 the other 2025 digital Acts (electronic
transactions, cybercrimes, telecommunications reform, digital transformation and identity), the Statistics Act 1986,
EPPSO's own 2003 Act and the two bodies the 2025 Acts establish followed. The country index lists them all.
