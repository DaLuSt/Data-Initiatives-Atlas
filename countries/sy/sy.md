---
id: SY
type: country
name: "Syrian Arab Republic"
alternative_names:
  - "Syria"
description: >
  Country anchor entity for Syrian Arab Republic. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: SY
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
  - SY-PDPA
  - SY-NAITS
  - SY-PERSONAL-DATA-PROTECTION-LAW-2024
  - SY-CYBERCRIME-LAW-2022
  - SY-DIGITAL-SIGNATURE-LAW-2023
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Syrian Arab Republic' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Syria'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'SYRIAN Arab Republic' with 'Member since 1972' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Syrian Arab Republic' with 'Date of Admission: 24-10-1945'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Syrian Arab Republic', M49 code 760, ISO-alpha2 code SY, ISO-alpha3 code SYR."
  - title: "Syrian Arab Republic — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Syria"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Syria' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Syrian Arab Republic

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `SY` and the date of UN admission (1945-10-24) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Syria" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Syrian Arab Republic (ISO 3166-1 alpha-2: **`SY`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Syrian Arab Republic have somewhere to attach. Since 2026-11-30 it carries the Personal Data Protection Law
of 2024 ([[SY-PERSONAL-DATA-PROTECTION-LAW-2024]]) and its Authority ([[SY-PDPA]]), the Cybercrime Law of 2022
([[SY-CYBERCRIME-LAW-2022]]) and the Digital Signature Law of 2023 ([[SY-DIGITAL-SIGNATURE-LAW-2023]]) with the
National Authority for Information Technology Services it establishes ([[SY-NAITS]]), read in Arabic
on the Ministry of Communications and Information Technology's site.
