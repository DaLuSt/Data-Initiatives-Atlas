---
id: SV
type: country
name: "El Salvador"
description: >
  Country anchor entity for El Salvador. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: SV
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
  - SV-ACE
  - SV-LEY-PDP-2024
  - SV-LEY-CIBERSEGURIDAD-2024
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'El Salvador' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'El Salvador' with 'Date of Admission: 24-10-1945'."
  - title: "Diario Oficial, Tomo 445, núm. 219, 15 de noviembre de 2024: Decreto No. 144, Ley para la Protección de Datos Personales (copy of the issue held by the Ministry of Finance transparency portal)"
    url: "https://transparencia.mh.gob.sv/downloads/pdf/700-UAIP-LY-2024-14993.pdf"
    publisher: "Diario Oficial (Imprenta Nacional), El Salvador; copy on the Ministry of Finance transparency portal"
    accessed: "2026-11-08"
---

# El Salvador

## Description

El Salvador (ISO 3166-1 alpha-2: **`SV`**) is a **base country anchor**. It carries the personal data protection law, the Ley para la Protección de Datos Personales (Decreto No. 144) ([[SV-LEY-PDP-2024]]), the State Cybersecurity Agency it names ([[SV-ACE]]) and the Cybersecurity Law it relies on ([[SV-LEY-CIBERSEGURIDAD-2024]]). The personal data Law was read from page images of the Diario Oficial issue (a scanned PDF with no text layer; pages 1, 2, 4 to 7, 24, 34, 35, 39 and 40 of 40 were opened).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
