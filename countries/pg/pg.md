---
id: PG
type: country
name: "Papua New Guinea"
description: >
  Country anchor entity for Papua New Guinea. A base anchor: it exists because the Atlas models the sourced national
  entities listed in its index, and it carries no more than that.

level: national
country: PG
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
  - PG-DICT
  - PG-DIGITAL-GOVERNMENT-ACT-2022
  - PG-DATA-GOVERNANCE-POLICY
  - PG-DIGITAL-GOVERNMENT-PLAN-2023-2027
  - PG-DIGITAL-TRANSFORMATION-POLICY
  - UN
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Papua New Guinea is one of them. (Edge added 2026-12-03, when the country had an anchor; the page, re-read that day, still says '18 members'.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-12-03) lists its 27 members: American Samoa, Australia, Cook Islands, Federated States of Micronesia, Fiji, France, French Polynesia, Guam, Kiribati, Marshall Islands, Naoero, New Caledonia, New Zealand, Niue, Northern Mariana Islands, Palau, Papua New Guinea, Pitcairn Islands, Samoa, Solomon Islands, Tokelau, Tonga, Tuvalu, United Kingdom, United States of America, Vanuatu and Wallis and Futuna. Papua New Guinea is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Papua New Guinea' with 'Date of Admission: 10-10-1975'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1975-10-10
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Papua New Guinea with '17-19 Nov 1993' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Papua New Guinea' with year of membership 1971. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Our members — APEC"
    url: "https://www.apec.org/who-we-are/our-members"
    publisher: "APEC Secretariat"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Papua New Guinea' with 'Date of Admission: 10-10-1975'."
  - title: "About Us — Digital Government, Department of Information and Communications Technology"
    url: "https://www.digital.gov.pg/index.php/about/"
    publisher: "Department of Information and Communications Technology (DICT), Papua New Guinea"
    accessed: "2026-11-01"
---

# Papua New Guinea

## Description

Papua New Guinea (ISO 3166-1 alpha-2: **`PG`**) is a **base country anchor**. It carries the Department of Information and Communications Technology ([[PG-DICT]]), the Digital Government Act 2022 ([[PG-DIGITAL-GOVERNMENT-ACT-2022]]), the Digital Transformation Policy ([[PG-DIGITAL-TRANSFORMATION-POLICY]]), the Digital Government Plan 2023-2027 ([[PG-DIGITAL-GOVERNMENT-PLAN-2023-2027]]) and the National Data Governance and Protection Policy ([[PG-DATA-GOVERNANCE-POLICY]]), all from the Department's own site; no document's text was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the Government Cloud framework, the cyber security and cybercrime laws and the national statistics office, among others, are not in the Atlas yet (see `countries/README.md` on the participation model). The Department's site carries unrelated gambling links in its footer, which suggests it has been tampered with; the Atlas relies only on the Department's own text.
