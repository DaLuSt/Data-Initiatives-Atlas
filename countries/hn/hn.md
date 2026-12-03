---
id: HN
type: country
name: "Honduras"
description: >
  Country anchor entity for Honduras. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: HN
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
  - HN-CONATEL
  - HN-LEY-MARCO-TELECOM
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Honduras' with 'Date of Admission: 17-12-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-12-17
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Honduras' with 'Date of Admission: 17-12-1945'."
  - title: "CONATEL Honduras — home page"
    url: "https://www.conatel.gob.hn/"
    publisher: "Comisión Nacional de Telecomunicaciones de Honduras (CONATEL)"
    accessed: "2026-11-01"
---

# Honduras

## Description

Honduras (ISO 3166-1 alpha-2: **`HN`**) is a **base country anchor**. It carries the telecommunications regulator ([[HN-CONATEL]]) and the law the Framework Law of the Telecommunications Sector (Ley Marco del Sector de Telecomunicaciones) ([[HN-LEY-MARCO-TELECOM]]), from the regulator's own site; the law's text was not opened. The Law on Transparency and the Special Law on Private Communications are also listed by the regulator; they were not modelled.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
