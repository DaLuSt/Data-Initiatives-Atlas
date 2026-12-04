---
id: JP
type: country
name: "Japan"
description: >
  Country anchor entity for Japan. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: JP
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
  - JP-PPC
  - JP-APPI
  - JP-APPI-TRIENNIAL-REVIEW-2026
  - JP-DIGITAL-AGENCY
  - JP-MYNUMBER-ACT
  - UN
relationships:
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists Japan as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Japan' with 'Date of Admission: 18-12-1956'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1956-12-18
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Japan with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Japan' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Japan' with 'Date of Admission: 18-12-1956'."
  - title: "Roles and Responsibilities — Personal Information Protection Commission"
    url: "https://www.ppc.go.jp/en/aboutus/roles/"
    publisher: "Personal Information Protection Commission (Japan)"
    accessed: "2026-10-16"
---

# Japan

## Description

Japan (ISO 3166-1 alpha-2: **`JP`**) is a **base country anchor**. It carries the Personal Information Protection Commission ([[JP-PPC]]), the Act on the Protection of Personal Information ([[JP-APPI]]) and the reform policy decided in January 2026 ([[JP-APPI-TRIENNIAL-REVIEW-2026]]), the Digital Agency ([[JP-DIGITAL-AGENCY]]) and the My Number Act ([[JP-MYNUMBER-ACT]]), all read on the Commission's and the Agency's own English sites; the Acts' texts were not read.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The Acts' own texts (the translations on e-Gov and the Commission's site), the Basic Act on the Formation of a Digital Society, the Digital Agency's founding law and strategies, and the sectoral data laws were not read. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
