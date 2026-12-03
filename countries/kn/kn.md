---
id: KN
type: country
name: "Saint Kitts and Nevis"
description: >
  Country anchor entity for Saint Kitts and Nevis. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: KN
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
  - KN-INFORMATION-COMMISSIONER
  - KN-DPA-2018
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. St Kitts and Nevis is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OECS
    source: fact
    evidence: "The OECS About page (read directly 2026-12-03): the OECS 'is now a twelve-member grouping comprising of the full Member States of Antigua and Barbuda, Commonwealth of Dominica, Grenada, Montserrat, Saint Kitts and Nevis, Saint Lucia and Saint Vincent and the Grenadines'. Saint Kitts and Nevis is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Saint Kitts and Nevis' with 'Date of Admission: 23-09-1983'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1983-09-23
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Saint Kitts and Nevis' with 'Date of Admission: 23-09-1983'."
  - title: "Data Protection Act, 2018 (No. 5 of 2018), text as hosted by Morrison Foerster"
    url: "https://assets.contentstack.io/v3/assets/blt5775cc69c999c255/blt276be72a2b8694e4/saint-kitts-nevis-data-protection-act-5-2018.pdf"
    publisher: "Morrison Foerster (copy of the Act; not an official host)"
    accessed: "2026-11-01"
---

# Saint Kitts and Nevis

## Description

Saint Kitts and Nevis (ISO 3166-1 alpha-2: **`KN`**) is a **base country anchor**. It carries the telecommunications regulator ([[KN-INFORMATION-COMMISSIONER]]) and the law Data Protection Act, 2018 ([[KN-DPA-2018]]), from the regulator's own site; the law's text was not opened. The Act was read as text on a law firm's copy; the Government's own news item of 4 May 2018 confirms the Bill passed. No official page for the Act or the Commissioner was reached.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
