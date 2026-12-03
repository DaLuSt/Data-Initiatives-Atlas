---
id: BO
type: country
name: "Bolivia (Plurinational State of)"
description: >
  Country anchor entity for Bolivia (Plurinational State of). A base anchor:
  it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: BO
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
  - BO-AGETIC
  - BO-DS-5340
  - BO-AGENDA-DIGITAL-2030
  - UN
relationships:
  - type: member-of
    target: INTL-CAN
    source: fact
    evidence: "The Andean Community's Países Miembros page (read directly 2026-11-01): 'Países Miembros que conforman la Comunidad Andina (CAN). Bolivia Colombia Ecuador Perú'. Bolivia is one of the four."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Bolivia (Plurinational State of)' with 'Date of Admission: 14-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-14
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Bolivia (Plurinational State of)' with 'Date of Admission: 14-11-1945'."
  - title: "Normativa Nacional — AGETIC"
    url: "https://agetic.gob.bo/normativa/normativa-nacional"
    publisher: "AGETIC (Government of Bolivia)"
    accessed: "2026-10-16"
---

# Bolivia (Plurinational State of)

## Description

Bolivia (ISO 3166-1 alpha-2: **`BO`**) is a **base country anchor**. It carries the e-government agency AGETIC ([[BO-AGETIC]]), the decree that created the state's digital platform gob.bo ([[BO-DS-5340]]) and the Agenda Digital 2030 ([[BO-AGENDA-DIGITAL-2030]]), all read on AGETIC's own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). Bolivia's data-protection position and the general telecommunications law (Ley 164 of 2011, cited in the decrees) were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
