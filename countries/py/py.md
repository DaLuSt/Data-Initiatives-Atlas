---
id: PY
type: country
name: "Paraguay"
alternative_names:
  - "Republic of Paraguay"
  - "República del Paraguay"
description: >
  Country anchor entity for Paraguay. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: PY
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
  - PY-MITIC
  - UN
relationships:
  - type: member-of
    target: INTL-MERCOSUR
    source: fact
    evidence: "MERCOSUR's SGT N° 13 minutes of 22 May 2026, read directly (2026-10-23), record the delegations of Argentina, Brazil, Paraguay and Uruguay as members and Bolivia taking part 'de conformidad con lo establecido en la Decisión CMC N° 20/19'. Paraguay is one of the four."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Paraguay' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Paraguay' with 'Date of Admission: 24-10-1945'."
  - title: "Ministerio de Tecnologías de la Información y Comunicación — inicio"
    url: "https://www.mitic.gov.py/"
    publisher: "Ministerio de Tecnologías de la Información y Comunicación (MITIC), Paraguay"
    accessed: "2026-10-11"
---

# Paraguay

## Description

Paraguay (ISO 3166-1 alpha-2: **`PY`**) is a **base country anchor**. It carries the ICT ministry ([[PY-MITIC]]), from its own site. **No data-protection law is recorded**: the general bill is pending in every source seen.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
