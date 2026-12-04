---
id: CA
type: country
name: "Canada"
description: >
  Country anchor entity for Canada. A base anchor: it exists because the
  Atlas models the sourced national entities listed in its index, and it
  carries no more than that.

level: national
country: CA
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - CA-OPC
  - CA-PIPEDA
  - CA-PRIVACY-ACT
  - CA-DIRECTIVE-OPEN-GOV
  - UN
relationships:
  - type: member-of
    target: INTL-GLOBAL-CBPR-FORUM
    source: fact
    evidence: "The Forum's Members & Associates page (read directly 2026-10-23) lists Canada as a Member; its About page says it was established in 2022 by Australia, Canada, Japan, the Republic of Korea, Mexico, the Philippines, Singapore, Chinese Taipei and the United States."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Canada' with 'Date of Admission: 09-11-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-11-09
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Canada with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Canada' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Canada' with 'Date of Admission: 09-11-1945'."
  - title: "Personal Information Protection and Electronic Documents Act (S.C. 2000, c. 5) — Justice Laws Website"
    url: "https://laws-lois.justice.gc.ca/eng/acts/P-8.6/"
    publisher: "Department of Justice Canada"
    accessed: "2026-10-11"
  - title: "Who we are — Office of the Privacy Commissioner of Canada"
    url: "https://www.priv.gc.ca/en/about-the-opc/who-we-are/"
    publisher: "Office of the Privacy Commissioner of Canada"
    accessed: "2026-10-11"
  - title: "Directive on Open Government — Treasury Board of Canada Secretariat"
    url: "https://www.tbs-sct.canada.ca/pol/doc-eng.aspx?id=28108"
    publisher: "Treasury Board of Canada Secretariat"
    accessed: "2026-10-11"
---

# Canada

## Description

Canada (ISO 3166-1 alpha-2: **`CA`**) is a **base country anchor**. It carries the federal privacy regulator ([[CA-OPC]]) with the two Acts it oversees ([[CA-PIPEDA]], [[CA-PRIVACY-ACT]]) and the Treasury Board's [[CA-DIRECTIVE-OPEN-GOV]], all read on Government of Canada sites. Provincial privacy laws, Statistics Canada (its page returned HTTP 500) and the data strategy are not yet recorded.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
