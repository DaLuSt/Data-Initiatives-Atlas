---
id: IE-CSO
type: organisation
name: Central Statistics Office
alternative_names:
  - CSO
  - An Phríomh-Oifig Staidrimh
description: >
  Ireland's national statistical institute, responsible for the collection
  and dissemination of official statistics and Ireland's national
  statistical institute within the European Statistical System.

level: national
country: IE
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source
organisation_role: executive
start_date: null
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - IE-STATISTICS-ACT-1993
  - EU-ESS
relationships:
  - type: governed-by
    target: IE-STATISTICS-ACT-1993
    source: fact
    evidence: "Statistics Act, 1993, read 2026-12-14 on irishstatutebook.ie, as enacted: section 10(1), 'The functions of the Office shall be the collection, compilation, extraction and dissemination for statistical purposes of information relating to economic, social and general activities and conditions in the State'; 10(2), the Office 'shall have authority to co-ordinate official statistics compiled by public authorities'; section 13, the Director General has 'the sole responsibility for and be independent in the exercise of the functions' on methodology, content and timing of releases."
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: EU-ESS
    source: fact
    evidence: "The European Statistical System is the partnership between the Community statistical authority, which is the Commission (Eurostat), and the national statistical institutes and other national authorities responsible in each member state for the development, production and dissemination of European statistics, confirmed 2026-08-21 on ec.europa.eu/eurostat/web/european-statistical-system. The CSO is the Irish NSI (cso.ie). The founding regulation, EC 223/2009, is cited on secondary sources but was not itself read — eur-lex.europa.eu returns an AWS WAF bot-defense challenge to every fetch attempt in this environment, not the statute text."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Statistics Act, 1993, section 8"
    url: "https://www.irishstatutebook.ie/1993/en/act/pub/0021/sec0008.html"
    publisher: "Office of the Attorney General (irishstatutebook.ie)"
    accessed: "2026-12-25"
  - title: "Central Statistics Office"
    url: "https://www.cso.ie/en/"
    publisher: "Central Statistics Office (Ireland)"
    accessed: "2026-12-25"
  - title: "European Statistical System (ESS)"
    url: "https://ec.europa.eu/eurostat/web/european-statistical-system"
    publisher: "Eurostat / European Commission"
    accessed: "2026-12-25"
  - title: "Central Statistics Office (Ireland)"
    url: "https://en.wikipedia.org/wiki/Central_Statistics_Office_(Ireland)"
    publisher: "Wikipedia"
    accessed: "2026-12-25"
  - title: "Statistics Act, 1993, section 10"
    url: "https://www.irishstatutebook.ie/1993/en/act/pub/0021/sec0010.html"
    publisher: "electronic Irish Statute Book (Office of the Attorney General)"
    accessed: "2026-12-25"
  - title: "Statistics Act, 1993, section 13"
    url: "https://www.irishstatutebook.ie/1993/en/act/pub/0021/sec0013.html"
    publisher: "electronic Irish Statute Book (Office of the Attorney General)"
    accessed: "2026-12-25"
---

# Central Statistics Office (CSO)

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.
>
> **Updated 2026-09-13**: two stale claims corrected below — [[FR-INSEE]]
> is an Atlas entity (France was never the exception this section
> claimed) and [[NO-SSB]] now carries `participates-in` [[EU-ESS]].

> **Statutory date read 2026-11-23** (roadmap #775). irishstatutebook.ie, read directly: Statistics Act 1993, section 8(1), 'There is hereby established an Office to be known as the Central Statistics Office to exercise the functions conferred on it by this Act', and S.I. No. 323 of 1994, which brought the Act into operation on 1 November 1994. The Office existed before that as an administrative office, and its original founding date was not read, so `start_date` stays unset rather than recording the 1994 statutory date as its start.

## Description

The CSO is Ireland's national statistical institute.

## A member of [[EU-ESS]] in the Atlas

[[EU-ESS]] was created in the UN-connection batch and was described there as
"the single highest-value item this batch produced" — one entity that
connected four national statistical offices at once.

It now connects seven `part-of` members: [[NL-CBS]], [[DE-DESTATIS]],
[[BE-STATBEL]], [[ES-INE]], [[PL-GUS]], [[FR-INSEE]] and the CSO, plus
[[EU-EUROSTAT]] itself.

**Updated 2026-09-13**: two stale claims in this section are corrected.
First, [[FR-INSEE]] is an Atlas entity (`part-of` [[EU-ESS]]) — France is
not, and was never, the exception this section once described. Second,
[[NO-SSB]] no longer carries no ESS edge: it now carries `participates-in`
[[EU-ESS]] (added 2026-09-13), on the EEA Agreement's own statistical
provisions rather than as a member state — the composition-rule
distinction the original text was reaching for is preserved, just with
the weaker relationship type rather than no edge at all.

[[CH-BFS]] remains the one national statistical office in the Atlas with
no ESS edge of either kind, because the ESS is defined as a partnership
with the national statistical institutes **of the member states**, and
Switzerland has no equivalent EEA-style statistical-cooperation
instrument sourced here. Ireland joins as a full member-state `part-of`
edge for exactly the reason Switzerland cannot.

## Not modelled

- The **Statistics Act 1993**, the CSO's statutory basis.
- Any relationship to [[UN-CES]], which [[GB-ONS]] carries.
- **data.cso.ie** and the CSO's open data publication.

## Relationships

- `part-of` [[EU-ESS]].

## Sources

Listed in frontmatter.
