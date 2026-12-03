---
id: BS
type: country
name: "Bahamas"
description: >
  Country anchor entity for the Bahamas. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: BS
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
  - BS-URCA
  - BS-URCA-ACT-2009
  - BS-COMMUNICATIONS-ACT-2009
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. The Bahamas is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Bahamas (The)' with 'Date of Admission: 18-09-1973'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1973-09-18
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Bahamas (The)' with 'Date of Admission: 18-09-1973'."
  - title: "Governance — Utilities Regulation and Competition Authority (URCA), the Bahamas"
    url: "https://urcabahamas.bs/about/governance/"
    publisher: "Utilities Regulation and Competition Authority (URCA), the Bahamas"
    accessed: "2026-11-01"
---

# Bahamas

## Description

The Bahamas (ISO 3166-1 alpha-2: **`BS`**) is a **base country anchor**. It carries the Utilities Regulation and Competition Authority ([[BS-URCA]]) and the two 2009 Acts that created the electronic communications regime: the URCA Act ([[BS-URCA-ACT-2009]]) and the Communications Act ([[BS-COMMUNICATIONS-ACT-2009]]), from the Authority's own governance page. The Data Protection (Privacy of Personal Information) Act and its commissioner are not here: no readable page was found (`bahamas.gov.bs` answers 403).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
