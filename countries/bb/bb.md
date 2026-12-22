---
id: BB
type: country
name: "Barbados"
description: >
  Country anchor entity for Barbados. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: BB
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
  - BB-DPC
  - BB-DPA-2019
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Barbados is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Barbados' with 'Date of Admission: 09-12-1966'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1966-12-09
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Barbados' with 'Date of Admission: 09-12-1966'."
  - title: "Data Protection Commission — Government of Barbados"
    url: "https://www.gov.bb/Departments/data-protection-commissioner"
    publisher: "Government of Barbados"
    accessed: "2026-10-16"
---

# Barbados

## Description

Barbados (ISO 3166-1 alpha-2: **`BB`**) is a **base country anchor**. It carries the Data Protection Act, 2019-29 ([[BB-DPA-2019]]) and the Data Protection Commission ([[BB-DPC]]), the Act read on the Attorney General's site and the Commission from the government's page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
