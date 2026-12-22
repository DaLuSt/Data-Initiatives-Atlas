---
id: DO
type: country
name: "Dominican Republic"
description: >
  Country anchor entity for the Dominican Republic. A base anchor: it exists because the Atlas models the sourced national
  entities listed in its index, and it carries no more than that.

level: national
country: DO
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
  - DO-INDOTEL
  - DO-LEY-153-98
  - DO-LEY-172-13
  - DO-LEY-53-07
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Dominican Republic' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Dominican Republic' with 'Date of Admission: 24-10-1945'."
  - title: "Marco Legal — Instituto Dominicano de las Telecomunicaciones (INDOTEL)"
    url: "https://indotel.gob.do/sobre-nosotros/marco-legal/"
    publisher: "Instituto Dominicano de las Telecomunicaciones (INDOTEL)"
    accessed: "2026-11-01"
---

# Dominican Republic

## Description

The Dominican Republic (ISO 3166-1 alpha-2: **`DO`**) is a **base country anchor**. It carries the telecommunications regulator ([[DO-INDOTEL]]), the General Telecommunications Law ([[DO-LEY-153-98]]), and two laws that the regulator's own Marco Legal page lists as affecting its functions: the personal data protection law ([[DO-LEY-172-13]]) and the law on high-technology crimes ([[DO-LEY-53-07]]). The data protection law was read on 2026-12-22 on the Superintendency of Banks' site; the other laws' texts were not.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the e-commerce and digital signature law, and the government's digital agencies are not in the Atlas yet (see `countries/README.md` on the participation model).
