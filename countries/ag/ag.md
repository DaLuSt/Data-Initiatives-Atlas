---
id: AG
type: country
name: "Antigua and Barbuda"
description: >
  Country anchor entity for Antigua and Barbuda. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: AG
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
  - AG-INFORMATION-COMMISSIONER
  - AG-DPA-2013
  - AG-FOIA-2004
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Antigua and Barbuda is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OECS
    source: fact
    evidence: "The OECS About page (read directly 2026-12-03): the OECS 'is now a twelve-member grouping comprising of the full Member States of Antigua and Barbuda, Commonwealth of Dominica, Grenada, Montserrat, Saint Kitts and Nevis, Saint Lucia and Saint Vincent and the Grenadines'. Antigua and Barbuda is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Antigua and Barbuda' with 'Date of Admission: 11-11-1981'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1981-11-11
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Antigua and Barbuda' with 'Date of Admission: 11-11-1981'."
  - title: "Data Protection Act, 2013 (No. 10 of 2013), laws.gov.ag"
    url: "https://laws.gov.ag/wp-content/uploads/2019/02/a2013-10.pdf"
    publisher: "Government of Antigua and Barbuda (laws.gov.ag)"
    accessed: "2026-11-01"
---

# Antigua and Barbuda

## Description

Antigua and Barbuda (ISO 3166-1 alpha-2: **`AG`**) is a **base country anchor**. It carries the telecommunications regulator ([[AG-INFORMATION-COMMISSIONER]]) and the law Data Protection Act, 2013 ([[AG-DPA-2013]]), from the regulator's own site; the law's text was not opened. Both Acts and the office they name were read from the official laws site; no body, register or appointment page was found.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
