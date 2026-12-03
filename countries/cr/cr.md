---
id: CR
type: country
name: "Costa Rica"
description: >
  Country anchor entity for Costa Rica. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: CR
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
  - CR-PRODHAB
  - CR-LEY-8968
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Costa Rica' with 'Date of Admission: 02-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-02
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Costa Rica' with 'Date of Admission: 02-11-1945'."
  - title: "Acerca de PRODHAB"
    url: "https://www.prodhab.go.cr/acercade/index.aspx"
    publisher: "Agencia de Protección de Datos de los Habitantes (Costa Rica)"
    accessed: "2026-10-16"
---

# Costa Rica

## Description

Costa Rica (ISO 3166-1 alpha-2: **`CR`**) is a **base country anchor**. It carries the Data Protection Agency of the Inhabitants ([[CR-PRODHAB]]) and the law that created it ([[CR-LEY-8968]]), both from the Agency's own page; the law's text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The law's text and regulation, the Ministry of Science, Innovation, Technology and Telecommunications (micitt.go.cr answers; its legal framework page was not read), the digital government policy and the national AI strategy were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
