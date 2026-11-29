---
id: EU-CENELEC
type: organisation
name: European Committee for Electrotechnical Standardisation
alternative_names:
  - CENELEC
description: >
  One of the three European Standardisation Organisations recognised by
  Regulation (EU) No 1025/2012, responsible for standardisation in the
  electrotechnical engineering field. Founded in 1973; maintains 34 full
  members (all EU member states, three EFTA states, plus Türkiye, Serbia,
  North Macedonia and the United Kingdom per Wikipedia's account).

level: regional
country: null
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-11-29"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-CEN
  - EU-ETSI
  - NL-NEC
relationships: []

sources:
  - title: "CEN and CENELEC"
    url: "https://www.cencenelec.eu/european-standardization/cen-and-cenelec/"
    publisher: "CEN-CENELEC"
    accessed: "2026-08-28"
  - title: "European Committee for Electrotechnical Standardization"
    url: "https://en.wikipedia.org/wiki/European_Committee_for_Electrotechnical_Standardization"
    publisher: "Wikipedia"
    accessed: "2026-08-28"
  - title: "CENELEC Community — list of national members"
    url: "https://standards.cencenelec.eu/dyn/www/f?p=CENELEC:5"
    publisher: "CEN-CENELEC"
    accessed: "2026-11-28"
    note: "Read directly: the national members, one per country, 34 in all."
---

# CENELEC

> **Re-verified 2026-08-28.** Both cited pages were read directly:
> CEN-CENELEC's own "CEN and CENELEC" page (shared with [[EU-CEN]]'s
> re-verification this pass) and the Wikipedia article on CENELEC.
> Both confirm CENELEC's status as one of the three ESOs and its close
> partnership with CEN; Wikipedia additionally gives a founding year
> (1973) and a national-membership breakdown not present in the
> CEN-CENELEC page. `verification` promoted `search-only` →
> `primary-source`.

## Description

CENELEC is the European Standardisation Organisation responsible for
standardisation in electrotechnical engineering, and one of the three ESOs
recognised by [[EU-REG-1025-2012]] alongside [[EU-CEN]] and
[[EU-ETSI]]. Confirmed by reading cencenelec.eu directly (2026-08-28):
CEN and CENELEC are "two distinct private international non-profit
organizations" that work in close partnership, sharing a joint web
presence and management structure, and together operate through 34
national member countries.

Confirmed by reading Wikipedia's CENELEC article directly (2026-08-28):
CENELEC was established in **1973** and, as described there, maintains 34
full members — all EU member states, three EFTA states, plus Türkiye,
Serbia, North Macedonia and the United Kingdom. Though not an EU
institution, its standards ("EN" standards) gain official standing through
[[EU-REG-1025-2012]], applicable across the EU and the EEA. This
membership breakdown is Wikipedia's own account and was not
cross-checked against a CENELEC primary membership list; it is recorded
at `confidence: medium` accordingly.

Its relevance to the Atlas is narrower than CEN's or ETSI's — it enters
mainly through the ISO/IEC standards underpinning [[NL-BIO]], where the IEC
side of NEN-EN-ISO/IEC 27001 and 27002 runs through the electrotechnical
chain. That chain cannot be completed until IEC exists (Batch 13).

**The Dutch counterpart, closed 2026-09-26**: [[NL-NEN]]
has been the name of a cooperation between the NNI foundation and the
Dutch electrotechnical committee since 2000 — that committee, CENELEC's
Dutch national counterpart, is now separately modelled as [[NL-NEC]],
closing the modelling question `discovery/unresolved.md` row #28 raised
in Batch 2. NEC's own `participates-in` edge to this entity is recorded
on NEC's file, per the Atlas's one-sided edge convention.

## National members, read 2026-11-28 (roadmap #774)

CENELEC's own list of national members (https://standards.cencenelec.eu/dyn/www/f?p=CENELEC:5), read directly, has **34** members, one per country:
Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary,
Iceland, Ireland, Italy, Latvia, Lithuania, Luxembourg, Malta, the Netherlands, Norway, Poland, Portugal, the Republic
of North Macedonia, Romania, Serbia, Slovakia, Slovenia, Spain, Sweden, Switzerland, Türkiye and the United Kingdom. The national bodies the Atlas models carry `participates-in` edges to this entity, each checked by name against
the list on 2026-11-28 (roadmap #501). `coverage` moves from `low` to `medium`; the technical-committee structure is
still not described.

## Relationships

- Sibling ESO to [[EU-CEN]] and [[EU-ETSI]].
- [[NL-NEC]] `participates-in` this entity (edge recorded on NL-NEC's own
  file).

## Sources

Listed in frontmatter, both read directly this pass (2026-08-28).
