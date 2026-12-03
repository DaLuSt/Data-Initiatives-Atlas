---
id: INTL-CAN
type: organisation
name: "Andean Community (Comunidad Andina, CAN)"
alternative_names:
  - "Comunidad Andina"
  - "CAN"
  - "Andean Community of Nations"
description: >
  The South American integration organisation of Bolivia, Colombia, Ecuador and Peru, which describes itself as working for the
  quality of life of 116 million Andean citizens. Its process began on 26 May 1969 with the signing of the Cartagena Agreement,
  then known as the Andean Pact; its institutions form the Andean Integration System (SAI), and its executive and technical
  organ is the General Secretariat in Lima. Its statistics function harmonises concepts, methodologies, classifications and
  standards across the member states. Known here from its own site, including two of its Commission's Decisions: on
  telecommunications users' rights with a personal data chapter (Decision 897, 2022) and the Community Statistical
  Programme 2026-2030 (Decision 969).

level: regional
country: null
region: null

status: active
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-03"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - INTL-CAN-SG
  - INTL-CAN-STATISTICS
  - INTL-CARTAGENA-AGREEMENT
  - INTL-CAN-DEC-897
  - INTL-CAN-DEC-969
  - BO
  - CO
  - EC
  - PE
relationships:
  - type: governed-by
    target: INTL-CARTAGENA-AGREEMENT
    source: fact
    evidence: "The page La Comunidad Andina (read directly 2026-11-01): since 26 May 1969, 'cuando se suscribió en Colombia, el Acuerdo de Cartagena, Tratado Constitutivo que fija los objetivos de la integración andina, define su sistema institucional y establece sus mecanismos y políticas, se puso en marcha el proceso andino de integración'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: BO
    source: fact
    evidence: "The Andean Community's Países Miembros page (read directly 2026-11-01): 'Países Miembros que conforman la Comunidad Andina (CAN). Bolivia Colombia Ecuador Perú'. Bolivia is one of the four."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: CO
    source: fact
    evidence: "The Andean Community's Países Miembros page (read directly 2026-11-01): 'Países Miembros que conforman la Comunidad Andina (CAN). Bolivia Colombia Ecuador Perú'. Colombia is one of the four."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: EC
    source: fact
    evidence: "The Andean Community's Países Miembros page (read directly 2026-11-01): 'Países Miembros que conforman la Comunidad Andina (CAN). Bolivia Colombia Ecuador Perú'. Ecuador is one of the four."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: PE
    source: fact
    evidence: "The Andean Community's Países Miembros page (read directly 2026-11-01): 'Países Miembros que conforman la Comunidad Andina (CAN). Bolivia Colombia Ecuador Perú'. Peru is one of the four."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "La Comunidad Andina"
    url: "https://www.comunidadandina.org/quienes-somos/"
    publisher: "General Secretariat of the Andean Community"
    accessed: "2026-11-01"
  - title: "Países Miembros"
    url: "https://www.comunidadandina.org/quienes-somos/paises-miembros/"
    publisher: "General Secretariat of the Andean Community"
    accessed: "2026-11-01"
  - title: "Secretaría General de la Comunidad Andina"
    url: "https://www.comunidadandina.org/quienes-somos/secretaria-general-de-la-comunidad-andina/"
    publisher: "General Secretariat of the Andean Community"
    accessed: "2026-11-01"
---

# Andean Community (CAN)

> **Created 2026-11-01** (roadmap #545, South America). Four pages of the Community's own site and the text of the Cartagena Agreement were read. `start_date` is empty: the organisation's own page dates the start of the integration process (26 May 1969, the Agreement's signing), and the Community's name dates from a later reform not read here. Its decisions (`Normativa Andina`, the Official Gazette of the Agreement) and its other organs were not read.

**2026-12-03** (roadmap #539, row #265). The Decisions register (Normativa Andina) is served to the page by the site's own API (`/api/normativa/?group=decisiones`, 994 Decisions), with each text as a DOCX file. Some forty Decisions concern statistics, from Decision 115 (1977, a subregional statistical information system) through the Community Statistical Programmes (Decisions 488, 700, 828, 911 and [[INTL-CAN-DEC-969]]) and statistics on information and communication technologies (Decision 691, 2008); others cover data exchange between customs (937, 2024) and migration authorities (936, 2024), and INTERCOM, a platform for exchanging digital foreign-trade documents whose Article 13 requires accredited bodies to protect the personal data exchanged under their national law (929, 2024, read in part). [[INTL-CAN-DEC-897]], on telecommunications users' rights, has a personal data chapter of its own. Andean community law is "de carácter supranacional, de obligatorio cumplimiento y vigente en los cuatro países" (Normativa Andina page).

## Relationships

Governed by [[INTL-CARTAGENA-AGREEMENT]]; executive organ [[INTL-CAN-SG]]; statistics function [[INTL-CAN-STATISTICS]]. Members: [[BO]], [[CO]], [[EC]], [[PE]]. Its Commission's Decisions [[INTL-CAN-DEC-897]] and [[INTL-CAN-DEC-969]] are `related-to` it.
