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
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Barbados is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Data Protection Commission — Government of Barbados"
    url: "https://www.gov.bb/Departments/data-protection-commissioner"
    publisher: "Government of Barbados"
    accessed: "2026-10-16"
---

# Barbados

## Description

Barbados (ISO 3166-1 alpha-2: **`BB`**) is a **base country anchor**. It carries the Data Protection Act, 2019-29 ([[BB-DPA-2019]]) and the Data Protection Commission ([[BB-DPC]]), both from the government's page on the Commission; the Act's text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
