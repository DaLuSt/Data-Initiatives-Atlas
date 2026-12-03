---
id: TD
type: country
name: "Chad"
description: >
  Country anchor entity for Chad. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: TD
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-06"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - TD-ARCEP
  - TD-LOI-007-2015
  - TD-LOI-013-2014
  - TD-ANSICE
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Chad (Chad) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-CEMAC
    source: fact
    evidence: "CEMAC's home page (read directly 2026-12-03): 'États Membres de la CEMAC — Les six pays qui composent la Communauté Économique et Monétaire de l'Afrique Centrale: Cameroun, Centrafrique, Congo, Gabon, Guinée Equatoriale, Tchad'. Tchad is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Chad' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-ECCAS
    source: fact
    evidence: "ECCAS's page 'ECCAS in brief' on its own site (www.ceeac-eccas.org/2023/05/28/eccas-in-brief/, read directly 2026-12-03): 'ECCAS is made up of eleven Member States: Angola, Burundi, Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea, the Democratic Republic of Congo, Rwanda, Sao Tome and Principe and Chad.' Chad is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of CHAD' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Chad' with 'Date of Admission: 20-09-1960'."
  - title: "ARCEP Tchad, page d'accueil"
    url: "https://www.arcep.td"
    publisher: "ARCEP (Autorité de Régulation des Communications Électroniques et des Postes), Chad"
    accessed: "2026-11-06"
---

# Chad

## Description

Chad (ISO 3166-1 alpha-2: **`TD`**) is a **base country anchor**. It carries the telecommunications regulator ([[TD-ARCEP]]) and the law Loi n° 007/PR/2015 on personal data protection ([[TD-LOI-007-2015]]), from the regulator's own site; the law's text was not opened. The regulator's pages were read through a fetch tool that returns a model's summary; the data protection Law is a scanned PDF whose pages 1, 3, 17 and 33 were read as images.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
