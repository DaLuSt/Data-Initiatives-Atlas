---
id: BE-NBN
type: organisation
name: Bureau de Normalisation / Bureau voor Normalisatie
name_en: "Belgian standards body"
alternative_names:
  - NBN
  - Bureau de Normalisation
  - Bureau voor Normalisatie
  - Belgian standards body
description: >
  The national standardization body of Belgium, and therefore its national
  member of CEN and its ISO member body. Belgium's CENELEC member is a
  different body, the Comité Electrotechnique Belge (CEB-BEC). The national bodies
  operate the technical groups that draw up European Standards, coordinated
  by the CEN-CENELEC Management Centre in Brussels.

level: national
country: BE
region: EU

status: active
confidence: medium
coverage: low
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
relationships:
  - type: participates-in
    target: EU-CEN
    source: fact
    evidence: "Confirmed by reading standards.cencenelec.eu's member list directly (2026-08-26): NBN (Bureau de Normalisation/Bureau voor Normalisatie), website www.nbn.be, is explicitly listed as one of CEN's National Members. cencenelec.eu's general page, also read, confirms National Members are the National Standardization Bodies of the EU, UK, North Macedonia, Serbia and Türkiye, plus Iceland, Norway and Switzerland, operating the technical groups that draw up European Standards. Re-checked 2026-11-28 on CEN's own member list (https://standards.cencenelec.eu/dyn/www/f?p=CEN:5), read directly: 'NBN | Belgium | Bureau de Normalisation/Bureau voor Normalisatie'."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: INTL-ISO
    source: fact
    evidence: "ISO's own member list on committee.iso.org (iso_members.htm), read directly 2026-11-28: 'Belgium | NBN | Member body' (roadmap #501)."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "ISO members (committee.iso.org)"
    url: "https://committee.iso.org/iso/home/about/iso_members.htm"
    publisher: "International Organization for Standardization (ISO)"
    accessed: "2026-11-28"
  - title: "CEN Community — list of national members"
    url: "https://standards.cencenelec.eu/dyn/www/f?p=CEN:5"
    publisher: "CEN-CENELEC"
    accessed: "2026-11-28"
  - title: "European Standards"
    url: "https://www.cencenelec.eu/european-standardization/european-standards/"
    publisher: "CEN-CENELEC"
    accessed: "2026-08-26"
  - title: "CEN Community — List of members"
    url: "https://standards.cencenelec.eu/ords/f?p=CEN:5"
    publisher: "CEN-CENELEC"
    accessed: "2026-08-26"
  - title: "NBN — Bureau de Normalisation"
    url: "https://www.nbn.be/"
    publisher: "NBN"
---

# Bureau de Normalisation / Bureau voor Normalisatie (NBN)

> **Verified 2026-08-26.** Two of three sources were read directly.
> `nbn.be` itself could not be verified as safe to fetch by the tooling
> used this pass. The CEN member list names NBN explicitly; CENELEC
> membership rests on the general cross-membership statement rather than a
> name-checked list (corrected 2026-11-28, see below). `verification: primary-source`. ⚠ `coverage: low`.

## Description

NBN is the national standardization body of Belgium, confirmed by name in
CEN's own current member list.

## Belgium's standards body, and what it is not

NBN is Belgium's national standardization body, its CEN member and its ISO
member body.

**Corrected 2026-11-28** (roadmap #501, `discovery/unresolved.md` row #187):
CENELEC's own member list (standards.cencenelec.eu, `p=CENELEC:5`), read
directly, names **CEB-BEC**, the Comité Electrotechnique Belge/Belgisch
Elektrotechnisch Comité, as Belgium's CENELEC member, not NBN. The
`participates-in` [[EU-CENELEC]] edge this entity carried rested only on the
general statement that CEN and CENELEC share a country set, and is removed.
CEB-BEC is not an Atlas entity. ISO's own member list on committee.iso.org,
read the same day, names NBN as Belgium's member body, so a
`participates-in` [[INTL-ISO]] edge is now asserted.

## Not modelled

- Any **standard** NBN maintains. That is now true of **seven** national
  standards bodies in the Atlas — [[DE-DIN]], [[NL-NEN]], [[GB-BSI]],
  [[IE-NSAI]] and the three others added with this one — none of which
  maintains a single document the Atlas holds. The exception is
  [[INTL-IDS-RAM]], which reaches [[DE-DIN]] from the other direction.
- NBN's **relationship to [[EU-ETSI]]**, which only [[GB-BSI]] carries.

## Relationships

- `participates-in` [[EU-CEN]] — confirmed by name in CEN's member list.
- `participates-in` [[INTL-ISO]] — ISO's own member list (2026-11-28).
- No CENELEC edge: Belgium's CENELEC member is CEB-BEC (see above).

## Sources

Two of three read directly this pass — the general CEN-CENELEC standards
page and the CEN member list, which names NBN. `nbn.be` itself was not
reachable this pass.
