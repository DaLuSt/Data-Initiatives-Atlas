---
id: AU-ABS
type: organisation
name: "Australian Bureau of Statistics"
alternative_names:
  - "ABS"
description: >
  Australia's central statistical authority, established by the Australian Bureau of Statistics Act 1975 and controlled by the Australian Statistician; it collects, compiles, analyses and disseminates statistics and coordinates official statistics, and takes the Census under the Census and Statistics Act 1905.

level: national
country: AU
region: null

status: active
organisation_role: executive
confidence: high
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-10"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - AU
  - AU-ABS-ACT-1975
  - AU-CENSUS-STATISTICS-ACT-1905
relationships:
  - type: part-of
    target: AU
    source: fact
    evidence: "Read in the compilation served by the Federal Register of Legislation (C2004A00282, compilation of 3 May 2019; read 2026-12-10): section 5(1) of the Australian Bureau of Statistics Act 1975 establishes the Bureau, and section 6(1)(a) makes it 'the central statistical authority for the Australian Government'. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: AU-ABS-ACT-1975
    source: fact
    evidence: "Read in the compilation served by the Federal Register of Legislation (C2004A00282, compilation of 3 May 2019; read 2026-12-10): section 5(1), 'There is hereby established a Bureau to be known as the Australian Bureau of Statistics'; section 6 sets its functions."
    confidence: high
    valid_from: null
    valid_until: null
  - type: governed-by
    target: AU-CENSUS-STATISTICS-ACT-1905
    source: fact
    evidence: "Read in the compilation served by the Federal Register of Legislation (C2004A00282, compilation of 3 May 2019; read 2026-12-10): Census and Statistics Act 1905 (C1905A00015, compilation of 1 October 2020), section 8(3), 'For the purposes of the taking of the Census, the Statistician shall collect statistical information'; section 3 defines the Bureau as the ABS."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Australian Bureau of Statistics Act 1975 (compilation of 3 May 2019, C2004A00282)"
    url: "https://www.legislation.gov.au/C2004A00282/latest/text"
    publisher: "Australian Government, Federal Register of Legislation"
    accessed: "2026-12-10"
---

# Australian Bureau of Statistics

## Description

Read on 2026-12-10 in the compilation of **3 May 2019** served by the Federal Register of Legislation (title C2004A00282;
title data from its public API, `api.prod.legislation.gov.au`).

- **Established** by section 5(1) of the [[AU-ABS-ACT-1975]]; the Bureau "shall consist of the Statistician and the staff", and the Statistician controls its operations. `start_date` is left empty because the Act's commencement date was not read.
- **Functions (section 6(1)):** the central statistical authority for the Australian Government; collecting, compiling, analysing and disseminating statistics; coordinating official bodies' statistical work.
- **Census:** taken by the Statistician under the [[AU-CENSUS-STATISTICS-ACT-1905]].

## Not researched

The Bureau's own website, its corporate plan, and its data-integration roles under other Acts.
