---
id: LI-DSG
type: act
name: Datenschutzgesetz (Liechtenstein)
alternative_names:
  - DSG
  - Liechtenstein Data Protection Act
description: >
  Liechtenstein's data protection act of 4 October 2018, in force since
  1 January 2019. The General Data Protection Regulation became directly
  applicable in Liechtenstein through the EEA Agreement on 20 July 2018,
  following its incorporation by Decision of the EEA Joint Committee
  No 154/2018; the DSG supplements it by exercising the national opening
  clauses, in areas including employment data, journalistic expression,
  video surveillance, national identification numbers and criminal-conviction
  data. It designates the Datenschutzstelle as the supervisory authority, and
  is modelled on the German Federal Data Protection Act rather than on Swiss
  law.

level: national
country: LI
region: null

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source

start_date: 2019-01-01
end_date: null
last_verified: "2026-09-05"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - LI-DATENSCHUTZSTELLE
related_entities:
  - EU-GDPR
  - INTL-EEA-JCD-154-2018
  - LI-DATENSCHUTZSTELLE
  - DE-BDSG
relationships:
  - type: supplements
    target: EU-GDPR
    source: fact
    evidence: "Confirmed verbatim by reading datenschutzstelle.li's own 'Nationale Gesetze' page directly (2026-08-22): 'Liechtenstein nutzte diesen Gestaltungsspielraum mit der Totalrevision des Datenschutzgesetzes, welches seit dem 1. Januar 2019 in Kraft ist. Datenschutzgesetz (DSG) vom 4. Oktober 2018' (Liechtenstein used this latitude with the total revision of the Data Protection Act, in force since 1 January 2019; Data Protection Act (DSG) of 4 October 2018) — the authority's own page confirms the exact dates directly, not only a law firm's commentary. Corroborated by reading naegele.law's German-language text directly, which resolves a typo in the same page's English translation: the English says 'passed on October 2th of 2018 and came into force on January 1st of 2018', but the German original states 'diese am 4. Oktober 2018 verabschiedet. Das revidierte DSG trat am 1. Januar 2019 in Kraft' — 4 October 2018 and 1 January 2019, matching the DSS's own page and this entity's dates exactly. The GDPR's direct applicability in Liechtenstein from 20 July 2018 through the EEA Agreement is confirmed by the same naegele.law page: 'Seit dem 20. Juli 2018 ist die Europäische Datenschutz-Grundverordnung (DSGVO) ... in Liechtenstein anwendbar.' gdprhub.eu's 'Data Protection in Liechtenstein' page was also read directly and confirms the DSG by name as the national implementation law, though most of its own sections are unfilled stubs. `supplements` replaces `implements-requirement-from` as of 2026-09-05, when the type was added specifically for this entity: the DSG exercises the GDPR's national opening clauses after the GDPR became directly applicable in Liechtenstein — it does not transpose an obligation, which is what `implements-requirement-from` claims."
    confidence: medium
    valid_from: 2019-01-01
    valid_until: null
  - type: references
    target: INTL-EEA-JCD-154-2018
    source: fact
    evidence: "Confirmed by reading naegele.law directly (2026-08-22): 'Seit dem 20. Juli 2018 ist die Europäische Datenschutz-Grundverordnung (DSGVO) ... in Liechtenstein anwendbar' — the GDPR's direct applicability in Liechtenstein from 20 July 2018, via its incorporation into Annex XI of the EEA Agreement by Decision of the EEA Joint Committee No 154/2018 of 6 July 2018, already read directly on eur-lex.europa.eu in an earlier pass (see [[INTL-EEA-JCD-154-2018]])."
    confidence: medium
    valid_from: 2018-07-20
    valid_until: null

sources:
  - title: "Nationale Gesetze — Datenschutzstelle Liechtenstein"
    url: "https://www.datenschutzstelle.li/rechtsgrundlagen/nationale-gesetze"
    publisher: "Datenschutzstelle Liechtenstein"
    accessed: "2026-08-22"
  - title: "Liechtenstein & the GDPR"
    url: "https://www.naegele.law/archiv/liechtenstein-the-gdpr"
    publisher: "NÄGELE Rechtsanwälte GmbH"
    accessed: "2026-08-22"
  - title: "Data Protection in Liechtenstein"
    url: "https://gdprhub.eu/index.php?title=Data_Protection_in_Liechtenstein"
    publisher: "GDPRhub — noyb"
    accessed: "2026-08-22"
  - title: "Decision of the EEA Joint Committee No 154/2018 of 6 July 2018"
    url: "https://eur-lex.europa.eu/eli/dec/2018/1022/oj"
    publisher: "EUR-Lex — Publications Office of the European Union"
    accessed: "2026-08-22"
  - title: "Datenschutzgesetz (DSG) vom 4. Oktober 2018, LGBl. 2018 Nr. 272, consolidated text of 1 April 2026"
    url: "https://www.gesetze.li/konso/2018272000"
    publisher: "Lilex, Rechtsdienst der Regierung, Liechtenstein"
    accessed: "2026-12-22"
---

# Datenschutzgesetz (Liechtenstein)

> **Verified 2026-08-22.** All four cited pages were read directly. A
> finding: `naegele.law`'s own English translation contains two date
> typos ("October 2th", "January 1st of 2018") that its German original
> on the same page does not — "4. Oktober 2018" and "1. Januar 2019" —
> and the DSS's own "Nationale Gesetze" page confirms the German dates
> independently. This entity follows the corrected dates, sourced from
> two independent readings rather than the flawed English machine/human
> translation.
>
> **Updated 2026-09-05.** `discovery/candidates.md` had flagged this
> entity's own note — "no better type exists — a `supplements` type would
> have exactly one instance" — as an open ontology gap. The `supplements`
> type is now added to `metadata/relationship-types.md`, with this entity
> as its motivating example, and the edge below is updated from
> `implements-requirement-from` accordingly.

> **Read in the official text 2026-12-22** (Lilex, in a browser): Article 91 gives 1 January 2019, Article 9 designates the
> Datenschutzstelle, and Article 1(2) adds that the act also transposes Directive (EU) 2016/680.

## Description

Liechtenstein's data protection act, enacted **4 October 2018** and in force
since **1 January 2019**. It designates [[LI-DATENSCHUTZSTELLE]] as the
supervisory authority.

Its function is **supplementary, not transposing**. [[EU-GDPR]] became
directly applicable in Liechtenstein on **20 July 2018** through the EEA
Agreement; the DSG exercises the GDPR's **national opening clauses** in
areas the regulation leaves to member-state law:

- employment data
- journalistic expression
- video surveillance
- national identification numbers
- criminal-conviction data

The sources also note that it is **modelled on the German
Bundesdatenschutzgesetz** rather than on Swiss law — which, for a state in
customs and currency union with Switzerland, is a choice worth recording.

## A translation error in the source, not in the Atlas

Confirmed by reading naegele.law directly (2026-08-22): the page's own
English translation states the DSG "was passed on October 2th of 2018
and came into force on January 1st of 2018" — both wrong, and the
second internally impossible, since an act cannot come into force
before it is passed. The same page's German original, read the same
pass, is unambiguous: "diese am 4. Oktober 2018 verabschiedet. Das
revidierte DSG trat am 1. Januar 2019 in Kraft" — passed 4 October 2018,
in force 1 January 2019. The Datenschutzstelle's own "Nationale Gesetze"
page, read independently, gives the same two dates. This entity follows
the German original and the authority's own page, not the English
machine or human translation on the same commentary page.

## The case that breaks the pattern in an informative way

The three EEA EFTA states all reached the GDPR through
[[INTL-EEA-JCD-154-2018]]. Two of them then passed acts that *give the GDPR
effect*. Liechtenstein did not need to:

| | Norway | Iceland | Liechtenstein |
|---|---|---|---|
| National act's function | gives GDPR effect | gives GDPR effect | **supplements** an already-applicable GDPR |
| GDPR applicable from | 20 July 2018 | 15 July 2018 | **20 July 2018, directly** |
| National act in force | 20 July 2018 | 15 July 2018 | **1 January 2019** — five months later |

The five-month gap is the tell. Norway's and Iceland's acts had to be in
force on the day the GDPR started to apply, because **their acts were what
made it apply**. Liechtenstein's did not, because the regulation was already
applicable and the DSG only fills in what the regulation leaves open.

This is why [[IS-PERSONUVERNDARLOG]] can say the Norwegian pattern
generalises and this entity can still be different: the *route* is identical
in all three, and the *national instrument's job* is not.

## What is not asserted

The sources describe the DSG as modelled on the German BDSG. **No
`based-on` edge to [[DE-BDSG]] is asserted.** "Modelled after" in a law-firm
commentary is a characterisation of legislative style, not a sourced statement
that the Liechtenstein legislature adapted a specific text — which is what
`based-on` claims. It is recorded here in prose and left in
`discovery/unresolved.md` for a source that says more.

## Relationships

- `supplements` [[EU-GDPR]] — added 2026-09-05, replacing
  `implements-requirement-from`. `metadata/relationship-types.md` now
  defines `supplements` specifically for this case: a national instrument
  filling in opening clauses a higher-level instrument leaves open, where
  that instrument is already directly applicable rather than being
  transposed. This entity was the type's motivating example.
- `references` [[INTL-EEA-JCD-154-2018]].

## Sources

Listed in frontmatter — the Datenschutzstelle's own register of national
laws, GDPRhub, a Liechtenstein law firm's account, and the EUR-Lex record of
the Joint Committee decision, all read directly this pass.
