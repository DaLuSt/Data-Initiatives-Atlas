---
id: VU
type: country
name: "Vanuatu"
description: >
  Country anchor entity for Vanuatu. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: VU
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-16"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - VU-DPPA-2024
  - UN
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Vanuatu is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-11-01) lists Vanuatu among its 27 members."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Vanuatu' with 'Date of Admission: 15-09-1981'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1981-09-15
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Vanuatu' with year of membership 1981. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Vanuatu' with 'Date of Admission: 15-09-1981'."
  - title: "Data Protection and Privacy Act No. 13 of 2024 (English)"
    url: "https://cert.gov.vu/images/legislation/Data_Protection_and_Privacy_Act_No13_of_2024-EN.pdf"
    publisher: "CERT Vanuatu (Government of Vanuatu)"
    accessed: "2026-10-16"
---

# Vanuatu

## Description

Vanuatu (ISO 3166-1 alpha-2: **`VU`**) is a **base country anchor**. It carries the Data Protection and Privacy Act No. 13 of 2024 ([[VU-DPPA-2024]]), read in full on the government's CERT site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
