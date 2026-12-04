---
id: UZ
type: country
name: "Uzbekistan"
alternative_names:
  - "Republic of Uzbekistan"
description: >
  Country anchor entity for Uzbekistan. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: UZ
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-09"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - UZ-ZRU-547
  - UZ-SPC
  - UN
relationships:
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-10-23): on 15 June 2001 'the heads of the above six countries adopted a historical decision to establish the Shanghai Cooperation Organisation' (Kazakhstan, China, the Kyrgyz Republic, Russia, Tajikistan and, since 2000, Uzbekistan). Uzbekistan is one of the six founders; the page says there are now ten member states without naming them in the passage read."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Uzbekistan' with 'Date of Admission: 02-03-1992'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1992-03-02
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of UZBEKISTAN' with 'Member since 1996' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Uzbekistan' with year of membership 1995. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Uzbekistan' with 'Date of Admission: 02-03-1992'."
  - title: "Шахсга доир маълумотлар тўғрисида (Law of the Republic of Uzbekistan No. ЎРҚ-547 of 2 July 2019, On personal data)"
    url: "https://lex.uz/docs/4396419"
    publisher: "Lex.uz (National Database of Legislation of the Republic of Uzbekistan)"
    accessed: "2026-10-09"
---

# Uzbekistan

## Description

Uzbekistan (ISO 3166-1 alpha-2: **`UZ`**) is a **base country anchor**. It is here because the Atlas models Uzbekistan's law on personal data and the state body it names as authorised.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
