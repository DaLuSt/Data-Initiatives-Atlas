---
id: EU-EUDPR
type: regulation
name: "Regulation (EU) 2018/1725 on the protection of personal data by the Union institutions, bodies, offices and agencies"
alternative_names:
  - "EUDPR"
  - "Regulation (EU) 2018/1725"
description: >
  The EU's data-protection regulation for its own institutions and bodies, of 23 October 2018, in force since 11
  December 2018: it lays down rules on the processing of personal data by the Union institutions and bodies, repeals
  Regulation (EC) No 45/2001 and Decision No 1247/2002/EC, and establishes the European Data Protection Supervisor to
  monitor its application. It applied to Eurojust from 12 December 2019.

level: regional
country: null
region: EU

status: active
rank: ordinary
confidence: high
coverage: medium
verification: primary-source
start_date: 2018-12-11
end_date: null
last_verified: "2026-12-05"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - EU-EDPS
related_entities:
  - EU
  - EU-EDPS
  - EU-GDPR
relationships:
  - type: applies-in
    target: EU
    source: fact
    evidence: "Regulation (EU) 2018/1725 (OJ L 295, 21.11.2018, p. 39; the text served by the Publications Office for CELEX 32018R1725, read directly 2026-12-05), Article 2(1): 'This Regulation applies to the processing of personal data by all Union institutions and bodies.' CELLAR gives entry into force 2018-12-11 (and 2019-12-12 for Eurojust, Article 101(2))."
    confidence: high
    valid_from: 2018-12-11
    valid_until: null

identifiers:
  celex: "32018R1725"
  eli: "http://data.europa.eu/eli/reg/2018/1725/oj"
sources:
  - title: "Regulation (EU) 2018/1725 of the European Parliament and of the Council of 23 October 2018"
    url: "https://publications.europa.eu/resource/celex/32018R1725"
    publisher: "Publications Office of the European Union (Official Journal L 295, 21.11.2018)"
    accessed: "2026-12-05"
    note: "Read directly: title, Articles 1, 2, 52, 99 and 101."
  - title: "CELLAR SPARQL endpoint — record of CELEX 32018R1725"
    url: "https://publications.europa.eu/webapi/rdf/sparql"
    publisher: "Publications Office of the European Union"
    accessed: "2026-12-05"
    note: "Queried directly: date of the document 2018-10-23; entry into force 2018-12-11 and 2019-12-12; in force; end of validity 9999-12-31."
---

# Regulation (EU) 2018/1725 (EUDPR)

> **Created 2026-12-05.** [[EU-EDPS]] already cited this regulation for its Articles 52 and 55, but it had no entity of
> its own; added under the scope rule in `metadata/ontology.md` §6 as widened that day, the EU's own institutions being
> the international body. Read in the Official Journal text through the Publications Office.

## What it says (parts read)

- **Subject matter (Article 1):** "rules relating to the protection of natural persons with regard to the processing
  of personal data by the Union institutions and bodies and rules relating to the free movement of personal data
  between them or to other recipients established in the Union"; "The European Data Protection Supervisor shall
  monitor the application of the provisions of this Regulation".
- **Scope (Article 2):** "all Union institutions and bodies"; for operational personal data in judicial and police
  cooperation only Article 3 and Chapter IX apply, and Europol's and the EPPO's operational data were initially outside
  it.
- **The EDPS (Article 52):** "The European Data Protection Supervisor is hereby established."
- **Repeal (Article 99):** Regulation (EC) No 45/2001 and Decision No 1247/2002/EC "are repealed with effect from 11
  December 2018". Neither has an entity, so there is no `supersedes` edge.
- **Entry into force (Article 101):** the twentieth day after publication in the Official Journal (21 November 2018),
  that is 11 December 2018; it applies to Eurojust from 12 December 2019.

## Relationships

- `applies-in` [[EU]].
- [[EU-EDPS]] is `governed-by` it.
- Its counterpart for everyone else is the [[EU-GDPR]]; no edge is drawn, because the parts read do not cite it
  beyond its recitals.
