---
id: BD
type: country
name: "Bangladesh"
description: >
  Country anchor entity for Bangladesh. A base anchor: it exists because the Atlas models the sourced national entities listed
  in its index, and it carries no more than that.

level: national
country: BD
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-01"
previous_version: null
successor: null

domains: []
organisations: []
related_entities:
  - BD-ICT-DIVISION
  - BD-PDPA-2026
  - BD-NDMA-2026
  - BD-CPA-2026
  - BD-CPA-AMENDMENT-2026
  - UN
relationships:
  - type: member-of
    target: INTL-BIMSTEC
    source: fact
    evidence: "The BIMSTEC Charter (signed scan on bimstec.org, page 1 read 2026-12-03), preamble: 'We, the peoples of the Member States ... represented by the Heads of State or Government of the People’s Republic of Bangladesh, Kingdom of Bhutan, the Republic of India, the Republic of the Union of Myanmar, Nepal, the Democratic Socialist Republic of Sri Lanka, and the Kingdom of Thailand'. Bangladesh is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Bangladesh' with 'Date of Admission: 17-09-1974'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1974-09-17
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'People’s Republic of BANGLADESH' with 'Member since 1974' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Bangladesh' with year of membership 1973. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Bangladesh' with 'Date of Admission: 17-09-1974'."
  - title: "আইন ও বিধি (Laws and Rules) — ICT Division, Government of Bangladesh"
    url: "https://ictd.gov.bd/pages/laws"
    publisher: "ICT Division, Government of Bangladesh"
    accessed: "2026-11-01"
---

# Bangladesh

## Description

Bangladesh (ISO 3166-1 alpha-2: **`BD`**) is a **base country anchor**. It carries the ICT Division ([[BD-ICT-DIVISION]]) and four 2026 Acts from the Division's own list of laws and rules (in Bengali): the Personal Data Protection Act ([[BD-PDPA-2026]]), the National Data Management Act ([[BD-NDMA-2026]]), the Cyber Protection Act ([[BD-CPA-2026]]) and its Amendment Act ([[BD-CPA-AMENDMENT-2026]]). The English titles are this session's renderings of the Bengali; the gazette PDFs are in a legacy font that does not extract to readable text. On 2026-12-22 the Personal Data Protection Act and the National Data Management Act were read on the official law portal, and the authority they set up was added ([[BD-NDM-AUTHORITY]]).

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the Agency to Innovate Act 2023, the Digital Security Act's history, the Bangladesh Telecommunication Regulatory Commission and the statistics bureau, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
