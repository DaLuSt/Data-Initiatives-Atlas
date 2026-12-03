---
id: ST
type: country
name: "São Tomé and Príncipe"
description: >
  Country anchor entity for São Tomé and Príncipe. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: ST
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
  - ST-AGER
  - ST-LEI-3-2004
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Democratic Republic of São Tomé and Príncipe (São Tomé and Príncipe) among the 55 Member States, with 'Date of joining the OAU or AU': 18 July 1975."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Sao Tome and Principe' with 'Date of Admission: 16-09-1975'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1975-09-16
    valid_until: null
  - type: member-of
    target: INTL-ECCAS
    source: fact
    evidence: "ECCAS's page 'ECCAS in brief' on its own site (www.ceeac-eccas.org/2023/05/28/eccas-in-brief/, read directly 2026-12-03): 'ECCAS is made up of eleven Member States: Angola, Burundi, Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea, the Democratic Republic of Congo, Rwanda, Sao Tome and Principe and Chad.' Sao Tome and Principe is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Sao Tome and Principe' with 'Date of Admission: 16-09-1975'."
  - title: "AGER (Autoridade Geral de Regulação), São Tomé e Príncipe, página inicial"
    url: "https://www.ager.st"
    publisher: "AGER, São Tomé e Príncipe"
    accessed: "2026-11-06"
---

# São Tomé and Príncipe

## Description

São Tomé and Príncipe (ISO 3166-1 alpha-2: **`ST`**) is a **base country anchor**. It carries the telecommunications regulator ([[ST-AGER]]) and the law Lei n.º 3/2004 (Lei Base das Telecomunicações) ([[ST-LEI-3-2004]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. None of the texts was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
