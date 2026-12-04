---
id: MM
type: country
name: "Myanmar"
alternative_names:
  - "Republic of the Union of Myanmar"
description: >
  Country anchor entity for Myanmar. A base anchor created on 2026-11-29 so that every UN member state has an
  anchor; its name, ISO 3166 code and date of UN admission were verified on 2026-11-30 against the UN's own
  member-state list and the UN Statistics Division's M49 table. Its national entities are listed in its index.

level: national
country: MM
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
  - MM-TELECOMMUNICATIONS-LAW-2013
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-11-30, lists 'Myanmar' with 'Date of Admission: 19-04-1948'. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: 1948-04-19
    valid_until: null
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "ASEAN Secretariat, The ASEAN Charter (publication of January 2008 on asean.org, read directly 2026-12-03), inside cover: 'The Association of Southeast Asian Nations (ASEAN) was established on 8 August 1967. The Member States of the Association are Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, Philippines, Singapore, Thailand and Viet Nam.' Myanmar is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-BIMSTEC
    source: fact
    evidence: "The BIMSTEC Charter (signed scan on bimstec.org, page 1 read 2026-12-03), preamble: 'We, the peoples of the Member States ... represented by the Heads of State or Government of the People’s Republic of Bangladesh, Kingdom of Bhutan, the Republic of India, the Republic of the Union of Myanmar, Nepal, the Democratic Socialist Republic of Sri Lanka, and the Kingdom of Thailand'. Myanmar is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Myanmar' with year of membership 1973. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-11-30"
    note: "Read directly: lists 'Myanmar' with 'Date of Admission: 19-04-1948'."
  - title: "Standard country or area codes for statistical use (M49) — Overview"
    url: "https://unstats.un.org/unsd/methodology/m49/overview/"
    publisher: "United Nations Statistics Division"
    accessed: "2026-11-30"
    note: "Read directly: 'Myanmar', M49 code 104, ISO-alpha2 code MM, ISO-alpha3 code MMR."
  - title: "Myanmar — Wikipedia"
    url: "https://en.wikipedia.org/wiki/Myanmar"
    publisher: "Wikipedia"
    accessed: "2026-11-29"
    note: "Read directly 2026-11-29. A secondary source: only 'Republic of the Union of Myanmar' in alternative_names rests on it; the name, code and admission date come from the two UN sources above."
---

# Myanmar

> **Base anchor, verified against UN sources** (created 2026-11-29 from Wikipedia on the owner's instruction,
> roadmap #451; verified 2026-11-30). The name, the ISO 3166 code `MM` and the date of UN admission (1948-04-19) were
> read on the UN's member-state list and the UN Statistics Division's M49 table.
> "Republic of the Union of Myanmar" in `alternative_names` still rests on the country's English Wikipedia article, a secondary source.

## Description

Myanmar (ISO 3166-1 alpha-2: **`MM`**) is a United Nations member state and a **base country anchor**: it exists so
that entities scoped to Myanmar have somewhere to attach. Since 2026-11-29 it carries the Telecommunications Law, 2013
([[MM-TELECOMMUNICATIONS-LAW-2013]]), read in Burmese on the Posts and Telecommunications Department's site.
