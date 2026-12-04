---
id: TJ
type: country
name: "Tajikistan"
alternative_names:
  - "Republic of Tajikistan"
description: >
  Country anchor entity for Tajikistan. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Since 2026-12-01 it carries its statistics agency and
  the Law on State Statistics.

level: national
country: TJ
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UN
  - TJ-STAT
  - TJ-LAW-588-2010
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Tajikistan' with 'Date of Admission: 02-03-1992'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1992-03-02
    valid_until: null
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-12-03): 'Today, the SCO comprises: — 10 member states – the Republic of Belarus, the Republic of India, the Islamic Republic of Iran, the Republic of Kazakhstan, the People’s Republic of China, the Kyrgyz Republic, the Islamic Republic of Pakistan, the Russian Federation, the Republic of Tajikistan, and the Republic of Uzbekistan'. Tajikistan (a founder) is a member state."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of TAJIKISTAN' with 'Member since 1992' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Tajikistan' with year of membership 1998. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Tajikistan' with 'Date of Admission: 02-03-1992'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Tajikistan', M49 code 762, ISO-alpha2 code TJ, ISO-alpha3 code TJK."
  - title: "Tajikistan — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Tajikistan"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Republic of Tajikistan' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Tajikistan

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `TJ` and the date of UN admission (1992-03-02) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Republic of Tajikistan" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Tajikistan (ISO 3166-1 alpha-2: **`TJ`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Tajikistan have somewhere to attach. Since 2026-12-01 it carries the Agency on Statistics under
the President ([[TJ-STAT]]) and the Law on State Statistics of 2010 ([[TJ-LAW-588-2010]]), read on the Agency's site.
