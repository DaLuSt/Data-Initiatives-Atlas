---
id: SC-INFOCOM
type: organisation
name: "Information Commission (Seychelles)"
alternative_names:
  - "Information Commission of Seychelles"
description: >
  The independent statutory body in Seychelles responsible for
  implementing, monitoring and enforcing the Data Protection Act, 2023.
  Its site also publishes the Access to Information Act, 2018 and its
  subsidiary instruments.

level: national
country: SC
region: null

status: active
organisation_role: regulatory
confidence: medium
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-10-16"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SC
  - SC-DPA-2023
relationships:
  - type: part-of
    target: SC
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The Commission's data-protection page, read directly (2026-10-16): 'The Information Commission is the statutory body responsible for implementing, monitoring, and enforcing the provisions of the Data Protection Act, 2023.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: SC-DPA-2023
    source: fact
    evidence: "The same page (read 2026-10-16) names the Data Protection Act, 2023 as the law the Commission implements, monitors and enforces."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: SC-ATIA-2018
    source: fact
    evidence: "Read 2026-12-23. Access to Information Act, 2018, section 36(1), read in a scan with a poor text layer: the Information Commission is established as a body corporate."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Data Protection — Information Commission (Seychelles)"
    url: "https://www.infocom.sc/data-protection/"
    publisher: "Information Commission of Seychelles"
    accessed: "2026-10-16"
  - title: "Access to Information Act, 2018 (Act 4 of 2018), scanned PDF"
    url: "https://faolex.fao.org/docs/pdf/sey183178.pdf"
    publisher: "FAOLEX, Food and Agriculture Organization of the United Nations"
    accessed: "2026-12-23"
---

# Information Commission (Seychelles)

> **Created 2026-10-16** (roadmap #474, Seychelles). Read on the Commission's own site, infocom.sc. The page gives no founding date, so none is recorded.

## What the page says it can do

Investigate complaints and data breaches; conduct audits and compliance reviews; issue enforcement notices requiring corrective action; impose administrative fines where appropriate; provide education and outreach. Its menu also lists the Access to Information Act, 2018 (and its 2021 amendment). The Act was read on 2026-12-23: [[SC-ATIA-2018]] set the Commission up.

## Relationships

Part of [[SC]]; `governed-by` [[SC-DPA-2023]] and [[SC-ATIA-2018]].
