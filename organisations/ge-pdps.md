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
  Georgia's former data protection authority, an independent state body. The data protection law of 2023 made it the supervisor of data processing; a law of 17 December 2025 replaced it in that law with the State Audit Office.

level: national
country: GE
region: null

status: replaced
organisation_role: regulatory
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-22"
previous_version: null
successor: GE-SAO

domains:
  - DOMAIN-GOVERNMENT
relationships:
  - type: part-of
    target: GE
    source: fact
    evidence: "Read 2026-12-22. Law of Georgia on Personal Data Protection, text as first published in 2023, Article 39(1): 'The Personal Data Protection Service is an independent state body established and operating on the basis of law.' A body of Georgia. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: GE-LAW-PERSONAL-DATA-PROTECTION-2023
    source: fact
    evidence: "Read 2026-12-22. Law of Georgia on Personal Data Protection, text as first published in 2023, Article 49: 'The Personal Data Protection Service shall monitor the lawfulness of data processing in Georgia.'"
    confidence: high
    valid_from: 2024-03-01
    valid_until: null

sources:
  - title: "Law of Georgia on Personal Data Protection (text as first published in 2023, English), PDF"
    url: "https://matsne.gov.ge/en/document/download/5827307/0/en/pdf"
    publisher: "Legislative Herald of Georgia (Matsne)"
    accessed: "2026-12-22"
  - title: "Law of Georgia on Personal Data Protection (consolidated, English)"
    url: "https://matsne.gov.ge/en/document/view/5827307"
    publisher: "Legislative Herald of Georgia (Matsne)"
    accessed: "2026-12-22"
---

# Personal Data Protection Service, Georgia

> **Read 2026-12-22** (roadmap #1095).

> **Corrected 2026-12-22.** This entry first described the Service as the current authority. The text it cited was the law as first
> published in 2023. In the current text, amended by Law No 1289 of 17 December 2025, the State Audit Office ([[GE-SAO]]) has its
> tasks. The date of the handover is not in the texts read: Parliament's own announcement, seen only in a search result, says
> 2 March 2026, and its page answers 403. So `end_date` is empty.

## What the 2023 text says

- **Status (Article 39):** independent, guided by the Constitution, treaties and law; reports to Parliament.
- **Tasks (Article 49):** "The Personal Data Protection Service shall monitor the lawfulness of data processing in Georgia";
  it advises, reviews applications, inspects and informs the public.
- **Also:** monitors the conduct of covert investigative actions (Chapter VII).

The Service's own site (`pdps.ge`) resets the connection, and the
law that first set up the Service was not read, so `start_date` is empty.
