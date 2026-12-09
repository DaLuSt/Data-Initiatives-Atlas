---
id: ES-ODSNS
type: organisation
name: "Oficina del Dato del Sistema Nacional de Salud"
alternative_names:
  - "ODSNS"
  - "SNS Data Office"
  - "Oficina del Dato del SNS"
description: >
  The governance, management and coordination structure for health data that the Spanish Ministry of Health says has been created for the National Health
  System. Real Decreto 718/2024 on the Ministry of Health's structure names an "Oficina del Dato Sanitario" as the
  technical unit through which the General Secretariat for Digital Health governs and manages health data.

level: national
country: ES
region: null

status: active
organisation_role: advisory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-04"
previous_version: null
successor: null

domains:
  - DOMAIN-HEALTH
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - ES-ESTRATEGIA-SALUD-DIGITAL-SNS
  - ES
  - ES-ENDS
relationships:
  - type: related-to
    target: ES-ESTRATEGIA-SALUD-DIGITAL-SNS
    source: fact
    evidence: "Read directly in the Estrategia de Salud Digital del SNS (sanidad.gob.es PDF, 2 December 2021, read 2026-12-09): its risk table lists 'Constituir la Oficina del Dato del Ministerio de Sanidad' as a preventive measure. Medium: the strategy plans a data office; no page read says the Office was created to carry out the strategy (its legal basis is Real Decreto 718/2024, recorded above)."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: part-of
    target: ES
    source: fact
    evidence: "The Ministry of Health's page (read directly 2026-11-01) presents the Oficina del Dato del SNS as part of the National Health System's data governance: 'se ha creado la Oficina del Dato del SNS (ODSNS) como estructura de gobernanza, gestión y coordinación del dato sanitario'. Which body it sits in was not stated, so medium confidence."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: related-to
    target: ES-ENDS
    source: fact
    evidence: "The same sentence follows the one on the National Health Data Space under development."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Real Decreto 718/2024, de 23 de julio, por el que se desarrolla la estructura orgánica básica del Ministerio de Sanidad (consolidated text, BOE-A-2024-15213)"
    url: "https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/BOE-A-2024-15213/texto"
    publisher: "Boletín Oficial del Estado (BOE), open-data API"
    accessed: "2026-12-04"
    note: "Read directly: Article 3(3)(c) and (e) name the Oficina del Dato Sanitario; the metadata give publication 24 July 2024 and entry into force 25 July 2024. Real Decreto 735/2020, the structure it repealed, was searched and does not name the office."
  - title: "Ministerio de Sanidad — Salud Digital: Quiénes somos"
    url: "https://www.sanidad.gob.es/areas/saludDigital/home.htm"
    publisher: "Ministerio de Sanidad (Spain)"
    accessed: "2026-11-01"
---

# Oficina del Dato del SNS (ODSNS)

> **Created 2026-11-01** (roadmap #460) from one sentence of the Ministry's page. **Re-checked 2026-12-04:** the
> Ministry's structure decree, read in the BOE, names the office and places it under the General Secretariat for
> Digital Health (below). Its members and a creating date are still not read.

## What the page says

"se ha creado la Oficina del Dato del SNS (ODSNS) como estructura de gobernanza, gestión y coordinación del dato sanitario." The page also names the SNS Digital Health Strategy, the SNS Artificial Intelligence Strategy and the SNS Cybersecurity Strategy as the common framework, and the Individual Health Card, the SNS Digital Clinical Record and the SNS e-prescription as the shared tools; none of those is modelled.

## Its legal basis (read 2026-12-04)

Real Decreto 718/2024 of 23 July 2024, which sets out the Ministry of Health's basic structure (BOE-A-2024-15213, in
force 25 July 2024, read in its consolidated text through the BOE's open-data API), gives the **Secretaría General de
Salud Digital, Información e Innovación del Sistema Nacional de Salud** these functions in Article 3(3):

- (c) "Realizar las actuaciones necesarias para la gobernanza y gestión del dato sanitario, aplicando los acuerdos
  adoptados en el marco del Consejo Interterritorial del Sistema Nacional Salud, a través de la Oficina del Dato
  Sanitario como unidad técnica y en colaboración con el resto de organismos competentes."
- (e) the collection and dissemination of the National Health System's information "a través de la Oficina del Dato
  Sanitario".

The decree calls it the "Oficina del Dato Sanitario"; the Ministry's page calls it the "Oficina del Dato del SNS
(ODSNS)". Both describe the unit for governing and managing health data, but no source read says they are the same
name for one unit, so the decree's name is not added as an alias. Real Decreto 735/2020, the structure the 2024 decree
repealed, does not name the office. The decree does not say "se crea", so `start_date` stays empty. The General
Secretariat itself has no entity.

## Relationships

`part-of` Spain (medium); `related-to` [[ES-ENDS]] (medium).

## Sources

Listed in frontmatter, read directly.
