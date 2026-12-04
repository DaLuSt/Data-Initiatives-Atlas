---
id: NZ
type: country
name: "New Zealand"
description: >
  Country anchor entity for New Zealand. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: NZ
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
  - NZ-OPC
  - NZ-PRIVACY-ACT-2020
  - NZ-PRIVACY-AMENDMENT-ACT-2025
  - UN
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' New Zealand is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-11-01) lists New Zealand among its 27 members."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'New Zealand' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists New Zealand with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'New Zealand' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'New Zealand' with 'Date of Admission: 24-10-1945'."
  - title: "Who we are — Office of the Privacy Commissioner"
    url: "https://www.privacy.org.nz/about-us/who-we-are/"
    publisher: "Office of the Privacy Commissioner (New Zealand)"
    accessed: "2026-10-16"
---

# New Zealand

## Description

New Zealand (ISO 3166-1 alpha-2: **`NZ`**) is a **base country anchor**. It carries the Office of the Privacy Commissioner ([[NZ-OPC]]), the Privacy Act 2020 ([[NZ-PRIVACY-ACT-2020]]) and the Privacy Amendment Act 2025 ([[NZ-PRIVACY-AMENDMENT-ACT-2025]]), all read on the Commissioner's own site; the Acts' texts were not read (legislation.govt.nz answers with a challenge page).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The Government Chief Data Steward and Stats NZ, the Government Data Strategy and the Statistics Act 2022 were not read: data.govt.nz and stats.govt.nz are JavaScript pages that return no text to the agent. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
