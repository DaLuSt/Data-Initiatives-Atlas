---
id: HT
type: country
name: "Haiti"
alternative_names:
  - "Republic of Haiti"
  - "République d'Haïti"
  - "Ayiti"
description: >
  Country anchor entity for Haiti. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: HT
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
  - HT-ONI
  - HT-DECRET-2005-ID
  - UN
relationships:
  - type: member-of
    target: INTL-CARICOM
    source: fact
    evidence: "caricom.org's Member States page, read directly (2026-10-23), lists as Member States Antigua and Barbuda, Bahamas, Barbados, Belize, Dominica, Grenada, Guyana, Haiti, Jamaica, Montserrat, Saint Lucia, St Kitts and Nevis, St Vincent and the Grenadines, Suriname and Trinidad and Tobago. Haiti is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Haiti' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Haiti' with 'Date of Admission: 24-10-1945'."
  - title: "Décret (1er juin 2005) — Office National d'Identification (ONI)"
    url: "https://oni.gouv.ht/580-2/"
    publisher: "Office National d'Identification (ONI), République d'Haïti"
    accessed: "2026-10-11"
  - title: "Office National d'Identification (ONI) — accueil"
    url: "https://www.oni.gouv.ht"
    publisher: "Office National d'Identification (ONI), République d'Haïti"
    accessed: "2026-10-11"
---

# Haiti

## Description

Haiti (ISO 3166-1 alpha-2: **`HT`**) is a **base country anchor**. It carries the national identification office ([[HT-ONI]]) and the decree of 1 June 2005 that set up the national identification card, number and register ([[HT-DECRET-2005-ID]]). **No data-protection act is recorded**: the identification decree has no such provision, and the instruments mentioned by secondary sources (a 2017 bill, an arrêté published on 15 May 2018) were not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
