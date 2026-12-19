---
id: BE-BIM-COMMISSIE
type: organisation
name: "Bestuurlijke commissie belast met het toezicht op de specifieke en uitzonderlijke methoden voor het verzamelen van gegevens door de inlichtingen- en veiligheidsdiensten"
alternative_names:
  - BIM-commissie
  - Commission BIM
  - Commission administrative chargée de la surveillance des méthodes spécifiques et exceptionnelles de recueil des données
description: >
  Belgian administrative commission overseeing the specific and
  exceptional data-collection methods available to VSSE and ADIV,
  established by the law of 4 February 2010. Composed of magistrates —
  three permanent members and three alternates — it must give a binding
  conforming opinion before a head of service may authorise an
  exceptional method, and can suspend methods found unlawful.

level: national
country: BE
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source

start_date: 2010-02-04
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-NATIONAL-SECURITY
organisations: []
related_entities:
  - BE-WET-BIM-2010
  - BE-WIV-1998
  - BE-VSSE
  - BE-ADIV
relationships:
  - type: governed-by
    target: BE-WET-BIM-2010
    source: fact
    evidence: "CLOSES A PREVIOUSLY-FLAGGED GAP (BE-WIV-1998's own body text). Confirmed by reading etaamb.openjustice.be's own official text of the law directly (2026-09-06): the commission is created by this Act to oversee the specific and exceptional methods it introduces (Article 18/2)."
    confidence: high
    valid_from: 2010-02-04
    valid_until: null
  - type: applies-to
    target: BE-VSSE
    source: fact
    evidence: "The Act's own text, read directly, establishes the commission's oversight of exceptional methods used by 'de inlichtingen- en veiligheidsdiensten' (the intelligence and security services) generally, and the Atlas holds two such services, VSSE and ADIV, both constituted by the same organic law (BE-WIV-1998) the BIM-wet amends."
    confidence: medium
    valid_from: 2010-02-04
    valid_until: null
  - type: applies-to
    target: BE-ADIV
    source: fact
    evidence: "The Act's own text, read directly, establishes the commission's oversight of exceptional methods used by 'de inlichtingen- en veiligheidsdiensten' (the intelligence and security services) generally, and the Atlas holds two such services, VSSE and ADIV, both constituted by the same organic law (BE-WIV-1998) the BIM-wet amends."
    confidence: medium
    valid_from: 2010-02-04
    valid_until: null

sources:
  - title: "Wet van 04/02/2010 betreffende de methoden voor het verzamelen van gegevens door de inlichtingen- en veiligheidsdiensten"
    url: "https://etaamb.openjustice.be/nl/wet-van-04-februari-2010_n2010009144.html"
    publisher: "etaamb / OpenJustice (Belgisch Staatsblad)"
    accessed: "2026-12-19"
  - title: "Huishoudelijk Reglement van de bestuurlijke commissie belast met het toezicht op de specifieke en uitzonderlijke methoden voor het verzamelen van gegevens door de inlichtingen- en veiligheidsdiensten"
    url: "https://etaamb.openjustice.be/nl/huishoudelijk-reglement_n2016009377.html"
    publisher: "etaamb / OpenJustice (Belgisch Staatsblad)"
    accessed: "2026-12-19"
---

# BIM-commissie

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 2 cited sources opened again; every passage this entity quotes from them was found again, unchanged.

> **Created 2026-09-06**, closing a gap [[BE-WIV-1998]] flagged
> explicitly: "Belgium appears with an organic act and an oversight act
> but no authorisation regime." Both the founding act's own text and the
> commission's own Rules of Procedure were read directly.

## Description

Confirmed by reading etaamb.openjustice.be's own text of [[BE-WET-BIM-2010]]
directly: the commission oversees the "specifieke en uitzonderlijke
methoden" (specific and exceptional methods) that Article 18/2 of
[[BE-WIV-1998]] permits. Its composition: **three permanent members and
three alternates, all magistrates** — one from the public prosecutor's
office and two judges, one of whom is an investigating magistrate who
chairs the commission. Members must be at least 40 years old, have five
years' relevant experience, and hold a "very secret" security clearance.

## A binding gate, not an opinion

The head of a service may authorise an exceptional method only "na
eensluidend advies van de commissie" — after the commission's
**conforming (unanimous) opinion**. Confirmed by reading the Act's own
text directly, this is a **binding pre-authorisation requirement**, not
an advisory opinion the executive can override — the same shape as
[[NL-TIB]]'s decision, and a sharper counterweight than [[FR-CNCTR]]'s
opinion to the Prime Minister. The commission also monitors methods once
in use and can suspend those found unlawful.

## Belgium's third instrument, and its third body

[[BE-WIV-1998]] (1998) constitutes the services; [[BE-TOEZICHTSWET-1991]]
(1991) constitutes the parliamentary overseer, [[BE-COMITE-I]]; and now
[[BE-WET-BIM-2010]] (2010) constitutes the authorisation gate, this
commission. Three statutes, three distinct functions, spanning twelve
years — a finer-grained separation than the single-instrument countries
in this Atlas (e.g. [[NL-WIV-2017]], which fuses all three).

## Not modelled

- The **Royal Decree of 12 October 2010**, a complementary implementing
  instrument named in the commission's own Rules of Procedure.
- The commission's **relationship to [[BE-COMITE-I]]** — both are
  oversight bodies under different statutes, and no source read this
  pass states how the ex-ante authorisation function and the
  parliamentary review function interact procedurally.

## Relationships

- `governed-by` [[BE-WET-BIM-2010]].
- `applies-to` [[BE-VSSE]] and [[BE-ADIV]].

## Sources

Listed in frontmatter, both read directly 2026-09-06.
