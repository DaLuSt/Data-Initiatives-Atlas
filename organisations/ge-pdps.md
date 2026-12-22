---
id: GE-PDPS
type: organisation
name: "Personal Data Protection Service"
name_en: "Personal Data Protection Service, Georgia"
alternative_names:
  - "Personal Data Protection Service, Georgia"
  - "პერსონალურ მონაცემთა დაცვის სამსახური"
  - "PDPS"
description: >
  Georgia's data protection authority, an independent state body. It monitors the lawfulness of data processing, reviews applications from data subjects, inspects controllers, and also monitors covert investigative actions.

level: national
country: GE
region: null

status: active
organisation_role: regulatory
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: part-of
    target: GE
    source: fact
    evidence: "Read 2026-12-22. Law of Georgia on Personal Data Protection, Article 39(1): 'The Personal Data Protection Service is an independent state body established and operating on the basis of law.' A body of Georgia. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: GE-LAW-PERSONAL-DATA-PROTECTION-2023
    source: fact
    evidence: "Read 2026-12-22. Law of Georgia on Personal Data Protection, Article 49: 'The Personal Data Protection Service shall monitor the lawfulness of data processing in Georgia.'"
    confidence: high
    valid_from: 2024-03-01
    valid_until: null

sources:
  - title: "Law of Georgia on Personal Data Protection (consolidated, English), PDF"
    url: "https://matsne.gov.ge/en/document/download/5827307/0/en/pdf"
    publisher: "Legislative Herald of Georgia (Matsne)"
    accessed: "2026-12-22"
---

# Personal Data Protection Service, Georgia

> **Read 2026-12-22** (roadmap #1095).

## What the source says

- **Status (Article 39):** independent, guided by the Constitution, treaties and law; reports to Parliament.
- **Tasks (Article 49):** "The Personal Data Protection Service shall monitor the lawfulness of data processing in Georgia";
  it advises, reviews applications, inspects and informs the public.
- **Also:** monitors the conduct of covert investigative actions (Chapter VII).

The law was read in the consolidated English text on Matsne. The Service's own site (`pdps.ge`) resets the connection, and the
law that first set up the Service was not read, so `start_date` is empty.
