---
id: PA
type: country
name: "Panama"
description: >
  Country anchor entity for Panama. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: PA
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-16"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - PA-ANTAI
  - PA-LEY-81-2019
  - PA-DE-285-2021
  - PA-OPEN-DATA-POLICY
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Panama' with 'Date of Admission: 13-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-13
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Panama' with 'Date of Admission: 13-11-1945'."
  - title: "ANTAI — home page"
    url: "https://www.antai.gob.pa/"
    publisher: "Autoridad Nacional de Transparencia y Acceso a la Información (Panama)"
    accessed: "2026-10-16"
---

# Panama

## Description

Panama (ISO 3166-1 alpha-2: **`PA`**) is a **base country anchor**. It carries the transparency and data protection authority ANTAI ([[PA-ANTAI]]), the personal data protection law ([[PA-LEY-81-2019]]) and its regulation ([[PA-DE-285-2021]]), and the open data policy ([[PA-OPEN-DATA-POLICY]]), all read on ANTAI's own site; none of the legal texts themselves was read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
