---
id: TG
type: country
name: "Togo"
alternative_names:
  - "Togolese Republic"
  - "République togolaise"
description: >
  Country anchor entity for Togo. A base anchor: it exists because the Atlas
  models the sourced national entities listed in its index, and it carries
  no more than that.

level: national
country: TG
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
  - TG-LOI-2019-014
  - TG-IPDCP
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Togolese Republic (Togo) among the 55 Member States, with 'Date of joining the OAU or AU': 25 May 1963."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ECOWAS
    source: fact
    evidence: "The ECOWAS Commission's Member States page (read directly 2026-12-03) lists the ECOWAS Member States as Benin, Cabo Verde, Côte d’Ivoire, Ghana, Guinea, Guinea Bissau, Liberia, Nigeria, Senegal, Sierra Leone, The Gambia and Togo. Togo is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Togo' with 'Date of Admission: 20-09-1960'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1960-09-20
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of TOGO' with 'Member since 1997' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Togo' with 'Date of Admission: 20-09-1960'."
  - title: "Journal officiel de la République togolaise, 64e année, n° 26 ter (numéro spécial) du 29 octobre 2019 — loi n° 2019-014 (copie hébergée par l'AFAPDP)"
    url: "https://www.afapdp.org/wp-content/uploads/2020/02/TOGO-JOS_29_10_2019-64E-ANNEE-N%C2%B026-TER.pdf"
    publisher: "République togolaise (copy hosted by the Association francophone des autorités de protection des données personnelles)"
    accessed: "2026-10-11"
---

# Togo

## Description

Togo (ISO 3166-1 alpha-2: **`TG`**) is a **base country anchor**. It carries the 2019 data-protection law ([[TG-LOI-2019-014]]) and the Instance it creates ([[TG-IPDCP]]), read in the Journal officiel through a copy hosted by the AFAPDP.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
