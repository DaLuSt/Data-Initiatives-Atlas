---
id: DE-G10-KOMMISSION
type: organisation
name: G10-Kommission
name_en: "G 10 Commission"
alternative_names:
  - "G 10 Commission"
  - G 10-Kommission
description: >
  Independent German body that decides on the legality and necessity of
  restriction measures under the Artikel 10-Gesetz (G10) and exercises
  control over the federal intelligence services' collection, processing
  and use of personal data obtained under that act. Its members are
  appointed by the Parlamentarisches Kontrollgremium for the duration of
  a Bundestag legislative period.

level: national
country: DE
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: 2001-06-26
end_date: null
last_verified: "2026-12-28"
previous_version: null
successor: null

domains:
  - DOMAIN-NATIONAL-SECURITY
organisations: []
related_entities:
  - DE-G10
  - DE-PKGR
  - DE-BND
  - DE-BFV
  - DE-BAMAD
relationships:
  - type: governed-by
    target: DE-G10
    source: fact
    evidence: "CLOSES A PREVIOUSLY-FLAGGED GAP on DE-G10 and DE-PKGR. gesetze-im-internet.de's own text of the G10 act returned HTTP 503 on repeated attempts this pass; bundestag.github.io's community-maintained statute mirror, read directly, substitutes: Section 15(1) establishes the G10-Kommission ('Die G 10-Kommission besteht aus dem Vorsitzenden, der die Befähigung zum Richteramt besitzen muss, und drei Beisitzern sowie vier stellvertretenden Mitgliedern...'), and Section 15(5) gives it the decision authority quoted in the description."
    confidence: medium
    valid_from: 2001-06-26
    valid_until: null
  - type: applies-to
    target: DE-BND
    source: fact
    evidence: "The G10-Kommission's Section 15(5) mandate — control over all collection, processing and use of personal data that the federal intelligence services obtain under the act — covers all three federal services, per bundestag.github.io's mirror of the statute text, read directly. DE-BND is one of the three named in that same section's context via DE-G10's own scope."
    confidence: medium
    valid_from: 2001-06-26
    valid_until: null
  - type: applies-to
    target: DE-BFV
    source: fact
    evidence: "Same Section 15(5) mandate as the DE-BND edge — the G10-Kommission's control covers all three federal services under DE-G10's scope."
    confidence: medium
    valid_from: 2001-06-26
    valid_until: null
  - type: applies-to
    target: DE-BAMAD
    source: fact
    evidence: "Same Section 15(5) mandate as the DE-BND edge — the G10-Kommission's control covers all three federal services under DE-G10's scope."
    confidence: medium
    valid_from: 2001-06-26
    valid_until: null

sources:
  - title: "Gesetz zur Reform des Nachrichtendienstrechts vom 22. Dezember 2026 (BGBl. 2026 I Nr. 429)"
    url: "https://www.recht.bund.de/bgbl/1/2026/429/regelungstext.pdf?__blob=publicationFile&v=1"
    publisher: "Bundesministerium der Justiz und für Verbraucherschutz (Bundesgesetzblatt)"
    accessed: "2026-12-28"
  - title: "Bodies exercising scrutiny — German Bundestag"
    url: "https://www.bundestag.de/en/committees/bodies/scrutiny"
    publisher: "German Bundestag"
    accessed: "2026-12-25"
  - title: "G 10 — Gesetz zur Beschränkung des Brief-, Post- und Fernmeldegeheimnisses (§ 15)"
    url: "https://bundestag.github.io/gesetze/g/g10_2001/"
    publisher: "Deutscher Bundestag (community-maintained statute mirror)"
    accessed: "2026-12-25"
  - title: "G 10 — Gesetz zur Beschränkung des Brief-, Post- und Fernmeldegeheimnisses"
    url: "https://www.gesetze-im-internet.de/g10_2001/BJNR125410001.html"
    publisher: "Bundesministerium der Justiz / juris (Gesetze im Internet)"
    note: "Confirmed unreachable this pass: HTTP 503 on repeated attempts."
  - title: "Artikel 10-Gesetz"
    url: "https://de.wikipedia.org/wiki/Artikel_10-Gesetz"
    publisher: "Wikipedia"
    accessed: "2026-09-05"
  - title: "Gesetzesbeschluss des Deutschen Bundestages: Gesetz zur Reform des Nachrichtendienstrechts, Bundesrat printed paper 694/26, PDF"
    url: "https://dserver.bundestag.de/brd/2026/0694-26.pdf"
    publisher: "Bundesrat"
    accessed: "2026-12-25"
  - title: "Entwurf eines Gesetzes zur Reform des Nachrichtendienstrechts, Bundestag printed paper 21/7868, PDF"
    url: "https://dserver.bundestag.de/btd/21/078/2107868.pdf"
    publisher: "Deutscher Bundestag"
    accessed: "2026-12-25"
---

# G10-Kommission

> **Its task is due to end on 31 December 2026; checked 2026-12-25** (roadmap #1096). The reform of intelligence law passed on 13 November
> 2026 repeals the act the Commission rests on ([[DE-G10]]) from that day, and strikes it from the list of bodies in another act ("In Absatz
> 3 wird die Angabe „, die G 10-Kommission“ gestrichen"). The government's bill counts on "den Wegfall der Zuständigkeiten" of the
> Commission; its reviews move to [[DE-UKR]]. **Published 2026-12-28** as BGBl. 2026 I Nr. 429, read the same day, in force on 31 December 2026; the
> status has to change after that (`discovery/unresolved.md`, row #304).


> **Created 2026-09-05**, closing a gap [[DE-G10]] and [[DE-PKGR]] both
> flagged: "Germany appears here with two oversight bodies where it has
> at least three."

## Description

The G10-Kommission is the independent body that decides, before and
after the fact, on the **legality and necessity** of measures restricting
the privacy of correspondence, post and telecommunications under
[[DE-G10]]. Confirmed by reading bundestag.github.io's mirror of the
statute directly: § 15(1) constitutes the Commission of a chairperson
(who must be qualified for judicial office), three assessors and four
alternate members; § 15(5) gives it decision authority over "the
legality and necessity of restriction measures" and control over "the
entire collection, processing and use of personal data obtained under
this act by federal intelligence services."

de.wikipedia.org's dedicated article, read directly and independently,
corroborates in its own words: the Commission "decides ex officio, as an
independent organ bound by no instructions, on the necessity and
permissibility of all restriction measures undertaken by the
intelligence services."

## Appointed by the PKGr, distinct from it

Members are selected by [[DE-PKGR]] — the Parlamentarisches
Kontrollgremium — after consulting the Federal Government, and serve for
the duration of a Bundestag legislative period. The two bodies are
related but distinct in kind, the same distinction [[DE-PKGR]]'s own
entry already draws between itself and [[DE-UKR]]:

- **PKGr**: parliamentarians, political accountability, oversight of
  expenditure and general activity.
- **G10-Kommission**: judicially-qualified independent members,
  legality review of individual measures — Germany's analogue to
  [[NL-TIB]]'s binding prior review and the UK's [[GB-IPCO]] double lock,
  though for the G10 power specifically rather than the whole
  investigatory-powers range.

The Commission meets at least monthly and operates under strict
confidentiality requirements, per the mirror's own text.

## The third German oversight body, now modelled

Germany's federal intelligence oversight has (at least) three layers:
[[DE-PKGR]] (parliamentary), [[DE-UKR]] (legality review of BND
measures specifically, under a separate 2022 reform), and this
Commission (legality review of G10 interception measures across all
three services). This entity closes the gap both [[DE-G10]] and
[[DE-PKGR]] flagged: Germany no longer appears with only two oversight
bodies modelled.

## Not modelled

- The Commission's precise composition procedure and current membership.
- Its relationship to [[DE-UKR]], which reviews a different, narrower
  set of BND-specific measures under a separate 2022 reform — no source
  read states how the two bodies' remits interact where they might
  overlap.

## Relationships

- `governed-by` [[DE-G10]].
- `applies-to` [[DE-BND]], [[DE-BFV]] and [[DE-BAMAD]].

## Sources

Two of three read directly. `gesetze-im-internet.de`'s own text of the
G10 act returned HTTP 503 on repeated attempts this pass; the
`bundestag.github.io` mirror substitutes and de.wikipedia.org
independently corroborates.
