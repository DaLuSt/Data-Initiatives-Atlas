---
id: GD
type: country
name: "Grenada"
description: >
  Country anchor entity for Grenada. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: GD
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
  - GD-INFORMATION-COMMISSION
  - GD-DPA-2023
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Grenada is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OECS
    source: fact
    evidence: "The OECS About page (read directly 2026-12-03): the OECS 'is now a twelve-member grouping comprising of the full Member States of Antigua and Barbuda, Commonwealth of Dominica, Grenada, Montserrat, Saint Kitts and Nevis, Saint Lucia and Saint Vincent and the Grenadines'. Grenada is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Grenada' with 'Date of Admission: 17-09-1974'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1974-09-17
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Grenada' with 'Date of Admission: 17-09-1974'."
  - title: "Data Protection Bill, 2023 (Attorney-General's final text, 8 March 2023)"
    url: "https://grenadaparliament.gd/wp-content/uploads/2023/03/FINAL-Data-Protection-Bill-2023-8-3-23.docx"
    publisher: "Parliament of Grenada"
    accessed: "2026-11-01"
---

# Grenada

## Description

Grenada (ISO 3166-1 alpha-2: **`GD`**) is a **base country anchor**. It carries the Data Protection Act 2023 ([[GD-DPA-2023]]) and the Information Commission it provides for ([[GD-INFORMATION-COMMISSION]]). The text read is the Attorney-General's Data Protection Bill, 2023 on the Parliament's own site; that the Bill became the Act rests on titles seen in search results, not on a page the agent could open.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
