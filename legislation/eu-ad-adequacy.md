---
id: EU-AD-ADEQUACY
type: decision
name: European Commission adequacy decision for Andorra
alternative_names:
  - Decision 2010/625/EU
  - Andorran adequacy decision
description: >
  Commission Decision 2010/625/EU of 19 October 2010 (C(2010) 7084), adopted under Article 25(6) of Directive 95/46/EC, finding that Andorra provides an adequate level of protection for personal data transferred from the European Union. It predates the General Data Protection Regulation and stays in force under Article 45(9) GDPR until amended, replaced or repealed.

level: regional
country: null
region: EU

status: active
rank: delegated
confidence: medium
coverage: medium
verification: primary-source
start_date: 2010-10-21
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - EU-COMMISSION
related_entities:
  - AD
relationships:
  - type: applies-in
    target: AD
    source: fact
    evidence: "The decision’s text on the National Archives mirror (read 2026-11-07): Article 1, 'Andorra is considered as providing an adequate level of protection for personal data transferred from the European Union', for the purposes of Article 25(2) of Directive 95/46/EC. The Commission’s adequacy page lists it (CELEX 32010D0625)."
    confidence: high
    valid_from: 2010-10-21
    valid_until: null

identifiers:
  celex: "32010D0625"
  eli: "http://data.europa.eu/eli/dec/2010/625/oj"
sources:
  - title: "2010/625/EU: Commission Decision of 19 October 2010 on the adequate protection of personal data in Andorra (mirror)"
    url: "https://www.legislation.gov.uk/eudn/2010/625/adopted"
    publisher: "The National Archives (legislation.gov.uk), mirror of the adopted decision"
    accessed: "2026-11-07"
  - title: "2010/625/EU — Andorra"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32010D0625"
    publisher: "EUR-Lex — Publications Office of the European Union"
    accessed: "2026-11-07"
  - title: "Adequacy decisions — European Commission"
    url: "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en"
    publisher: "European Commission"
    accessed: "2026-11-07"
  - title: "CELLAR SPARQL endpoint — record of CELEX 32010D0625"
    url: "https://publications.europa.eu/webapi/rdf/sparql"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-29"
    note: "Queried directly: cdm:work_date_document 2010-10-19, cdm:resource_legal_date_entry-into-force 2010-10-21."
  - title: "Consolidated text of 2016-12-17 (CELEX 02010D0625-20161217)"
    url: "https://publications.europa.eu/resource/celex/02010D0625-20161217"
    publisher: "Publications Office of the European Union"
    accessed: "2026-12-22"
---

# European Commission adequacy decision for Andorra

> **Created 2026-11-07** (data-sharing links beyond Europe). The decision’s own text and the Commission’s adequacy page were read through a fetch tool that returns a model’s summary unless stated in the evidence; the Brazil decision was read in full from the Commission’s PDF.

> **Date changed 2026-11-29** (roadmap #775). `start_date` was the date of the decision (19 October 2010); it is now the
> date of entry into force, **21 October 2010**, as the Publications Office's CELLAR metadata records it for CELEX 32010D0625. The
> owner decided on 2026-11-29 that Commission decisions, adequacy decisions included, follow the same rule as other
> legislation (`metadata/metadata-schema.md`).

## What it says

Commission Decision 2010/625/EU of 19 October 2010 (C(2010) 7084), adopted under Article 25(6) of Directive 95/46/EC, finding that Andorra provides an adequate level of protection for personal data transferred from the European Union. It predates the General Data Protection Regulation and stays in force under Article 45(9) GDPR until amended, replaced or repealed.

It predates the GDPR and survives under Article 45(9) GDPR, which keeps decisions taken under Article 25(6) of Directive 95/46/EC in force until they are amended, replaced or repealed.

## Relationships

- `applies-in` [[AD]] — the country the finding is about.
- No edge to the national law is asserted unless the evidence above names it; a Commission finding assesses a country’s law, it is not governed by it.

Andorra’s adequacy rests on Directive 95/46/EC’s Article 25(6), like Switzerland’s. The Andorran data protection law and authority are not modelled in the Atlas (the country anchor has no entities yet), so this decision links to the country only.

Compare [[EU-UK-ADEQUACY]] (two decisions, a sunset clause) and [[EU-CH-ADEQUACY]] (one decision from 2000).
