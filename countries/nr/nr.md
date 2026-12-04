---
id: NR
type: country
name: "Nauru"
description: >
  Country anchor entity for Nauru. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: NR
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-06"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - NR-NCA
  - NR-COMMUNICATIONS-BROADCASTING-ACT-2018
  - UN
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Nauru (Naoero) is one of them. (Edge added 2026-12-03, when the country had an anchor; the page, re-read that day, still says '18 members'.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-12-03) lists its 27 members: American Samoa, Australia, Cook Islands, Federated States of Micronesia, Fiji, France, French Polynesia, Guam, Kiribati, Marshall Islands, Naoero, New Caledonia, New Zealand, Niue, Northern Mariana Islands, Palau, Papua New Guinea, Pitcairn Islands, Samoa, Solomon Islands, Tokelau, Tonga, Tuvalu, United Kingdom, United States of America, Vanuatu and Wallis and Futuna. Nauru (Naoero) is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Naoero' with 'Date of Admission: 14-09-1999'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1999-09-14
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Naoero' with year of membership 1991. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Naoero' with 'Date of Admission: 14-09-1999'."
  - title: "Communications and Broadcasting Act 2018 (Act No. 21 of 2018), WIPO Lex"
    url: "https://www.wipo.int/wipolex/en/legislation/details/20557"
    publisher: "WIPO Lex (World Intellectual Property Organization)"
    accessed: "2026-11-06"
---

# Nauru

## Description

Nauru (ISO 3166-1 alpha-2: **`NR`**) is a **base country anchor**. It carries the telecommunications regulator ([[NR-NCA]]) and the law Communications and Broadcasting Act 2018 ([[NR-COMMUNICATIONS-BROADCASTING-ACT-2018]]), from the regulator's own site; the law's text was not opened. The Act's WIPO Lex page was read through a fetch tool that returns a model's summary (the first 100,000 of 130,000 characters); the PacLII copy answered HTTP 503 and was not opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
