---
id: AE
type: country
name: "United Arab Emirates"
alternative_names:
  - "UAE"
description: >
  Country anchor entity for United Arab Emirates. A base anchor: it exists
  because the Atlas models the sourced national entities listed in its
  index, and it carries no more than that.

level: national
country: AE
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
  - AE-PDPL-45-2021
  - AE-DECREE-LAW-44-2021
  - AE-DATA-OFFICE
  - AE-TDRA
  - AE-TELECOM-LAW-3-2003
  - AE-TDRA-OPEN-DATA-POLICY
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'United Arab Emirates' with 'Date of Admission: 09-12-1971'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1971-12-09
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'State of The UNITED ARAB EMIRATES' with 'Member since 1972' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'United Arab Emirates' with 'Date of Admission: 09-12-1971'."
  - title: "Data protection laws — The Official Portal of the UAE Government"
    url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws"
    publisher: "UAE Government (u.ae)"
    accessed: "2026-10-11"
---

# United Arab Emirates

## Description

United Arab Emirates (ISO 3166-1 alpha-2: **`AE`**) is a **base country anchor**. It carries the federal personal-data law ([[AE-PDPL-45-2021]]), the decree-law that set up the regulator ([[AE-DECREE-LAW-44-2021]]) and the UAE Data Office ([[AE-DATA-OFFICE]]), all from the UAE Government's portal. Free-zone regimes (DIFC, ADGM) and Emirate-level laws such as the Dubai Data Law are not recorded.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
