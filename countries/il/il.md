---
id: IL
type: country
name: "Israel"
alternative_names:
  - "State of Israel"
description: >
  Country anchor entity for Israel. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Since 2026-12-01 it carries its statistics office and
  the Protection of Privacy Law; its index also lists an EU decision about it.

level: national
country: IL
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
  - EU-IL-ADEQUACY
  - IL-CBS
  - IL-PROTECTION-OF-PRIVACY-LAW-1981
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Israel' with 'Date of Admission: 11-05-1949'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1949-05-11
    valid_until: null
  - type: member-of
    target: INTL-UFM
    source: fact
    evidence: "The Union for the Mediterranean's Member States page (ufmsecretariat.org/who-we-are/member-states/, read directly 2026-12-03) lists its 43 Member States, the EU's 27 and 16 of the Southern and Eastern Mediterranean, among them 'Israel'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Israel' with 'Date of Admission: 11-05-1949'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Israel', M49 code 376, ISO-alpha2 code IL, ISO-alpha3 code ISR."
  - title: "Israel — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Israel"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'State of Israel' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Israel

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `IL` and the date of UN admission (1949-05-11) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "State of Israel" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Israel (ISO 3166-1 alpha-2: **`IL`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Israel have somewhere to attach. Since 2026-11-30 it carries the European Commission's adequacy
decision for Israel ([[EU-IL-ADEQUACY]]), read in full on the National Archives mirror; Israel's own government sites
answered 403. Since 2026-12-01 it also carries the Central Bureau of Statistics ([[IL-CBS]], from the UN Statistics
Division's list) and the Protection of Privacy Law, 5741-1981 ([[IL-PROTECTION-OF-PRIVACY-LAW-1981]], from the Knesset's
parliamentary database).
