---
id: LC
type: country
name: "Saint Lucia"
description: >
  Country anchor entity for Saint Lucia. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: LC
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
  - LC-DPA-2011
  - LC-DPA-AMENDMENT-2015
  - LC-DATA-PROTECTION-COMMISSIONER
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Saint Lucia is one of them. (Edge added 2026-12-03, when the country got an anchor; caricom.org did not answer that day, so the October reading is the source.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OECS
    source: fact
    evidence: "The OECS About page (read directly 2026-12-03): the OECS 'is now a twelve-member grouping comprising of the full Member States of Antigua and Barbuda, Commonwealth of Dominica, Grenada, Montserrat, Saint Kitts and Nevis, Saint Lucia and Saint Vincent and the Grenadines'. Saint Lucia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Saint Lucia' with 'Date of Admission: 18-09-1979'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1979-09-18
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Saint Lucia' with 'Date of Admission: 18-09-1979'."
  - title: "Data Protection Act (Revised Laws of Saint Lucia 2023) — Attorney General Chambers"
    url: "https://attorneygeneralchambers.com/laws-of-saint-lucia/data-protection-act/act"
    publisher: "Attorney General Chambers, Government of Saint Lucia"
    accessed: "2026-11-01"
---

# Saint Lucia

## Description

Saint Lucia (ISO 3166-1 alpha-2: **`LC`**) is a **base country anchor**. It carries the Data Protection Act ([[LC-DPA-2011]], Act 11 of 2011, partly in force since 31 January 2023), its 2015 amendment ([[LC-DPA-AMENDMENT-2015]]) and the Data Protection Commissioner the Act provides for ([[LC-DATA-PROTECTION-COMMISSIONER]]), from the Revised Laws of Saint Lucia (2023) on the Attorney General Chambers' own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
