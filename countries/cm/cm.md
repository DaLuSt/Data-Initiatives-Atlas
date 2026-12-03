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

sources:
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
