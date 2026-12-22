---
id: EU-CA-ADEQUACY
type: decision
name: European Commission adequacy decision for Canada
alternative_names:
  - Decision 2002/2/EC
  - Canadian adequacy decision
description: >
  Commission Decision 2002/2/EC of 20 December 2001 (C(2001) 4539), adopted under Article 25(6) of Directive 95/46/EC, finding that Canada provides an adequate level of protection for personal data transferred to recipients subject to the Personal Information Protection and Electronic Documents Act (PIPEDA). The Commission’s page says it covers commercial organisations only. It stays in force under Article 45(9) GDPR.

level: regional
country: null
region: EU

status: active
rank: delegated
confidence: medium
coverage: medium
verification: primary-source
start_date: 2002-01-04
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - EU-COMMISSION
related_entities:
  - CA
  - CA-PIPEDA
  - CA-PRIVACY-ACT
relationships:
  - type: applies-in
    target: CA
    source: fact
    evidence: "The decision’s text (read 2026-11-07): Article 1, 'Canada is considered as providing an adequate level of protection for personal data', for recipients subject to the Canadian Act, dated 20 December 2001 (C(2001) 4539); the Commission’s adequacy page marks it 'commercial organisations'."
    confidence: high
    valid_from: 2002-01-04
    valid_until: null
  - type: references
    target: CA-PIPEDA
    source: fact
    evidence: "The decision’s title and Article 1 (mirror and EUR-Lex, re-read directly 2026-11-17 from the Official Journal text (Publications Office, CELEX 32002D0002, PDF), which confirms every quotation here; first read 2026-11-07 through a summarising fetch tool) are about recipients subject to the Canadian Personal Information Protection and Electronic Documents Act; the Commission’s adequacy page says commercial organisations only."
    confidence: medium
    valid_from: 2002-01-04
    valid_until: null

identifiers:
  celex: "32002D0002"
  eli: "http://data.europa.eu/eli/dec/2002/2(1)/oj"
sources:
  - title: "2002/2/EC: Commission Decision of 20 December 2001 on the adequate protection of personal data provided by the Canadian PIPEDA (mirror)"
    url: "https://www.legislation.gov.uk/eudn/2002/2/adopted"
    publisher: "The National Archives (legislation.gov.uk), mirror of the adopted decision"
    accessed: "2026-11-07"
  - title: "2002/2/EC — Canada"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32002D0002"
    publisher: "EUR-Lex — Publications Office of the European Union"
    accessed: "2026-11-07"
  - title: "Adequacy decisions — European Commission"
    url: "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en"
    publisher: "European Commission"
    accessed: "2026-11-07"
  - title: "Official Journal text (CELEX 32002D0002)"
    url: "https://publications.europa.eu/resource/celex/32002D0002"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-17"
  - title: "CELLAR SPARQL endpoint — record of CELEX 32002D0002"
    url: "https://publications.europa.eu/webapi/rdf/sparql"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-29"
    note: "Queried directly: cdm:work_date_document 2001-12-20, cdm:resource_legal_date_entry-into-force 2002-01-04."
  - title: "Consolidated text of 2016-12-17 (CELEX 02002D0002-20161217)"
    url: "https://publications.europa.eu/resource/celex/02002D0002-20161217"
    publisher: "Publications Office of the European Union"
    accessed: "2026-12-22"
---

# European Commission adequacy decision for Canada

> **Created 2026-11-07** (data-sharing links beyond Europe). The decision’s own text and the Commission’s adequacy page were read through a fetch tool that returns a model’s summary unless stated in the evidence; the Brazil decision was read in full from the Commission’s PDF.
>
> **Re-read directly 2026-11-17** (roadmap #768). The decision's Official Journal text was downloaded from the Publications Office and its enacting terms read in full: every quotation and article reference in the evidence above matches it.

> **Date changed 2026-11-29** (roadmap #775). `start_date` was the date of the decision (20 December 2001); it is now the
> date of entry into force, **4 January 2002**, as the Publications Office's CELLAR metadata records it for CELEX 32002D0002. The
> owner decided on 2026-11-29 that Commission decisions, adequacy decisions included, follow the same rule as other
> legislation (`metadata/metadata-schema.md`).

## What it says

Commission Decision 2002/2/EC of 20 December 2001 (C(2001) 4539), adopted under Article 25(6) of Directive 95/46/EC, finding that Canada provides an adequate level of protection for personal data transferred to recipients subject to the Personal Information Protection and Electronic Documents Act (PIPEDA). The Commission’s page says it covers commercial organisations only. It stays in force under Article 45(9) GDPR.

It predates the GDPR and survives under Article 45(9) GDPR, which keeps decisions taken under Article 25(6) of Directive 95/46/EC in force until they are amended, replaced or repealed.

## Relationships

- `applies-in` [[CA]] — the country the finding is about.
- No edge to the national law is asserted unless the evidence above names it; a Commission finding assesses a country’s law, it is not governed by it.

The Commission’s page limits the finding to commercial organisations, so it is not a finding about [[CA-PRIVACY-ACT]], the public-sector act.

Compare [[EU-UK-ADEQUACY]] (two decisions, a sunset clause) and [[EU-CH-ADEQUACY]] (one decision from 2000).
