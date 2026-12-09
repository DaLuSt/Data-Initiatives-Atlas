---
id: ES-ESTRATEGIA-SALUD-DIGITAL-SNS
type: strategy
name: "Estrategia de Salud Digital del Sistema Nacional de Salud"
name_en: "Digital Health Strategy of the National Health System"
alternative_names:
  - "Estrategia de Salud Digital del SNS"
  - "Digital Health Strategy of the National Health System"
description: >
  Spain's strategy for the digital transformation of the National Health System (SNS), prepared by the Ministry of
  Health's General Secretariat for Digital Health, Information and Innovation, agreed in the Digital Health Commission
  on 18 October 2021 and approved by the Interterritorial Council of the SNS in plenary on 2 December 2021. It runs
  from 2021 to 2026, tied to the EU recovery funds, and is built on four components: people, value processes, data
  and innovation. Its data objective includes creating a National Health Data Space and a Data Office in the Ministry.

level: national
country: ES
region: EU

status: active
confidence: high
coverage: medium
verification: primary-source

start_date: 2021-12-02
end_date: null
last_verified: "2026-12-09"
previous_version: null
successor: null

domains:
  - DOMAIN-HEALTH
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - ES
  - ES-ENDS
  - ES-ODSNS
relationships:
  - type: applies-in
    target: ES
    source: fact
    evidence: "Read directly in the strategy's own PDF on sanidad.gob.es (62 pages, dated 2 December 2021, read 2026-12-09): 'aprobada por el Consejo Interterritorial del SNS en su reunión plenaria del 2 de diciembre', it 'recoge el marco de trabajo de todas las administraciones y organizaciones que integran el SNS'. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 2021-12-02
    valid_until: null

sources:
  - title: "Estrategia de Salud Digital — Sistema Nacional de Salud (2 de diciembre de 2021)"
    url: "https://www.sanidad.gob.es/areas/saludDigital/doc/Estrategia_de_Salud_Digital_del_SNS.pdf"
    publisher: "Ministerio de Sanidad, Secretaría General de Salud Digital, Información e Innovación para el SNS"
    accessed: "2026-12-09"
---

# Estrategia de Salud Digital del Sistema Nacional de Salud

## Description

Read in full on the Ministry of Health's site (`sanidad.gob.es`, 62-page PDF dated 2 December 2021) on 2026-12-09.

- **Adoption:** agreed in the Comisión de Salud Digital on **18 October 2021** and approved by the Consejo
  Interterritorial del SNS (the conference of the national and regional health authorities) in plenary on
  **2 December 2021**. It is described as "un instrumento de trabajo vivo y dinámico" to be revised periodically in
  the Digital Health Commission and, where needed, the Interterritorial Council.
- **Period:** "se desarrollará en el período temporal de 2021 a 2026", tied to the REACT-EU and Recovery and
  Resilience Facility funds. No end day is given, so `end_date` is left empty.
- **Structure:** four components that the objectives are built on: people and health, value processes, data, and
  innovation in the health sciences.
- **Data:** one of its aims is to "adoptar políticas de gestión y gobierno de los datos que permitan disponer de una
  información interoperable y de calidad y crear un Espacio Nacional de Datos de Salud" ([[ES-ENDS]]); its risk table
  lists "Constituir la Oficina del Dato del Ministerio de Sanidad" ([[ES-ODSNS]]) as a preventive measure.

## Relationships

[[ES-ENDS]] `implements` this strategy (the strategy names the data space as one of its aims) and [[ES-ODSNS]] is
`related-to` it (the strategy plans a Data Office; the Office's legal basis, Real Decreto 718/2024, is recorded on
[[ES-ODSNS]], and no page read says it was set up to carry out this strategy).

## Not researched

The strategy's action plans and financing tables; any review or successor strategy after 2026; the Interterritorial
Council and the Digital Health Commission, which are not in the Atlas.
