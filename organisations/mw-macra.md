---
id: MW-MACRA
type: organisation
name: "Malawi Communications Regulatory Authority"
alternative_names:
  - "MACRA"
description: >
  Malawi's communications regulator, covering telecommunications,
  broadcasting, postal and courier services and consumer protection, with
  the Malawi CERT and a Universal Service Fund.

level: national
country: MW
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-10-11"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - MW
relationships:
  - type: part-of
    target: MW
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. macra.mw, read directly via a runner (2026-10-11), is the site of the Malawi Communications Regulatory Authority; its menu lists Telecommunications, Broadcasting, Postal & Courier, Consumer Protection, Malawi CERT, the Universal Service Fund and Policy & Legislation (Acts, Rules & Regulations, Policies)."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: MW-DPA-2024
    source: fact
    evidence: "Read 2026-12-22. The Data Protection Authority's home page: 'The Malawi Communications Regulatory Authority (MACRA) serves as the designated Data Protection Authority'. MACRA's news item of 16 February 2026: 'MACRA, in its capacity as the designated Data Protection Authority (DPA)'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Malawi Communications Regulatory Authority (MACRA) — home"
    url: "https://macra.mw/"
    publisher: "Malawi Communications Regulatory Authority"
    accessed: "2026-10-11"
  - title: "Data Protection Authority \u2014 home"
    url: "https://www.dpa.mw/"
    publisher: "Data Protection Authority, Malawi"
    accessed: "2026-12-22"
  - title: "Data Privacy Week: Privacy by Design"
    url: "https://macra.mw/data-privacy-week-privacy-by-design/"
    publisher: "Malawi Communications Regulatory Authority"
    accessed: "2026-12-22"
---

# Malawi Communications Regulatory Authority (MACRA)

> **Created 2026-10-11** (roadmap #472, Malawi). Its home page was read directly on a runner; the page is mostly a menu and a spectrum-pricing note.

## Description

Malawi's communications regulator. The site lists licensing and quality-of-service work in telecommunications, broadcasting and postal and courier services, consumer protection, the **Malawi CERT**, a Universal Service Fund and an innovation fund, and publishes Acts, rules and regulations and policies.

## Data protection

MACRA is Malawi's designated Data Protection Authority under the Data Protection Act, 2024 ([[MW-DPA-2024]]), according to the
Data Protection Authority's own site and a MACRA news item of February 2026 (both read 2026-12-22).

## Relationships

`part-of` [[MW]] (anchor edge); `governed-by` [[MW-DPA-2024]].
