---
id: US
type: country
name: "United States of America"
description: >
  Country anchor entity for United States of America. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: US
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
  - US-EVIDENCE-ACT-2018
  - US-E-GOV-ACT-2002
  - US-DATA-GOV
  - UN
relationships:
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists the United States as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SPC
    source: fact
    evidence: "The Pacific Community's members page (read directly 2026-11-01) lists the United States of America among its 27 members."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'United States of America' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists The United States with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'United States' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'United States of America' with 'Date of Admission: 24-10-1945'."
  - title: "Public Law 115-435: Foundations for Evidence-Based Policymaking Act of 2018"
    url: "https://www.govinfo.gov/content/pkg/PLAW-115publ435/html/PLAW-115publ435.htm"
    publisher: "U.S. Government Publishing Office (govinfo.gov)"
    accessed: "2026-10-16"
    note: "Read as text (enrolled act, 132 Stat. 5529)."
---

# United States of America

## Description

United States of America (ISO 3166-1 alpha-2: **`US`**) is a **base country anchor**. It carries the Foundations for Evidence-Based Policymaking Act of 2018 ([[US-EVIDENCE-ACT-2018]], which includes the OPEN Government Data Act), the E-Government Act of 2002 ([[US-E-GOV-ACT-2002]]) and the federal open data portal ([[US-DATA-GOV]]), read as enrolled public laws on govinfo.gov and on Data.gov's own page.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). There is no federal data protection authority or general privacy statute among the entities: the Privacy Act of 1974 and its Office of Management and Budget guidance, the sectoral privacy laws, the state laws, the Federal Trade Commission, NIST and the chief data officers' council were not read. The page for the Privacy Act on govinfo.gov was not found at the address tried. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
