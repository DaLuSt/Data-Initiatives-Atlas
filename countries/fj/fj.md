---
id: FJ
type: country
name: "Fiji"
description: >
  Country anchor entity for Fiji. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: FJ
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - FJ-DIGITALFIJI
  - UN
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Fiji is one of them. (Edge added 2026-12-03, when the country had an anchor; the page, re-read that day, still says '18 members'.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-12-03) lists its 27 members: American Samoa, Australia, Cook Islands, Federated States of Micronesia, Fiji, France, French Polynesia, Guam, Kiribati, Marshall Islands, Naoero, New Caledonia, New Zealand, Niue, Northern Mariana Islands, Palau, Papua New Guinea, Pitcairn Islands, Samoa, Solomon Islands, Tokelau, Tonga, Tuvalu, United Kingdom, United States of America, Vanuatu and Wallis and Futuna. Fiji is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Fiji' with 'Date of Admission: 13-10-1970'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1970-10-13
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Fiji' with year of membership 1970. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Fiji' with 'Date of Admission: 13-10-1970'."
  - title: "DigitalFIJI — Fiji Government"
    url: "https://www.fiji.gov.fj/digitalfiji/"
    publisher: "Fijian Government"
    accessed: "2026-11-01"
---

# Fiji

## Description

Fiji (ISO 3166-1 alpha-2: **`FJ`**) is a **base country anchor**. It carries the Government's digital transformation programme ([[FJ-DIGITALFIJI]]), from the Government's own page. No Fijian data protection law or authority was found on a readable page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the Online Safety Act, the Ministry of Communications and the national statistics office, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
