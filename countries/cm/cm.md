---
id: CM
type: country
name: "Cameroon"
description: >
  Country anchor entity for Cameroon. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: CM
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
  - CM-ANTIC
  - CM-LOI-2010-012
  - CM-LOI-2023-009
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Cameroon (Cameroon) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-CEMAC
    source: fact
    evidence: "CEMAC's home page (read directly 2026-10-23): 'Les six pays qui composent la Communauté Économique et Monétaire de l'Afrique Centrale: Cameroun, Centrafrique, Congo, Gabon, Guinée Equatoriale, Tchad'. Cameroon is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Cameroon' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-ECCAS
    source: fact
    evidence: "ECCAS's page 'ECCAS in brief' on its own site (www.ceeac-eccas.org/2023/05/28/eccas-in-brief/, read directly 2026-12-03): 'ECCAS is made up of eleven Member States: Angola, Burundi, Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea, the Democratic Republic of Congo, Rwanda, Sao Tome and Principe and Chad.' Cameroon is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of CAMEROON' with 'Member since 1974' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Cameroon' with 'Date of Admission: 20-09-1960'."
  - title: "Présentation de l'Agence — ANTIC"
    url: "https://www.antic.cm/index.php/fr/l-agence/presentation.html"
    publisher: "Agence Nationale des Technologies de l'Information et de la Communication (Cameroun)"
    accessed: "2026-10-16"
---

# Cameroon

## Description

Cameroon (ISO 3166-1 alpha-2: **`CM`**) is a **base country anchor**. It carries the National Agency for Information and Communication Technologies ([[CM-ANTIC]]) and two laws named on the Agency's own pages: the cybersecurity and cybercrime law of 2010 ([[CM-LOI-2010-012]]) and the 2023 charter on the protection of children online ([[CM-LOI-2023-009]]).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The laws' own texts, the electronic communications law (2010/013), the telecommunications regulator, and any personal data protection law were not read: the Agency's list of sector texts, as read, names no general data protection law. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
