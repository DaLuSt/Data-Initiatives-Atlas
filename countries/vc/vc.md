---
id: VC
type: country
name: "Saint Vincent and the Grenadines"
description: >
  Country anchor entity for Saint Vincent and the Grenadines. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: VC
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
  - VC-NTRC
  - VC-TELECOMMUNICATIONS-ACT
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. St Vincent and the Grenadines is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OECS
    source: fact
    evidence: "The OECS About page (read directly 2026-12-03): the OECS 'is now a twelve-member grouping comprising of the full Member States of Antigua and Barbuda, Commonwealth of Dominica, Grenada, Montserrat, Saint Kitts and Nevis, Saint Lucia and Saint Vincent and the Grenadines'. Saint Vincent and the Grenadines is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Saint Vincent and the Grenadines' with 'Date of Admission: 16-09-1980'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1980-09-16
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Saint Vincent and the Grenadines' with 'Date of Admission: 16-09-1980'."
  - title: "NTRC (National Telecommunications Regulatory Commission), St Vincent and the Grenadines, home page"
    url: "https://www.ntrc.vc"
    publisher: "NTRC, Saint Vincent and the Grenadines"
    accessed: "2026-11-06"
---

# Saint Vincent and the Grenadines

## Description

Saint Vincent and the Grenadines (ISO 3166-1 alpha-2: **`VC`**) is a **base country anchor**. It carries the telecommunications regulator ([[VC-NTRC]]) and the law Telecommunications Act (Cap 418) ([[VC-TELECOMMUNICATIONS-ACT]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. The Act's text was not opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
