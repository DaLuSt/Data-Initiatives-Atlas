---
id: IR
type: country
name: "Iran (Islamic Republic of)"
alternative_names:
  - "Islamic Republic of Iran"
  - "Iran"
description: >
  Country anchor entity for Iran (Islamic Republic of). A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. It carries no national entities yet.

level: national
country: IR
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Iran (Islamic Republic of)' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-12-03): 'Today, the SCO comprises: — 10 member states – the Republic of Belarus, the Republic of India, the Islamic Republic of Iran, the Republic of Kazakhstan, the People’s Republic of China, the Kyrgyz Republic, the Islamic Republic of Pakistan, the Russian Federation, the Republic of Tajikistan, and the Republic of Uzbekistan'. Iran is a member state."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Islamic Republic of IRAN' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Iran (Islamic Republic of)' with 'Date of Admission: 24-10-1945'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Iran (Islamic Republic of)', M49 code 364, ISO-alpha2 code IR, ISO-alpha3 code IRN."
  - title: "Iran (Islamic Republic of) — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Iran"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Islamic Republic of Iran' and 'Iran' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Iran (Islamic Republic of)

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `IR` and the date of UN admission (1945-10-24) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Islamic Republic of Iran" and "Iran" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Iran (Islamic Republic of) (ISO 3166-1 alpha-2: **`IR`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Iran (Islamic Republic of) have somewhere to attach. No national legislation, body or initiative has been sourced
yet; the country-group roadmap issues record what was tried.
