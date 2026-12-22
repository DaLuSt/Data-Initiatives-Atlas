---
id: SA
type: country
name: "Saudi Arabia"
description: >
  Country anchor entity for Saudi Arabia. A base anchor: it exists because the Atlas models the sourced national entities
  listed in its index, and it carries no more than that.

level: national
country: SA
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
  - SA-NCA
  - SA-NCA-LEGAL-POWERS-2024
  - SA-NCA-ECC
  - SA-NCA-DCC
  - SA-NCSS
  - UN
relationships:
  - type: member-of
    target: UN
    source: fact
    evidence: "The UN's 'Member States' page (www.un.org/en/about-us/member-states), read directly 2026-12-03, lists 'Saudi Arabia' with 'Date of Admission: 24-10-1945'. Anchor edge under metadata/relationship-types.md §2.3 (member-of, §2.7)."
    confidence: high
    valid_from: 1945-10-24
    valid_until: null
  - type: member-of
    target: INTL-OIC
    source: fact
    evidence: "The OIC's Member States page (oic-oci.org/en/members, read directly 2026-12-03) lists 'Kingdom of SAUDI ARABIA' with 'Member since 1969' among its 57 Member States. The year is in the evidence only: no day is given."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Member States — United Nations"
    url: "https://www.un.org/en/about-us/member-states"
    publisher: "United Nations"
    accessed: "2026-12-03"
    note: "Read directly: lists 'Saudi Arabia' with 'Date of Admission: 24-10-1945'."
  - title: "Laws and Regulations — National Cybersecurity Authority"
    url: "https://nca.gov.sa/en/laws-and-regulations/"
    publisher: "National Cybersecurity Authority (NCA), Saudi Arabia"
    accessed: "2026-11-01"
---

# Saudi Arabia

## Description

Saudi Arabia (ISO 3166-1 alpha-2: **`SA`**) is a **base country anchor**. It carries the National Cybersecurity Authority ([[SA-NCA]]), the Royal Decree on its legal powers ([[SA-NCA-LEGAL-POWERS-2024]]), its Essential and Data Cybersecurity Controls ([[SA-NCA-ECC]], [[SA-NCA-DCC]]) and the National Cybersecurity Strategy ([[SA-NCSS]]), all from the Authority's own English site; no document's text was opened. It also carries the Personal Data Protection Law ([[SA-PDPL]]) and the Saudi Data and Artificial Intelligence Authority ([[SA-SDAIA]]), the latter from its National Data Governance Platform: `sdaia.gov.sa` rejects the agent's requests.

## What this anchor does not yet carry

Only the entities listed in [the country index](index.md). It is a first sourced slice, not a survey of the country's data governance: the National Data Management Office, the Communications, Space and Technology Commission and the Digital Government Authority are not in the Atlas yet (see `countries/README.md` on the participation model).
