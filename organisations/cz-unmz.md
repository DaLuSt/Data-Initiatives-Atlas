---
id: CZ-UNMZ
type: organisation
name: Úřad pro technickou normalizaci, metrologii a státní zkušebnictví
name_en: "Czech Office for Standards, Metrology and Testing"
alternative_names:
  - ÚNMZ
  - UNMZ
  - Czech Office for Standards, Metrology and Testing
description: >
  Czechia's office for standards, metrology and testing, which represents the
  country at ISO, IEC, CEN and CENELEC and holds the formal membership and
  legal responsibility on behalf of the state. The operational work of
  technical committees, standard drafting and publication is performed by the
  Czech Standardization Agency (ČAS).

level: national
country: CZ
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-CEN
  - EU-CENELEC
  - INTL-IEC
  - CZ-CAS
relationships:
  - type: participates-in
    target: EU-CEN
    source: fact
    evidence: "Confirmed by reading cencenelec.eu's own centenary article directly (2026-08-26), which names 'the Czech Office for Standards, Metrology and Testing (ÚNMZ) and the Czech Standardization Agency (ČAS)' as distinct bodies, with ÚNMZ's president (Viktor Pokorný) and ČAS's director general (Zdeněk Veselý) attending separately. agenturacas.gov.cz's own 'Standards development' page, read independently, confirms ČAS's operational role is grounded in Act No. 22/1997 Coll. on technical requirements for products — a specific legal citation this entity did not previously carry. Re-checked 2026-11-28 on CEN's own member list (https://standards.cencenelec.eu/dyn/www/f?p=CEN:5), read directly: 'UNMZ | Czechia | Czech Office for Standards, Metrology and Testing'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-CENELEC
    source: fact
    evidence: "Same sourcing as the EU-CEN edge above — cencenelec.eu and agenturacas.gov.cz, both read directly (2026-08-26). Re-checked 2026-11-28 on CENELEC's own member list (https://standards.cencenelec.eu/dyn/www/f?p=CENELEC:5), read directly: 'UNMZ | Czechia | Czech Office for Standards, Metrology and Testing'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: INTL-IEC
    source: fact
    evidence: "Same sourcing as the EU-CEN edge above — cencenelec.eu and agenturacas.gov.cz, both read directly (2026-08-26)."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "CENELEC Community — list of national members"
    url: "https://standards.cencenelec.eu/dyn/www/f?p=CENELEC:5"
    publisher: "CEN-CENELEC"
    accessed: "2026-11-28"
  - title: "CEN Community — list of national members"
    url: "https://standards.cencenelec.eu/dyn/www/f?p=CEN:5"
    publisher: "CEN-CENELEC"
    accessed: "2026-11-28"
  - title: "UNMZ/ČAS and UNMS SR celebrated the 100th anniversary of Czechoslovak standardization"
    url: "https://www.cencenelec.eu/news-events/news/2023/newsletter/on-the-spot-40-unmz-cas-and-unms-sr/"
    publisher: "CEN-CENELEC"
    accessed: "2026-08-26"
  - title: "Standards development"
    url: "https://agenturacas.gov.cz/en/standards-development/standards-development-2/"
    publisher: "Česká agentura pro standardizaci (ČAS)"
    accessed: "2026-08-26"
  - title: "Úřad pro technickou normalizaci, metrologii a státní zkušebnictví"
    url: "https://www.unmz.cz/"
    publisher: "ÚNMZ"
    accessed: "2026-08-26"
  - title: "European Standards"
    url: "https://www.cencenelec.eu/european-standardization/european-standards/"
    publisher: "CEN-CENELEC"
  - title: "Membership"
    url: "https://www.etsi.org/membership"
    publisher: "ETSI"
    accessed: "2026-09-25"
---

# Úřad pro technickou normalizaci, metrologii a státní zkušebnictví

> **Verified 2026-08-26.** Three of four cited pages were read directly
> (the generic "European Standards" explainer page adds no
> country-specific content and was not re-fetched). ČAS's own page adds
> a specific legal citation for its role and, unexpectedly, lists ETSI
> alongside ISO/IEC/CEN/CENELEC among its own cooperation duties — an
> open question about the membership split noted below, not resolved.
>
> **Resolved 2026-09-25**: the ETSI loose end is closed — ETSI's own
> direct-membership structure means the ISO/IEC/CEN "one national body"
> question doesn't apply to it. See "A loose end: ETSI" below.

## Description

ÚNMZ is Czechia's office for standards, metrology and testing.

## Membership and the work are split between two bodies

This is the reason Czechia's standards entry needed care rather than a
template.

- **ÚNMZ holds the formal membership** at [[EU-CEN]] and [[EU-CENELEC]]
  (both bodies' own member lists, read 2026-11-28) and at [[INTL-IEC]] (not
  re-checked: iec.ch answers 403), and the legal responsibility on behalf of
  the state. **At ISO the member body is ČAS**: ISO's own member list on
  committee.iso.org, read 2026-11-28, gives "Czech Republic | CAS | Member
  body". The ISO edge this entity carried is moved to [[CZ-CAS]] (roadmap
  #501).
- **ČAS** — Česká agentura pro standardizaci — performs the **operational
  work**: technical committees, standard drafting, publication.

No other country in the Atlas splits it this way. Every other national
standards body is both the member and the drafter.

The CEN, CENELEC and IEC `participates-in` edges are therefore asserted on
**ÚNMZ and not ČAS**, because membership is what those edges mean; the ISO
edge is on ČAS, which ISO's own list names (corrected 2026-11-28). **Closed 2026-09-06**: ČAS is
now [[CZ-CAS]], `part-of` this entity, sourced from agenturacas.gov.cz's
own page — founded under Law No. 265/2017 Coll., operational from 1
January 2018.

Getting this wrong would have been easy — ČAS is the more visible body and
publishes the English-language standards pages — and the resulting entity
would have claimed memberships ČAS does not hold. (ISO is the exception:
there the member body is ČAS, as ISO's own list shows.)

## A loose end: ETSI, resolved as a structural non-issue

ČAS's own "Standards development" page, read directly, lists its own
cooperation and membership duties as spanning "ISO, IEC, CEN, CENELEC,
and ETSI" — adding [[EU-ETSI]] to the list, and doing so on ČAS's page
rather than ÚNMZ's. Whether ÚNMZ or ČAS holds "the" formal ETSI
membership was left open pending research.

**Resolved 2026-09-25**: ETSI's own membership page, read directly,
states ETSI is a direct-membership, multi-stakeholder organisation —
"more than 30,000 experts, from start-ups and SMEs to research bodies,
universities, and global corporations" — with named membership pathways
for public authorities and NSOs (national standards organisations)
alongside companies and universities, rather than ISO/IEC/CEN's model of
one designated national body per country. The premise of the original
question — that exactly one of ÚNMZ or ČAS must hold "the" Czech ETSI
seat, mirroring the ISO/IEC/CEN split — does not hold structurally:
either or both could join ETSI directly as separate members, as could
any other Czech organisation. No relationship to [[EU-ETSI]] is asserted
from either entity, not because the question is unresolved, but because
ETSI membership is not the kind of fact this Atlas's `participates-in`
composition-rule pattern (one state body per international
standards body) applies to.

## Relationships

- `participates-in` [[EU-CEN]], [[EU-CENELEC]] and [[INTL-IEC]]. The ISO
  membership is [[CZ-CAS]]'s (corrected 2026-11-28).

## Sources

Listed in frontmatter, three of four read directly this pass.
