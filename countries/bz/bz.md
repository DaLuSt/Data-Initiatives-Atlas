---
id: BZ
type: country
name: "Belize"
description: >
  Country anchor entity for Belize. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: BZ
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
  - BZ-PUC
  - BZ-TELECOMMUNICATIONS-ACT
  - BZ-PUC-ACT
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Belize is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Belize' with 'Date of Admission: 25-09-1981'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1981-09-25
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Belize' with 'Date of Admission: 25-09-1981'."
  - title: "Public Utilities Commission (PUC) Belize, home page"
    url: "https://www.puc.bz"
    publisher: "Public Utilities Commission, Belize"
    accessed: "2026-11-06"
---

# Belize

## Description

Belize (ISO 3166-1 alpha-2: **`BZ`**) is a **base country anchor**. It carries the telecommunications regulator ([[BZ-PUC]]) and the law Belize Telecommunications Act (Cap 229) ([[BZ-TELECOMMUNICATIONS-ACT]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. None of those Acts was opened. The Data Protection Act, 2021 ([[BZ-DPA-2021]]) was read in full on 2026-12-22.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
