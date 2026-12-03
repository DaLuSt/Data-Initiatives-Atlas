---
id: CI
type: country
name: "Côte d'Ivoire"
description: >
  Country anchor entity for Côte d'Ivoire. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: CI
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
  - CI-ARTCI
  - CI-LOI-2013-450
  - CI-LOI-2013-451
  - CI-LOI-2017-803
  - CI-LOI-2024-352
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Côte d’Ivoire (Côte d’Ivoire) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Côte d’Ivoire is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Côte D'Ivoire' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of COTE D'IVOIRE' with 'Member since 2001' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Côte D'Ivoire' with 'Date of Admission: 20-09-1960'."
  - title: "A propos de l'ARTCI"
    url: "https://artci.ci/a-propos-de-lartci/"
    publisher: "Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire"
    accessed: "2026-10-16"
---

# Côte d'Ivoire

## Description

Côte d'Ivoire (ISO 3166-1 alpha-2: **`CI`**) is a **base country anchor**. It carries the telecommunications and ICT regulator, which is also the personal data protection authority ([[CI-ARTCI]]), and four laws named on its own list of laws: the personal data protection law ([[CI-LOI-2013-450]]), the cybercrime law ([[CI-LOI-2013-451]]), the information society orientation law ([[CI-LOI-2017-803]]) and the electronic communications law of 2024 ([[CI-LOI-2024-352]]). None of the texts was read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The laws' texts, the decrees and orders on the regulator's lists, the separate data protection authority's site (autoritedeprotection.ci, linked from the regulator's page, was not read), the electronic transactions law and national digital strategies were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
