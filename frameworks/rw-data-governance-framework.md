---
id: RW-DATA-GOVERNANCE-FRAMEWORK
type: framework
name: "National Data Governance Framework"
alternative_names:
  - "National Data Governance Framework (Rwanda)"
description: >
  Rwanda's rules for managing government data across its life: principles, roles such as the Chief Data Officer, a five-level maturity model, and a split of work between the statistics institute and the digital agency.

level: national
country: RW
region: null

status: active
confidence: high
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-24"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: applies-in
    target: RW
    source: fact
    evidence: "Read 2026-12-24. 'Government of Rwanda (GoR) in this framework means all public institutions and government-affiliated entities in Rwanda, including ministries, departments, agencies, local governments, and state-owned enterprises.' Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: based-on
    target: RW-NATIONAL-DATA-SHARING-POLICY-2025
    source: fact
    evidence: "Read 2026-12-24. 'As mandated by the Government of Rwanda through the National Data Sharing Policy, the National Institute of Statistics of Rwanda (NISR) leads the data governance effort'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: aligned-with
    target: RW-LAW-058-2021
    source: fact
    evidence: "Read 2026-12-24. The framework lists 'Rwanda Data Protection and Privacy Law (Law No. 058/2021): Ensuring responsible and lawful handling of personal data within government institutions.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: RW-MINICT
    source: fact
    evidence: "Read 2026-12-24. The operating model's figure puts MINICT, NISR and RISA under national coordination."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "National Data Governance Framework, PDF"
    url: "https://statistics.gov.rw/sites/default/files/documents/2025-11/National%20Data%20Governance%20Framework.pdf"
    publisher: "National Institute of Statistics of Rwanda (NISR)"
    accessed: "2026-12-24"
---

# National Data Governance Framework

> **Read 2026-12-24** (roadmap #1263).

## What the source says

The National Institute of Statistics of Rwanda (NISR) publishes the framework; the file sits in its November 2025 folder. The text gives no date of adoption or
entry into force, so `start_date` is empty.

- **Purpose.** "to provide a unified, citizen-centered approach to managing government data as a national asset".
- **Who does what.** "NISR leads on policy, data quality, and compliance; RISA leads on infrastructure, interoperability, and cybersecurity." RISA is the Rwanda
  Information Society Authority.
- **Model.** "a federated data governance operating model that combines central coordination with decentralized implementation".
- **In each institution.** A team led by a Chief Data Officer, with data owners, data stewards and data custodians.
- **Measuring.** A maturity model with five levels, and performance indicators for each role.

It names the National Data Sharing Policy as its mandate and the data protection law of 2021 among the laws it follows.
