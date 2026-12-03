---
id: MZ
type: country
name: "Mozambique"
description: >
  Country anchor entity for Mozambique. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: MZ
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - MZ-INCM
  - MZ-TELECOM-LAW-4-2016
  - MZ-CYBERSECURITY-LAW-13-2026
  - UN
relationships:
  - type: member-of
    target: INTL-AU
    source: fact
    evidence: "The African Union's Member States page (country profiles, read directly 2026-12-03) lists Republic of Mozambique (Mozambique) among the 55 Member States, with 'Date of joining the OAU or AU': 18 July 1975."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SADC
    source: fact
    evidence: "sadc.int's Member States page (read directly 2026-12-03): SADC 'is a Regional Economic Community comprising 16 Member States; Angola, Botswana, Comoros, Democratic Republic of Congo, Eswatini, Lesotho, Madagascar, Malawi, Mauritius, Mozambique, Namibia, Seychelles, South Africa, United Republic of Tanzania, Zambia and Zimbabwe'. Mozambique is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Mozambique' with 'Date of Admission: 16-09-1975'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1975-09-16
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of MOZAMBIQUE' with 'Member since 1994' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Mozambique' with 'Date of Admission: 16-09-1975'."
  - title: "INCM - Autoridade Reguladora das Comunicações, home page"
    url: "https://www.incm.gov.mz"
    publisher: "INCM (Instituto Nacional das Comunicações de Moçambique)"
    accessed: "2026-11-01"
---

# Mozambique

## Description

Mozambique (ISO 3166-1 alpha-2: **`MZ`**) is a **base country anchor**. It carries the telecommunications regulator ([[MZ-INCM]]) and the law Telecommunications Law (Lei n.º 4/2016) ([[MZ-TELECOM-LAW-4-2016]]), from the regulator's own site; the law's text was not opened. Everything here comes from the regulator's own site, which was read through a fetch tool that returns a model's summary of the page; none of the instruments' texts was opened.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
