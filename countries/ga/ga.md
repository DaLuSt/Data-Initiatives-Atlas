---
id: GA
type: country
name: "Gabon"
alternative_names:
  - "Gabonese Republic"
  - "République gabonaise"
description: >
  Country anchor entity for Gabon. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: GA
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - GA-LOI-025-2023
  - GA-APDPVP
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Gabonese Republic (Gabon) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-CEMAC
    source: fact
    evidence: "CEMAC's home page (read directly 2026-10-23): 'Les six pays qui composent la Communauté Économique et Monétaire de l'Afrique Centrale: Cameroun, Centrafrique, Congo, Gabon, Guinée Equatoriale, Tchad'. Gabon is one of them."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Journal officiel de la République gabonaise, n° 218 Bis du 15 juillet 2023 — loi n° 025/2023 du 12 juillet 2023 (copie hébergée par l'AFAPDP)"
    url: "https://www.afapdp.org/wp-content/uploads/2023/12/Gabon-Loi-025-2023-du-12-juillet-2023-portant-modification-de-la-loi-001-2011-du-25-septembre-relative-a-la-protection-des-donnees-a-caractere-personnel.pdf"
    publisher: "République gabonaise (copy hosted by the Association francophone des autorités de protection des données personnelles)"
    accessed: "2026-10-11"
---

# Gabon

## Description

Gabon (ISO 3166-1 alpha-2: **`GA`**) is a **base country anchor**. It carries the 2023 data-protection law ([[GA-LOI-025-2023]]) and the authority it creates ([[GA-APDPVP]]), read in the Journal officiel through a copy hosted by the AFAPDP.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
