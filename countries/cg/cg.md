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

sources:
  - title: "Journal officiel de la République du Congo, n° 45 du jeudi 7 novembre 2019 (Loi n° 29-2019)"
    url: "https://www.sgg.cg/JO/2019/congo-jo-2019-45.pdf"
    publisher: "Secrétariat général du Gouvernement, République du Congo"
    accessed: "2026-11-07"
---

# Congo

## Description

Congo (ISO 3166-1 alpha-2: **`CG`**) is a **base country anchor**. It carries the law Loi n° 29-2019 on personal data protection ([[CG-LAW-29-2019]]). The Law's text was read in the Official Journal's PDF on the Government's Secretariat-General site (a text layer, read directly).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
