---
id: TW-DGBAS
type: organisation
name: "行政院主計總處"
name_en: "Directorate-General of Budget, Accounting and Statistics, Executive Yuan"
alternative_names:
  - "Directorate-General of Budget, Accounting and Statistics, Executive Yuan"
  - "DGBAS"
description: >
  Taiwan's national statistics office, in charge of the nation's budgetary,
  accounting and statistics affairs under its Organization Act (announced
  3 February 2012), including national income and price statistics and the
  censuses of population and housing, agriculture and industry. It is the
  competent authority for the Statistics Act.

level: national
country: "TW"
region: null

status: active
organisation_role: executive
confidence: high
coverage: low
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-20"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
related_entities:
  - TW-STATISTICS-ACT
relationships:
  - type: governed-by
    target: TW-STATISTICS-ACT
    source: fact
    evidence: "Read 2026-12-20 in the Ministry of Justice's Laws & Regulations Database: the Statistics Act is listed under 'Category： Directorate-General of Budget, Accounting and Statistics, Executive Yuan（行政院主計總處）', and the Organization Act of the Directorate, Article 1: 'The Directorate-General of Budget, Accounting and Statistics of the Executive Yuan (hereinafter referred to as “the Directorate”) is in charge of the nation’s budgetary, accounting and statistics affairs.' Medium confidence: the Act itself speaks of the 'Central BAS Agency' without naming the Directorate."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: part-of
    target: TW
    source: fact
    evidence: "A body of Taiwan's Executive Yuan (Organization Act of the Directorate, Article 1, read 2026-12-20). Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Organization Act of Directorate-General of Budget, Accounting and Statistics, Executive Yuan"
    url: "https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=T0000004"
    publisher: "Laws & Regulations Database of The Republic of China (Taiwan), Ministry of Justice"
    accessed: "2026-12-20"
  - title: "Statistics Act — Article Content"
    url: "https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=T0040001"
    publisher: "Laws & Regulations Database of The Republic of China (Taiwan), Ministry of Justice"
    accessed: "2026-12-20"
---

# Directorate-General of Budget, Accounting and Statistics (行政院主計總處, Taiwan)

> **Read 2026-12-20** in the Ministry of Justice's English database: the Directorate's Organization Act ('Announced
> Date： 2012-02-03') and the Statistics Act.

- **Organization Act, Article 1:** in charge of 'the nation’s budgetary, accounting and statistics affairs'.
- **Article 2:** its tasks include 'To compile, analyze and provide the statistics concerning national income,
  aggregate resource supply and demand forecasts' and to conduct the censuses, 'including censuses of agriculture,
  forestry, fishery and animal husbandry, industry and services, population and housing'.
- **Article 8:** 'The implementation date of this Act shall be stipulated by the Executive Yuan.' That date was not
  read, so `start_date` is empty.
- The Statistics Act ([[TW-STATISTICS-ACT]]) is listed under the Directorate as its competent authority; the Act
  itself speaks of the 'Central BAS Agency', which is why the edge is medium confidence.
