# Czechia — Index

Curated navigation hub for all Czechia-scoped (`country: CZ`) entities in the
Atlas. This is a human-maintained page, not a generated one — add a wikilink
here whenever a new CZ-scoped entity is judged important enough to belong on
the country's front page (`CONTRIBUTING.md`).

Anchor entity: [[CZ]]

> **Re-verified 2026-08-26.** All seven remaining `verification:
> search-only` entities in this cluster were re-checked against primary
> sources and now carry `verification: primary-source`, alongside
> [[CZ-CSU]] from an earlier pass — Czechia's whole cluster is now
> fully re-verified. The Act's own statutory text revealed it
> implements [[EU-DGA]], and [[CZ-DATA-GOV]]'s custodian gap is closed:
> [[CZ-DIA]] both develops it today and will formally administer its
> 2028–2029 successor, the National Data Catalogue. See
> `discovery/reverification-allowlist.md`.

> **The ISO short name is `Czechia`**, with *Czech Republic* recorded as an
> alternative — the same reason the Atlas uses `GB` rather than UK.

## Organisations

- [[CZ-DIA]] — Digitální a informační agentura _(the **single information
  point** for Czechia and the node connecting Czech data to the European data
  portal)_
- [[CZ-UOOU]] — Úřad pro ochranu osobních údajů
- [[CZ-CSU]] — Český statistický úřad _(the **eleventh** [[EU-ESS]] member)_
- [[CZ-UNMZ]] — Úřad pro technickou normalizaci _(holds the **membership**;
  see below)_
  - [[CZ-CAS]] — Česká agentura pro standardizaci, does the operational
    work; `part-of` ÚNMZ since 1 Jan 2018 _(added 2026-09-06)_
- [[CZ-NUKIB]] — national cyber and information security agency _(the NCKB
  and GovCERT.CZ sit inside it)_

## Legislation

- [[CZ-ZAKON-60-2026]] — **zákon o správě dat a řízeném přístupu**, the act
  on data management and controlled access
- [[CZ-ZAKON-110-2019]] — the GDPR adaptation act _(notable for the office it
  **abolished**: the inspectors of the previous act)_
- [[CZ-ZAKON-264-2025]] — Czechia's NIS2 transposition, in effect from
  1 November 2025, repealing the 2014 Cybersecurity Act
- [[CZ-ZAKON-12-2020]] — Zákon o právu na digitální služby a o změně některých zákonů (Act on the Right to Digital Services)
- [[CZ-ZAKON-106-1999]] — Act No. 106/1999 Coll. on Free Access to Information, Czechia
- [[CZ-ZAKON-89-1995]] — Act No. 89/1995 Coll. on the State Statistical Service _(added 2026-12-26)_

## Platforms

- [[CZ-DATA-GOV]] — data.gov.cz _(`maintained-by` [[CZ-DIA]]; being
  expanded into a National Data Catalogue covering non-public data by
  2029)_

---

## EU instruments that apply in Czechia

Eighteen, recorded as `applies-in` edges on the instruments themselves.

## What Czechia added to the Atlas

**A general act on how the state manages its own data — and it names its
EU parent.**

The Atlas holds a great deal of law *about* data — data protection acts, open
data transpositions, cyber security acts. It has almost none about **how a
state manages its own data and lets others reach it**.

[[CZ-ZAKON-60-2026]] does exactly that, and names [[CZ-DIA]] as the **single
information point** and the node connecting Czech data sources to the
European data portal. Its own § 1, re-verified 2026-08-26, states directly
that it implements [[EU-DGA]] — the EU Data Governance Act — and
"substantially extends it with specific tools," including a National Data
Catalogue that folds [[CZ-DATA-GOV]] into a broader register covering
non-public as well as open data by 1 January 2029.

The nearest comparators are Dutch and are not statutes: [[NL-IBDS]] is a
strategy and [[NL-FDS]] a system. **The Netherlands built the arrangement;
Czechia legislated it.**

## A standards split no other country here has

[[CZ-UNMZ]] holds the **formal membership** at ISO, IEC, CEN and CENELEC and
the legal responsibility on behalf of the state. [[CZ-CAS]] — Česká agentura
pro standardizaci — performs the **operational work**: technical
committees, drafting, publication.

Everywhere else the member and the drafter are one body. The
`participates-in` edges are asserted on ÚNMZ, because that is what
membership means. **Closed 2026-09-06**: ČAS is now [[CZ-CAS]], `part-of`
ÚNMZ, founded under Law No. 265/2017 Coll. and operational since 1 January
2018, sourced from agenturacas.gov.cz's own page.

ČAS's own page, read 2026-08-26, complicates this further: it lists **ETSI**
alongside ISO/IEC/CEN/CENELEC among its own membership and cooperation
duties — on ČAS's page, not ÚNMZ's. Whether the ÚNMZ-holds-membership
pattern holds for ETSI too, or ETSI is the one body where ČAS itself is
the member, is not established by anything read. No [[EU-ETSI]]
relationship is asserted from either entity.

## Not modelled

- **ČAS**, as above.
- Czechia's **cyber security act** (No 181/2014) and its NIS2 successor, so
  [[CZ-NUKIB]] has no act beside it.
- **Act No 12/2020** on the right to digital services, [[CZ-DIA]]'s
  constituting statute.
- The **NCKB** as a separate body — the sources present it as a section of
  NÚKIB, not an entity.
- **Portál občana** and Czech electronic identification.
- The **regions and municipalities**.
