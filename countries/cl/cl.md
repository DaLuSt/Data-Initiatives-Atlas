---
id: CL
type: country
name: "Chile"
alternative_names:
  - "Republic of Chile"
  - "República de Chile"
description: >
  Country anchor entity for Chile. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: CL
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
  - CL-LEY-21719
  - CL-AGENCIA-PDP
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Chile' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-PACIFIC-ALLIANCE
    source: fact
    evidence: "The Pacific Alliance's page '¿Qué es la Alianza del Pacífico?' (alianzapacifico.net, read directly 2026-12-03): 'La Alianza del Pacífico nació como una iniciativa económica y de desarrollo entre cuatro naciones de América Latina: Chile, Colombia, México y Perú'; its English home page speaks of 'the four member countries'. Chile is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Chile with '11-12 Nov 1994' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Our members — APEC"
    url: "https://www.apec.org/who-we-are/our-members"
    publisher: "APEC Secretariat"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Chile' with 'Date of Admission: 24-10-1945'."
  - title: "Diario Oficial de la República de Chile, n° 44.176, 17 de junio de 2025 — decreto n° 12 que crea la Comisión Asesora Ministerial para la implementación de la ley n° 21.719"
    url: "https://www.diariooficial.interior.gob.cl/publicaciones/2025/06/17/44176/01/2660255.pdf"
    publisher: "Diario Oficial de la República de Chile (Ministerio del Interior)"
    accessed: "2026-10-11"
  - title: "Ley 21.719 que regula la protección y el tratamiento de los datos personales y crea la Agencia de Protección de Datos Personales"
    url: "https://academiajudicial.cl/recursos/actualizaciones-normativas/ley-21-719-que-regula-la-proteccion-y-el-tratamiento-de-los-datos-personales-y-crea-la-agencia-de-proteccion-de-datos-personales/"
    publisher: "Academia Judicial de Chile"
    accessed: "2026-10-11"
---

# Chile

## Description

Chile (ISO 3166-1 alpha-2: **`CL`**) is a **base country anchor**. It carries the 2024 personal-data law ([[CL-LEY-21719]]) and the Agency it creates ([[CL-AGENCIA-PDP]]), known from the Diario Oficial and the Academia Judicial; the law's own text was not readable (`bcn.cl` challenge). Ley 19.628 of 1999 is not recorded as an entity.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
