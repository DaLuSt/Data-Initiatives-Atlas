---
id: PE
type: country
name: "Peru"
description: >
  Country anchor entity for Peru. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: PE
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
  - PE-ANPD
  - PE-LEY-29733
  - PE-DS-016-2024-JUS
  - PE-DL-1412
  - PE-SGD
  - UN
relationships:
  - type: member-of
    target: INTL-CAN
    source: fact
    evidence: "The Andean Community's Países Miembros page (read directly 2026-11-01): 'Países Miembros que conforman la Comunidad Andina (CAN). Bolivia Colombia Ecuador Perú'. Peru is one of the four."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Peru' with 'Date of Admission: 31-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-31
    valid_until: null
  - type: member-of
    target: INTL-PACIFIC-ALLIANCE
    source: fact
    evidence: "The Pacific Alliance's page '¿Qué es la Alianza del Pacífico?' (alianzapacifico.net, read directly 2026-12-03): 'La Alianza del Pacífico nació como una iniciativa económica y de desarrollo entre cuatro naciones de América Latina: Chile, Colombia, México y Perú'; its English home page speaks of 'the four member countries'. Perú is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Peru with '14-15 Nov 1998' (the dates of the ministerial meeting, so not in valid_from)."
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
    note: "Read directly: lists 'Peru' with 'Date of Admission: 31-10-1945'."
  - title: "Ejecutivo aprueba nuevo reglamento de la ley de Protección de Datos Personales"
    url: "https://www.gob.pe/institucion/minjus/noticias/1067368-ejecutivo-aprueba-nuevo-reglamento-de-la-ley-de-proteccion-de-datos-personales"
    publisher: "Ministerio de Justicia y Derechos Humanos (Perú)"
    accessed: "2026-10-16"
---

# Peru

## Description

Peru (ISO 3166-1 alpha-2: **`PE`**) is a **base country anchor**. It carries the personal data protection law ([[PE-LEY-29733]]), its 2024 regulation ([[PE-DS-016-2024-JUS]]), the National Authority for Personal Data Protection ([[PE-ANPD]]), the Digital Government Law ([[PE-DL-1412]]) and the digital government governing body ([[PE-SGD]]), read on gob.pe and in the texts of the two laws.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The 2024 regulation's own text, the regulation of the Digital Government Law (Decreto Supremo 029-2021-PCM), the National Digital Security Centre and the Peruvian open data portal were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
