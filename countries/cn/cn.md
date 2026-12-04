---
id: CN
type: country
name: "China"
description: >
  Country anchor entity for China. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: CN
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-16"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - CN-DSL-2021
  - CN-PIPL-2021
  - UN
relationships:
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-10-23): on 15 June 2001 'the heads of the above six countries adopted a historical decision to establish the Shanghai Cooperation Organisation' (Kazakhstan, China, the Kyrgyz Republic, Russia, Tajikistan and, since 2000, Uzbekistan). China is one of the six founders; the page says there are now ten member states without naming them in the passage read."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'China (the People's Republic of)' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists People's Republic of China with '12-14 Nov 1991' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'People's Republic of China' with year of membership 1986. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Our members — APEC"
    url: "https://www.apec.org/who-we-are/our-members"
    publisher: "APEC Secretariat"
    accessed: "2026-12-03"
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'China (the People's Republic of)' with 'Date of Admission: 24-10-1945'."
  - title: "Data Security Law of the People's Republic of China (English translation)"
    url: "http://www.npc.gov.cn/englishnpc/c2759/c23934/202112/t20211209_385109.html"
    publisher: "National People's Congress of the PRC (English website)"
    accessed: "2026-10-16"
    note: "Read in full as text; an English translation, and only the Chinese text has legal effect."
---

# China

## Description

China (ISO 3166-1 alpha-2: **`CN`**) is a **base country anchor**. It carries the Data Security Law ([[CN-DSL-2021]]), read in full in the NPC's English translation, and the Personal Information Protection Law ([[CN-PIPL-2021]]), known from a Xinhua report on the NPC's English site; the PIPL's own text was not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The authorities (the Cyberspace Administration of China and the sector regulators are named in the Data Security Law only by function), the Cybersecurity Law, the PIPL's text, the regulations on cross-border data transfers and the national data strategies were not read. Hong Kong, Macao and Taiwan are not covered by this anchor. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
