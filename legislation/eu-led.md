---
id: EU-LED
type: directive
name: Directive (EU) 2016/680
alternative_names:
  - Law Enforcement Directive
  - LED
  - Data Protection Law Enforcement Directive
description: >
  EU directive on the protection of natural persons with regard to the
  processing of personal data by competent authorities for the purposes
  of the prevention, investigation, detection or prosecution of criminal
  offences or the execution of criminal penalties, and on the free
  movement of such data. Adopted 27 April 2016 alongside the GDPR, which
  it complements: the GDPR governs general data processing, while this
  Directive governs processing by law enforcement authorities for
  criminal-justice purposes. Requires member states to designate
  independent supervisory authorities and to transpose its rules into
  national law, unlike the directly-applicable GDPR.

level: regional
country: null
region: EU

status: active
rank: ordinary
confidence: medium
coverage: low
verification: primary-source

start_date: 2016-05-05
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-GDPR
  - IE-DPA-2018
  - EU-UK-ADEQUACY
  - LU-LOI-DONNEES-PENAL-2018
relationships:
  - type: references
    target: EU-GDPR
    source: fact
    evidence: "Directive (EU) 2016/680, read directly 2026-11-18 from the Official Journal text (Publications Office, CELEX 32016L0680): Article 9(1), where personal data collected for law enforcement purposes are processed for other purposes, 'Regulation (EU) 2016/679 shall apply unless the processing is carried out in an activity which falls outside the scope of Union law'; Article 9(2), where competent authorities perform other tasks, 'Regulation (EU) 2016/679 shall apply to processing for such purposes'. First recorded 2026-09-12 as `related-to` (two instruments dividing one subject by scope, adopted the same day, 27 April 2016); retyped 2026-11-18 (roadmap #774) to `references`, because the Directive names the GDPR to hand over the processing it does not cover. Neither implements nor governs the other, which is still true."
    confidence: high
    valid_from: 2016-05-05
    valid_until: null

sources:
  - title: "CELEX 32016L0680 — Publications Office metadata (CELLAR), date of document and date of entry into force"
    url: "https://publications.europa.eu/resource/celex/32016L0680"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-28"
    note: "Read directly through the Publications Office's SPARQL endpoint (publications.europa.eu/webapi/rdf/sparql): cdm:work_date_document 2016-04-27, cdm:resource_legal_date_entry-into-force 2016-05-05."
  - title: "Directive (EU) 2016/680, Article 9, Official Journal text"
    url: "https://publications.europa.eu/resource/celex/32016L0680"
    publisher: "Publications Office of the European Union"
    accessed: "2026-11-18"
  - title: "Directive (EU) 2016/680 of the European Parliament and of the Council of 27 April 2016"
    url: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016L0680"
    publisher: "EUR-Lex"
    accessed: "2026-09-12"
---

# Directive (EU) 2016/680 — Law Enforcement Directive

> **Corrected 2026-11-28** (roadmap #775): `start_date` is the date of entry into force, **5 May 2016**, from the Publications Office's own metadata for CELEX 32016L0680; it was 2016-04-27, the date of the act itself.

> **Created 2026-09-12**, closing `discovery/unresolved.md` row #119: the
> Directive was named on [[IE-DPA-2018]] (Part 5 transposes it) and on
> [[EU-UK-ADEQUACY]] (one of its two legal bases) but left unmodelled
> since the UK batch. Read directly via EUR-Lex's TXT/HTML URL form,
> which works where other CELEX URL forms return a generic "today's
> Official Journal" redirect (a block already logged in
> `discovery/unresolved.md` row #223).

## Description

Confirmed by reading `eur-lex.europa.eu`'s own text of CELEX:32016L0680
directly: **Directive (EU) 2016/680**, adopted **27 April 2016** — the
same day as [[EU-GDPR]] — governs "the protection of natural persons with
regard to the processing of personal data by competent authorities for
the purposes of the prevention, investigation, detection or prosecution
of criminal offences or the execution of criminal penalties." Unlike the
directly-applicable GDPR, it requires member states to **transpose** its
rules into national law and to designate independent supervisory
authorities.

## Complementary to the GDPR, not implementing it

The two instruments divide the same subject matter by scope: the GDPR
covers general data processing by public and private bodies, while this
Directive covers **law enforcement processing** for criminal-justice
purposes — with the GDPR reasserting itself when a law enforcement body
processes data outside that specific mandate. Neither implements nor is
governed by the other, so the relationship recorded here is `related-to`.

## Where it surfaces in the Atlas

- [[IE-DPA-2018]] — **Part 5** of the Irish Data Protection Act 2018
  transposes this Directive, per that entity's own "Not modelled" note.
- [[EU-UK-ADEQUACY]] — one of the two legal bases (alongside the GDPR)
  for the European Commission's UK adequacy decisions, renewed
  19 December 2025.
- [[LU-LOI-DONNEES-PENAL-2018]] — Luxembourg's companion act to
  [[LU-LOI-PROTECTION-DONNEES]], transposing this Directive for criminal
  and national-security data processing, created 2026-09-13.

## Relationships

- `references` [[EU-GDPR]] — complementary EU data-protection instrument,
  adopted the same day, dividing scope by processing purpose rather than
  one implementing the other. Article 9(1) and (2) name the GDPR as the law
  for processing outside the law-enforcement purposes (read directly
  2026-11-18; `related-to` until then).

[[IE-DPA-2018]] carries the inverse `implements-requirement-from` edge
pointing here, and [[EU-UK-ADEQUACY]] a second `governed-by` edge
alongside its existing one to [[EU-GDPR]] — both added on their own
files in this same batch, closing row #119 in full.

## Not modelled

- The Directive's substantive chapters (data subject rights, controller
  obligations, transfers to third countries) beyond the scope-dividing
  fact recorded above.

## Sources

Listed in frontmatter, read directly 2026-09-12.
