---
id: FM
type: country
name: "Micronesia (Federated States of)"
description: >
  Country anchor entity for Micronesia (Federated States of). A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: FM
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
  - FM-FSMTC
  - FM-FSMTC-ACT-1981
  - UN
relationships:
  - type: member-of
    target: INTL-PIF
    source: fact
    evidence: "The Forum's 'About us' page (read directly 2026-10-23): 'Founded in 1971, it comprises 18 members: Australia, Cook Islands, Federated States of Micronesia, Fiji, French Polynesia, Kiribati, Naoero, New Caledonia, New Zealand, Niue, Palau, Papua New Guinea, Republic of Marshall Islands, Samoa, Solomon Islands, Tonga, Tuvalu, and Vanuatu.' Federated States of Micronesia is one of them. (Edge added 2026-12-03, when the country had an anchor; the page, re-read that day, still says '18 members'.)"
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-12-03) lists its 27 members: American Samoa, Australia, Cook Islands, Federated States of Micronesia, Fiji, France, French Polynesia, Guam, Kiribati, Marshall Islands, Naoero, New Caledonia, New Zealand, Niue, Northern Mariana Islands, Palau, Papua New Guinea, Pitcairn Islands, Samoa, Solomon Islands, Tokelau, Tonga, Tuvalu, United Kingdom, United States of America, Vanuatu and Wallis and Futuna. Federated States of Micronesia is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Micronesia (Federated States of)' with 'Date of Admission: 17-09-1991'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1991-09-17
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Federated States of Micronesia' with year of membership 1990. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Micronesia (Federated States of)' with 'Date of Admission: 17-09-1991'."
  - title: "FSM Code, Title 21, Chapter 2: FSM Telecommunications Corporation (fsmlaw.org)"
    url: "https://fsmlaw.org/fsm/code/title21/T21_Ch2_2014.html"
    publisher: "FSM Law (fsmlaw.org), Federated States of Micronesia"
    accessed: "2026-11-07"
---

# Micronesia (Federated States of)

## Description

Micronesia (Federated States of) (ISO 3166-1 alpha-2: **`FM`**) is a **base country anchor**. It carries the telecommunications regulator ([[FM-FSMTC]]) and the law FSM Telecommunications Corporation Act of 1981 ([[FM-FSMTC-ACT-1981]]), from the regulator's own site; the law's text was not opened. The FSM Code's Title 21 chapters 1 and 2 were read through a fetch tool that returns a model's summary of the page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
