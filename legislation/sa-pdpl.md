---
id: SA-PDPL
type: act
name: "Personal Data Protection Law (Saudi Arabia)"
alternative_names:
  - "PDPL"
  - "نظام حماية البيانات الشخصية"
description: >
  Saudi Arabia's Personal Data Protection Law, read in the English text published by the Saudi Data and Artificial
  Intelligence Authority (SDAIA). It applies to any processing of personal data in the Kingdom, and to processing
  from outside the Kingdom of data on individuals residing there; it leaves the competent authority to a resolution
  of the Council of Ministers and enters into force 720 days after its publication in the Official Gazette.

level: national
country: SA
region: null

status: adopted
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-13"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - SA
  - SA-NCA
relationships:
  - type: applies-in
    target: SA
    source: fact
    evidence: "Read in SDAIA's English text of the Personal Data Protection Law (PDF dated 23 April 2023, read 2026-12-13 through the repository's runner workflow), Article 2(1): 'The Law applies to any Processing of Personal Data related to individuals that takes place in the Kingdom by any means, including the Processing of Personal Data related to individuals residing in the Kingdom by any means from any party outside the Kingdom.' Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: related-to
    target: SA-NCA
    source: fact
    evidence: "Read in SDAIA's English text (2026-12-13), Article 42: the president of the Competent Authority issues the Implementing Regulations and 'must coordinate before issuing' them with, among others, the 'National Cybersecurity Authority', 'each in its own jurisdiction'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Personal Data Protection Law (English text, 'Personal Data English V2', 23 April 2023)"
    url: "https://sdaia.gov.sa/en/SDAIA/about/Documents/Personal%20Data%20English%20V2-23April2023-%20Reviewed-.pdf"
    publisher: "Saudi Data and Artificial Intelligence Authority (SDAIA); read on a GitHub runner (fetch-pages.yml)"
    accessed: "2026-12-13"
---

# Personal Data Protection Law, Saudi Arabia

## Description

Read on 2026-12-13 in the English text SDAIA publishes as a PDF (its file properties date it 23 April 2023). The
PDF did not open from the agent's environment, so it was fetched through the repository's runner workflow
(`fetch-pages.yml`). Arabic is the authoritative language; this is an English text, and it carries no Royal Decree
number or date.

- **Scope (Article 2(1)):** "any Processing of Personal Data related to individuals that takes place in the Kingdom
  by any means", including processing "from any party outside the Kingdom" of data on individuals residing in the
  Kingdom, and the data of the deceased where it would identify them or their family.
- **Competent authority (Article 1(3)):** "The authority to be determined by a resolution of the Council of
  Ministers". The resolution was not read, so no authority is linked.
- **Regulations (Article 42):** issued by the president of the Competent Authority, in coordination with the
  Ministry of Communications and Information Technology, the Ministry of Foreign Affairs, the Communications, Space &
  Technology Commission, the Digital Government Authority, the National Cybersecurity Authority ([[SA-NCA]]), the
  Saudi Health Council and the Saudi Central Bank.
- **Entry into force (Article 43):** "after (seven hundred and twenty) days commencing on the date of its publication
  in the Official Gazette". The publication date is not in the text read, so `start_date` is empty and the status
  stays `adopted` until it is read; `confidence` is medium for that reason.

## Not researched

The Royal Decree and its date, the Official Gazette publication, amendments, the Council of Ministers' resolution
naming the competent authority, and the Implementing Regulations. The Bureau of Experts' law database
(laws.boe.gov.sa) did not answer, from here or from a runner.
