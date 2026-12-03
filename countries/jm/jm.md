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
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Jamaica is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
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
