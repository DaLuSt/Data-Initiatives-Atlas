---
id: EU-LISA
type: organisation
name: "European Union Agency for the Operational Management of Large-Scale IT Systems in the Area of Freedom, Security and Justice"
alternative_names:
  - "eu-LISA"
description: >
  EU agency, seated in Tallinn, responsible for the operational management of the EU's large-scale IT systems in the
  area of freedom, security and justice (the Schengen Information System, the Visa Information System and Eurodac,
  and the newer systems given to it by later acts), and for developing the actions needed for their interoperability.
  Its present legal basis is Regulation (EU) 2018/1726, under which it replaced and succeeded the agency established
  by Regulation (EU) No 1077/2011.

level: regional
country: null
region: EU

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
  - DOMAIN-NATIONAL-SECURITY
  - DOMAIN-DIGITAL-INFRASTRUCTURE
organisations: []
related_entities:
  - EU
  - EU-IT-SYSTEMS-INTEROPERABILITY
relationships:
  - type: part-of
    target: EU
    source: fact
    evidence: "Regulation (EU) 2018/1726 of the European Parliament and of the Council of 14 November 2018, OJ L 295 of 21.11.2018, p. 99, read through the Publications Office's CELEX resource 32018R1726 (2026-12-10): Article 1(1), 'A European Union Agency for the Operational Management of Large-Scale IT Systems in the Area of Freedom, Security and Justice (the Agency) is hereby established'; its seat is Tallinn, Estonia. Scope anchor under metadata/relationship-types.md §2.3."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "Regulation (EU) 2018/1726 on eu-LISA"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32018R1726"
    publisher: "Official Journal of the European Union (read through the Publications Office's CELEX resource, 32018R1726)"
    accessed: "2026-12-10"
  - title: "Regulation (EU) 2019/817 on interoperability between EU information systems (borders and visa)"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019R0817"
    publisher: "Official Journal of the European Union (read through the Publications Office's CELEX resource, 32019R0817)"
    accessed: "2026-12-10"
---

# eu-LISA

## Description

Read in Regulation (EU) 2018/1726 (Official Journal text, 2026-12-10):

- **Article 1:** the Agency "is hereby established"; it "shall replace and succeed" the agency established by
  Regulation (EU) No 1077/2011 (which is why `start_date` is left empty: the body as such dates from 2011, which was not
  read); it "shall be responsible for the operational management of the Schengen Information System (SIS II), the Visa
  Information System (VIS) and Eurodac".
- **Article 2:** its objectives include the development of large-scale IT systems with an adequate project management
  structure.
- **Article 13:** "Where interoperability of large-scale IT systems has been stipulated in a relevant Union legal act,
  the Agency shall develop the necessary actions to enable that interoperability."
- **Seat:** Tallinn, Estonia.

Regulation (EU) 2019/817 ([[EU-IT-SYSTEMS-INTEROPERABILITY]]) lays down eu-LISA's responsibilities for the design,
development and operation of the interoperability components, so that Regulation is `maintained-by` this agency.

The founding Regulations of the systems it operates are in the Atlas, each `related-to` this agency: [[EU-SIS-REGULATION]],
[[EU-VIS-REGULATION]], [[EU-EES-REGULATION]], [[EU-ETIAS-REGULATION]], [[EU-EURODAC-REGULATION]] and
[[EU-ECRIS-TCN-REGULATION]] (added 2026-12-10).

## Not researched

The 2011 Regulation; the entry-into-force article of 2018/1726; the newer systems (EES, ETIAS, ECRIS-TCN) entrusted to
the Agency by their own acts; its governance (Management Board, Executive Director).
