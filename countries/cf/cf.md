---
id: CF
type: country
name: "Central African Republic"
description: >
  Country anchor entity for Central African Republic. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: CF
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
  - CF-ARCEP
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Central African Republic' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Central African Republic (Central African Republic) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-CEMAC
    source: fact
    evidence: "CEMAC's home page (read directly 2026-12-03): 'États Membres de la CEMAC — Les six pays qui composent la Communauté Économique et Monétaire de l'Afrique Centrale: Cameroun, Centrafrique, Congo, Gabon, Guinée Equatoriale, Tchad'. Centrafrique is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECCAS
    source: fact
    evidence: "ECCAS's page 'ECCAS in brief' on its own site (www.ceeac-eccas.org/2023/05/28/eccas-in-brief/, read directly 2026-12-03): 'ECCAS is made up of eleven Member States: Angola, Burundi, Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea, the Democratic Republic of Congo, Rwanda, Sao Tome and Principe and Chad.' The Central African Republic is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Central African Republic' with 'Date of Admission: 20-09-1960'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Central African Republic', M49 code 140, ISO-alpha2 code CF, ISO-alpha3 code CAF."
---

# Central African Republic

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `CF` and the date of UN admission (1960-09-20) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.

## Description

Central African Republic (ISO 3166-1 alpha-2: **`CF`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Central African Republic have somewhere to attach. Since 2026-11-29 it carries the electronic-communications regulator ([[CF-ARCEP]]), known only from its own
holding page.
