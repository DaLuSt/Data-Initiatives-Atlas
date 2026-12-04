---
id: AU
type: country
name: "Australia"
description: >
  Country anchor entity for Australia. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: AU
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
  - AU-OAIC
  - AU-PRIVACY-ACT-1988
  - AU-DATA-ACT-2022
  - UN
relationships:
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists Australia as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Australia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-11-01) lists Australia among its 27 members."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Australia' with 'Date of Admission: 01-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-01
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Australia with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Australia' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Australia' with 'Date of Admission: 01-11-1945'."
  - title: "About the OAIC"
    url: "https://www.oaic.gov.au/about-the-OAIC"
    publisher: "Office of the Australian Information Commissioner"
    accessed: "2026-10-16"
---

# Australia

## Description

Australia (ISO 3166-1 alpha-2: **`AU`**) is a **base country anchor**. It carries the Privacy Act 1988 ([[AU-PRIVACY-ACT-1988]]), the Data Availability and Transparency Act 2022 ([[AU-DATA-ACT-2022]]) and the Office of the Australian Information Commissioner ([[AU-OAIC]]), read on the Federal Register of Legislation and the Office's own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The Consumer Data Right, the National Data Commissioner's own site, the Digital Transformation Agency, the states and territories and the sectoral laws are not modelled. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
