---
id: KZ
type: country
name: "Kazakhstan"
description: >
  Country anchor entity for Kazakhstan. A base anchor: it exists because the Atlas models the sourced national entities
  listed in its index, and it carries no more than that.

level: national
country: KZ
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
  - KZ-MAIDD
  - UN
relationships:
  - type: member-of
    target: INTL-EAEU
    source: fact
    evidence: "eaeunion.org's home page, read directly (2026-10-14): 'The Member-States of the Eurasian Economic Union are the Republic of Armenia, the Republic of Belarus, the Republic of Kazakhstan, the Kyrgyz Republic and the Russian Federation.' Kazakhstan is one of them; the edge was added 2026-12-03, when Kazakhstan had a country anchor."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-SCO
    source: fact
    evidence: "The SCO's 'About' page (read directly 2026-12-03): 'Today, the SCO comprises: — 10 member states – the Republic of Belarus, the Republic of India, the Islamic Republic of Iran, the Republic of Kazakhstan, the People’s Republic of China, the Kyrgyz Republic, the Islamic Republic of Pakistan, the Russian Federation, the Republic of Tajikistan, and the Republic of Uzbekistan'. Kazakhstan (a founder) is a member state."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Kazakhstan' with 'Date of Admission: 02-03-1992'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1992-03-02
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Republic of KAZAKHSTAN' with 'Member since 1995' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null
  - type: member-of
    target: INTL-ADB
    source: fact
    evidence: "ADB's About page, Members section (adb.org/who-we-are/about, read directly 2026-12-04), lists 'Kazakhstan' with year of membership 1994. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Kazakhstan' with 'Date of Admission: 02-03-1992'."
  - title: "About the Ministry (Kazakh) — Ministry of Artificial Intelligence and Digital Development, gov.kz"
    url: "https://www.gov.kz/memleket/entities/mdai/about?lang=en"
    publisher: "Government of the Republic of Kazakhstan (gov.kz)"
    accessed: "2026-11-01"
---

# Kazakhstan

## Description

Kazakhstan (ISO 3166-1 alpha-2: **`KZ`**) is a **base country anchor**. It carries the Ministry of Artificial Intelligence and Digital Development ([[KZ-MAIDD]]), the state body that, per its own page, leads and coordinates state policy on informatisation, e-government, personal data and its protection, information security, communications, spatial data and data management; the page is in Kazakh and its documents were not opened. It also carries the 2013 law on personal data ([[KZ-LAW-94-V-2013]]), read on the Ministry of Justice's older legal database (`old.adilet.zan.kz`) on 2026-12-22.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: its laws on cybersecurity and artificial intelligence, among others, are not in the Atlas yet (see `countries/README.md` on the participation model).
