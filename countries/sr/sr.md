---
id: SR
type: country
name: "Suriname"
description: >
  Country anchor entity for Suriname. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: SR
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
  - SR-TAS
  - SR-WET-TELECOMMUNICATIEVOORZIENINGEN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Suriname is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "TAS (Telecommunicatie Autoriteit Suriname), home page"
    url: "https://www.tas.sr"
    publisher: "TAS, Suriname"
    accessed: "2026-11-06"
---

# Suriname

## Description

Suriname (ISO 3166-1 alpha-2: **`SR`**) is a **base country anchor**. It carries the telecommunications regulator ([[SR-TAS]]) and the law Wet Telecommunicatievoorzieningen ([[SR-WET-TELECOMMUNICATIEVOORZIENINGEN]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. None of the texts was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
