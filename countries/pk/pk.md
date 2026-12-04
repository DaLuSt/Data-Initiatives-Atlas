---
id: PK
type: country
name: "Pakistan"
description: >
  Country anchor entity for Pakistan. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: PK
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
  - PK-MOITT
  - PK-PDA
  - PK-DATA-GOVERNANCE-POLICY-2026
  - UN
relationships:
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-12-03): 'Today, the SCO comprises: — 10 member states – the Republic of Belarus, the Republic of India, the Islamic Republic of Iran, the Republic of Kazakhstan, the People’s Republic of China, the Kyrgyz Republic, the Islamic Republic of Pakistan, the Russian Federation, the Republic of Tajikistan, and the Republic of Uzbekistan'. Pakistan (full member since 2017) is a member state."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Pakistan' with 'Date of Admission: 30-09-1947'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1947-09-30
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Islamic Republic of PAKISTAN' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Pakistan' with year of membership 1966. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Pakistan' with 'Date of Admission: 30-09-1947'."
  - title: "Policies — MoITT"
    url: "https://www.moitt.gov.pk/Policies"
    publisher: "Ministry of Information Technology and Telecommunication (Pakistan)"
    accessed: "2026-10-16"
---

# Pakistan

## Description

Pakistan (ISO 3166-1 alpha-2: **`PK`**) is a **base country anchor**. It carries the Ministry of Information Technology and Telecommunication ([[PK-MOITT]]), the Pakistan Digital Authority ([[PK-PDA]]) and the draft Data Governance Policy of June 2026 ([[PK-DATA-GOVERNANCE-POLICY-2026]]), all from the Ministry's own site.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). The Digital Nation Pakistan Act 2025, which the draft policy names as PDA's source of powers, was not read, and no personal data protection law has been enacted according to the draft policy itself. It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
