---
id: GT
type: country
name: "Guatemala"
description: >
  Country anchor entity for Guatemala. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: GT
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-08"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - GT-LEY-ACCESO-INFO-57-2008
  - GT-LEY-GENERAL-TELECOM-94-96
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Guatemala' with 'Date of Admission: 21-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-21
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Guatemala' with 'Date of Admission: 21-11-1945'."
  - title: "Decreto Número 57-2008, Ley de Acceso a la Información Pública (text on the Government's Instituto de Previsión site)"
    url: "https://idpp.gob.gt/images/Biblioteca-virtual/Leyes_y_Reglamentos/LEY%20DE%20ACCESO%20A%20LA%20INFORMACION%20PUBLICA%20DECRETO%2057-2008.pdf"
    publisher: "Congreso de la República de Guatemala (copy hosted by a government body, idpp.gob.gt)"
    accessed: "2026-11-08"
---

# Guatemala

## Description

Guatemala (ISO 3166-1 alpha-2: **`GT`**) is a **base country anchor**. It carries the law Decreto 57-2008, Ley de Acceso a la Información Pública ([[GT-LEY-ACCESO-INFO-57-2008]]), whose Chapter VI ('Hábeas data') is the data protection regime this pass found, and the General Telecommunications Law ([[GT-LEY-GENERAL-TELECOM-94-96]]). Its text was read directly (a text-layer PDF). No general data protection law was found: search results describe bills as pending for years.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
