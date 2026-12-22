---
id: CG
type: country
name: "Congo"
description: >
  Country anchor entity for Congo. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: CG
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-07"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - CG-LAW-29-2019
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of the Congo (Congo Republic) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-CEMAC
    source: fact
    evidence: "CEMAC's home page (read directly 2026-12-03): 'États Membres de la CEMAC — Les six pays qui composent la Communauté Économique et Monétaire de l'Afrique Centrale: Cameroun, Centrafrique, Congo, Gabon, Guinée Equatoriale, Tchad'. Congo is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Congo' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-ECCAS
    source: fact
    evidence: "ECCAS's page 'ECCAS in brief' on its own site (www.ceeac-eccas.org/2023/05/28/eccas-in-brief/, read directly 2026-12-03): 'ECCAS is made up of eleven Member States: Angola, Burundi, Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea, the Democratic Republic of Congo, Rwanda, Sao Tome and Principe and Chad.' Congo is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Congo' with 'Date of Admission: 20-09-1960'."
  - title: "Journal officiel de la République du Congo, n° 45 du jeudi 7 novembre 2019 (Loi n° 29-2019)"
    url: "https://www.sgg.cg/JO/2019/congo-jo-2019-45.pdf"
    publisher: "Secrétariat général du Gouvernement, République du Congo"
    accessed: "2026-11-07"
---

# Congo

## Description

Congo (ISO 3166-1 alpha-2: **`CG`**) is a **base country anchor**. It carries the law Loi n° 29-2019 on personal data protection ([[CG-LAW-29-2019]]), the law of 2025 that creates its data protection commission ([[CG-LOI-5-2025]]) and the commission itself ([[CG-CNPD]]). The Law's text was read in the Official Journal's PDF on the Government's Secretariat-General site (a text layer, read directly).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
