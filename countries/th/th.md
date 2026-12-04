---
id: TH
type: country
name: "Thailand"
description: >
  Country anchor entity for Thailand. A base anchor: it exists because the Atlas models the sourced national entities listed in
  its index, and it carries no more than that.

level: national
country: TH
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
  - TH-ETDA
  - TH-ETA-2001
  - UN
relationships:
  - type: member-of
    target: INTL-ASEAN
    source: fact
    evidence: "ASEAN Secretariat, The ASEAN Charter (publication of January 2008 on asean.org, read directly 2026-12-03), inside cover: 'The Association of Southeast Asian Nations (ASEAN) was established on 8 August 1967. The Member States of the Association are Brunei Darussalam, Cambodia, Indonesia, Lao PDR, Malaysia, Myanmar, Philippines, Singapore, Thailand and Viet Nam.' Thailand is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-BIMSTEC
    source: fact
    evidence: "The BIMSTEC Charter (signed scan on bimstec.org, page 1 read 2026-12-03), preamble: 'We, the peoples of the Member States ... represented by the Heads of State or Government of the People’s Republic of Bangladesh, Kingdom of Bhutan, the Republic of India, the Republic of the Union of Myanmar, Nepal, the Democratic Socialist Republic of Sri Lanka, and the Kingdom of Thailand'. Thailand is one of them."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Thailand' with 'Date of Admission: 15-12-1946'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1946-12-15
    valid_until: null
  - type: member-of
    target: INTL-APEC
    source: fact
    evidence: "APEC's 'Our members' page (apec.org/who-we-are/our-members, read directly 2026-12-03): 'APEC has 21 member economies'; the table 'APEC Members / Date of Joining' lists Thailand with '6-7 Nov 1989' (the dates of the ministerial meeting, so not in valid_from)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Thailand' with year of membership 1966. The year is in the evidence only: no day is given."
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
    note: "Read directly: lists 'Thailand' with 'Date of Admission: 15-12-1946'."
  - title: "ETDA Background — Electronic Transactions Development Agency"
    url: "https://www.etda.or.th/en/about-etda/mission-of-etda.aspx"
    publisher: "Electronic Transactions Development Agency (ETDA), Thailand"
    accessed: "2026-11-01"
---

# Thailand

## Description

Thailand (ISO 3166-1 alpha-2: **`TH`**) is a **base country anchor**. It carries the telecommunications regulator ([[TH-ETDA]]) and the law the Electronic Transactions Act B.E. 2544 (A.D. 2001) (Revised Edition) ([[TH-ETA-2001]]), from the regulator's own site; the law's text was not opened. The Personal Data Protection Act B.E. 2562 and its committee are not here: `pdpc.or.th` answers 403 to the agent and the fetch tool.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance (see `countries/README.md` on the participation model).
