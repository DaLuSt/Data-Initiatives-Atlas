---
id: SB
type: country
name: "Solomon Islands"
description: >
  Country anchor entity for Solomon Islands. A base anchor: it exists
  because the Atlas models the sourced national entities listed in its
  index, and it carries no more than that.

level: national
country: SB
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - SB-MCA
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' The Solomon Islands is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-11-01) lists Solomon Islands among its 27 members."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Communication Division — Ministry of Communication and Aviation"
    url: "https://mca.gov.sb/communication-division.html"
    publisher: "Ministry of Communication and Aviation, Solomon Islands Government"
    accessed: "2026-10-11"
---

# Solomon Islands

## Description

Solomon Islands (ISO 3166-1 alpha-2: **`SB`**) is a **base country anchor**. It carries the ministry responsible for ICT ([[SB-MCA]]), from its own site. **No data-protection law is recorded**: none was found in a primary source.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
