---
id: JM
type: country
name: "Jamaica"
description: >
  Country anchor entity for Jamaica. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: JM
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
  - JM-DPA-2020
  - JM-OIC
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Jamaica is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Jamaica' with 'Date of Admission: 18-09-1962'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1962-09-18
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Jamaica' with 'Date of Admission: 18-09-1962'."
  - title: "The Office of the Information Commissioner — Office of the Prime Minister (Jamaica)"
    url: "https://opm.gov.jm/the-office-of-the-information-commissioner/"
    publisher: "Office of the Prime Minister, Government of Jamaica"
    accessed: "2026-10-11"
---

# Jamaica

## Description

Jamaica (ISO 3166-1 alpha-2: **`JM`**) is a **base country anchor**. It carries the Data Protection Act 2020 ([[JM-DPA-2020]]) and the Information Commissioner's Office ([[JM-OIC]]), both from the Office of the Prime Minister's page; the Act's text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
