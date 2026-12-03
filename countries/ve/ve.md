---
id: VE
type: country
name: "Venezuela (Bolivarian Republic of)"
description: >
  Country anchor entity for Venezuela (Bolivarian Republic of). A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: VE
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
  - VE-CONATEL
  - VE-LOTEL
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Venezuela, Bolivarian Republic of' with 'Date of Admission: 15-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-15
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Venezuela, Bolivarian Republic of' with 'Date of Admission: 15-11-1945'."
  - title: "CONATEL (Comisión Nacional de Telecomunicaciones), home page"
    url: "https://conatel.gob.ve/"
    publisher: "CONATEL, Venezuela"
    accessed: "2026-11-06"
---

# Venezuela (Bolivarian Republic of)

## Description

Venezuela (Bolivarian Republic of) (ISO 3166-1 alpha-2: **`VE`**) is a **base country anchor**. It carries the telecommunications regulator ([[VE-CONATEL]]) and the law Ley Orgánica de Telecomunicaciones ([[VE-LOTEL]]), from the regulator's own site; the law's text was not opened. Everything here is from the regulator's own site. The pages were read through a fetch tool that returns a model's summary, so the entities say so. None of the laws' texts was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
