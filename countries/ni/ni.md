---
id: NI
type: country
name: "Nicaragua"
description: >
  Country anchor entity for Nicaragua. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: NI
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
  - NI-TELCOR
  - NI-LEY-1223
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Nicaragua' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Nicaragua' with 'Date of Admission: 24-10-1945'."
  - title: "¿Quienes Somos? — TELCOR"
    url: "https://www.telcor.gob.ni/quienes-somos/"
    publisher: "Instituto Nicaragüense de Telecomunicaciones y Correos (TELCOR)"
    accessed: "2026-11-01"
---

# Nicaragua

## Description

Nicaragua (ISO 3166-1 alpha-2: **`NI`**) is a **base country anchor**. It carries the telecommunications regulator ([[NI-TELCOR]]) and the law Ley Número 1223, the General Law on Converging Telecommunications ([[NI-LEY-1223]]), from the regulator's own site; the law's text was not opened. No Nicaraguan data protection law (Law 787 of 2012, known from earlier knowledge only) was looked for on a readable page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
