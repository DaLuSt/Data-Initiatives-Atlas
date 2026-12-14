---
id: EU-US-ADEQUACY
type: decision
name: European Commission adequacy decision for the EU-US Data Privacy Framework
alternative_names:
  - Implementing Decision (EU) 2023/1795
  - EU-US Data Privacy Framework adequacy decision
description: >
  Commission Implementing Decision (EU) 2023/1795 of 10 July 2023 (C(2023) 4745; published in OJ L 231 of 20.9.2023), adopted under Article 45(3) GDPR, on the adequate level of protection of personal data under the EU-US Data Privacy Framework. The Commission’s adequacy page says it covers only commercial organisations participating in the Framework, and lists a report on its first review.

level: regional
country: null
region: EU

status: active
rank: delegated
confidence: medium
coverage: medium
verification: primary-source
start_date: 2023-07-10
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - EU-COMMISSION
related_entities:
  - US
  - EU-GDPR
relationships:
  - type: applies-in
    target: US
    source: fact
    evidence: "The decision’s EUR-Lex text (re-read directly 2026-11-17 from the Official Journal text (Publications Office, CELEX 32023D1795, XHTML), which confirms every quotation here; first read 2026-11-07 through a summarising fetch tool): title, number, notification and publication data as above. Article 1: the United States 'ensures an adequate level of protection for personal data transferred from the Union to organisations in the United States' that appear on the Data Privacy Framework List kept by the US Department of Commerce; Article 3(4): after one year the Commission evaluates the finding, with later periodicity to be decided in consultation with the Article 93(1) Committee and the EDPB."
    confidence: high
    valid_from: 2023-07-10
    valid_until: null
  - type: governed-by
    target: EU-GDPR
    source: fact
    evidence: "The decision’s title: pursuant to Regulation (EU) 2016/679 (EUR-Lex, read 2026-11-07)."
    confidence: high
    valid_from: 2023-07-10
    valid_until: null

identifiers:
  celex: "32023D1795"
  eli: "http://data.europa.eu/eli/dec_impl/2023/1795/oj"
sources:
  - title: "Commission Implementing Decision (EU) 2023/1795 of 10 July 2023 (EU-US Data Privacy Framework)"
    url: "https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj"
    publisher: "EUR-Lex — Publications Office of the European Union"
    accessed: "2026-11-07"
  - title: "Adequacy decisions — European Commission"
    url: "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en"
    publisher: "European Commission"
    accessed: "2026-11-07"
  - title: "Official Journal text (CELEX 32023D1795)"
    url: "https://publications.europa.eu/resource/celex/32023D1795"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-17"
---

# European Commission adequacy decision for the EU-US Data Privacy Framework

> **Created 2026-11-07** (data-sharing links beyond Europe). The decision’s own text and the Commission’s adequacy page were read through a fetch tool that returns a model’s summary unless stated in the evidence; the Brazil decision was read in full from the Commission’s PDF.
>
> **Re-read directly 2026-11-17** (roadmap #768). The decision's Official Journal text was downloaded from the Publications Office and its enacting terms read in full: every quotation and article reference in the evidence above matches it.

> **Checked 2026-11-29** (roadmap #775). The Publications Office's CELLAR metadata for CELEX 32023D1795 gives the date of
> entry into force as 10 July 2023, the same day as the decision, so `start_date` already follows the rule for Commission
> decisions (`metadata/metadata-schema.md`).

## What it says

Commission Implementing Decision (EU) 2023/1795 of 10 July 2023 (C(2023) 4745; published in OJ L 231 of 20.9.2023), adopted under Article 45(3) GDPR, on the adequate level of protection of personal data under the EU-US Data Privacy Framework. The Commission’s adequacy page says it covers only commercial organisations participating in the Framework, and lists a report on its first review.

It was adopted under the GDPR itself (Article 45(3)), so it carries a periodic review at least every four years (Article 45(3)).

## Relationships

- `applies-in` [[US]] — the country the finding is about.
- No edge to the national law is asserted unless the evidence above names it; a Commission finding assesses a country’s law, it is not governed by it.

Unlike the country-wide decisions, this one attaches to **organisations on a list** rather than to a legal system: a US recipient is covered only if it participates in the Framework. No US legislation or body is modelled that this decision could reference.

Compare [[EU-UK-ADEQUACY]] (two decisions, a sunset clause) and [[EU-CH-ADEQUACY]] (one decision from 2000).
