---
id: EC
type: country
name: "Ecuador"
description: >
  Country anchor entity for Ecuador. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: EC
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
  - EC-SPDP
  - EC-LOPDP
relationships:
  - type: member-of
    target: INTL-CAN
    source: fact
    evidence: "The Andean Community's Países Miembros page (read directly 2026-11-01): 'Países Miembros que conforman la Comunidad Andina (CAN). Bolivia Colombia Ecuador Perú'. Ecuador is one of the four."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Superintendencia de Protección de Datos Personales — inicio"
    url: "https://spdp.gob.ec/"
    publisher: "Superintendencia de Protección de Datos Personales (Ecuador)"
    accessed: "2026-10-16"
---

# Ecuador

## Description

Ecuador (ISO 3166-1 alpha-2: **`EC`**) is a **base country anchor**. It carries the Organic Law on Personal Data Protection ([[EC-LOPDP]]), read in full as published in the Registro Oficial, and the Superintendency of Personal Data Protection ([[EC-SPDP]]), read on its own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The law's general regulation, the Superintendency's own resolutions, the Ministry of Telecommunications and the national digital government policy were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
