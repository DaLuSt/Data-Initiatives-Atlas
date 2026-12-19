---
id: LU-LOI-PROTECTION-DONNEES
type: act
name: "Loi du 1er août 2018 portant organisation de la Commission nationale pour la protection des données et du régime général sur la protection des données"
name_en: "Luxembourg GDPR Implementation Act"
alternative_names:
  - "Loi 'Protection des données'"
  - Luxembourg GDPR Implementation Act
description: >
  Luxembourg act of 1 August 2018 organising the Commission nationale pour
  la protection des données (CNPD) and implementing the general data
  protection framework set by the GDPR at national level. Published as
  Mémorial A No. 686.

level: national
country: LU
region: EU

status: active
rank: ordinary
confidence: high
coverage: medium
verification: primary-source

start_date: 2018-08-20
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - LU-CNPD
related_entities:
  - EU-GDPR
  - LU-LOI-DONNEES-PENAL-2018
relationships:
  - type: implements-requirement-from
    target: EU-GDPR
    source: fact
    evidence: "Confirmed by reading cnpd.public.lu's own 'Droit luxembourgeois' legislation page directly (2026-09-05), which lists two distinct laws both dated 1 August 2018: this one, cited there as 'Loi du 1er août 2018 portant organisation de la Commission nationale pour la protection des données et du régime général sur la protection des données' (Mémorial A reference a686), and a second, separate law on data protection in criminal and national-security matters (a689, implementing the Law Enforcement Directive 2016/680 — not this entity). **Confirmed directly 2026-09-30**: `data.legilux.public.lu`'s filestore subdomain (the workaround documented in discovery/unresolved.md's known-blocks table, already used for LU-LOI-DONNEES-PENAL-2018) serves the Mémorial A No. 686 PDF in full. Article 1(1) states the law and règlement (UE) 2016/679 together govern personal-data processing in Luxembourg; Article 72 expressly repeals 'la loi modifiée du 2 août 2002 relative à la protection des personnes à l'égard du traitement des données à caractère personnel', and Article 73 confirms the CNPD continues that 2002-created body's legal personality."
    confidence: high
    valid_from: 2018-08-20
    valid_until: null
  - type: applies-to
    target: LU-CNPD
    source: fact
    evidence: "The act's own title, confirmed by reading cnpd.public.lu's 'Droit luxembourgeois' page directly (2026-09-05), states it is 'portant organisation de la Commission nationale pour la protection des données' (organising the National Commission for Data Protection). **Confirmed directly 2026-09-30** via the Mémorial A No. 686 PDF itself (data.legilux.public.lu filestore): Article 3 states 'La Commission nationale pour la protection des données, désignée ci-après par le terme «CNPD», est un établissement public indépendant doté de la personnalité juridique' (an independent public institution with legal personality)."
    confidence: high
    valid_from: 2018-08-20
    valid_until: null

identifiers:
  eli: "https://data.legilux.public.lu/eli/etat/leg/loi/2018/08/01/a686/jo"
sources:
  - title: "Droit luxembourgeois — CNPD"
    url: "https://cnpd.public.lu/fr/legislation/droit-lux.html"
    publisher: "Commission nationale pour la protection des données (CNPD)"
    accessed: "2026-09-05"
  - title: "Loi du 1er août 2018 portant organisation de la Commission nationale pour la protection des données et du régime général sur la protection des données"
    url: "https://legilux.public.lu/eli/etat/leg/loi/2018/08/01/a686/jo"
    publisher: "Journal Officiel du Grand-Duché de Luxembourg (Legilux)"
    note: "The main legilux.public.lu site is a JavaScript single-page application with no static content; the act's own text was read directly 2026-09-30 via the filestore mirror below instead."
  - title: "Mémorial A N° 686 du 16 août 2018 (PDF, full text)"
    url: "https://data.legilux.public.lu/filestore/eli/etat/leg/loi/2018/08/01/a686/jo/fr/pdfa/eli-etat-leg-loi-2018-08-01-a686-jo-fr-pdfa.pdf"
    publisher: "Journal Officiel du Grand-Duché de Luxembourg (Legilux)"
    accessed: "2026-09-30"
  - title: "Legilux SPARQL endpoint — record of a686"
    url: "https://data.legilux.public.lu/sparqlendpoint"
    publisher: "Journal Officiel du Grand-Duché de Luxembourg (Legilux)"
    accessed: "2026-11-28"
    note: "Queried directly for the act <http://data.legilux.public.lu/eli/etat/leg/loi/2018/08/01/a686/jo>: jolux:dateDocument 2018-08-01, jolux:publicationDate 2018-08-16, jolux:dateEntryInForce 2018-08-20."
  - title: "Loi du 23 décembre 2016 concernant le Journal officiel du Grand-Duché de Luxembourg"
    url: "https://data.legilux.public.lu/filestore/eli/etat/leg/loi/2016/12/23/n25/jo/fr/html/eli-etat-leg-loi-2016-12-23-n25-jo-fr-html.html"
    publisher: "Journal Officiel du Grand-Duché de Luxembourg (Legilux)"
    accessed: "2026-11-28"
    note: "Read directly: Article 4, acts published in the Journal officiel are binding 'le quatrième jour qui suit le jour de leur publication au Journal officiel, à moins qu'un autre délai n'ait été fixé dans l'acte'."
---

# Loi du 1er août 2018 (Luxembourg GDPR implementation)

> **Created 2026-09-05**, closing the gap `discovery/unresolved.md` and
> [[LU-CNPD]] itself had flagged: every other member state in the Atlas
> already carried a modelled national GDPR implementing act, and
> Luxembourg's was the one exception, sourced only to a date with no
> entity behind it.
>
> **Narrowed 2026-09-13**: the companion Mémorial A No. 689 law this
> entity named but left unmodelled is now [[LU-LOI-DONNEES-PENAL-2018]] —
> see "Not modelled" below.
>
> **Closed 2026-09-30**: `legilux.public.lu`'s own JavaScript shell
> remains unreadable, but its `data.legilux.public.lu` filestore mirror
> (the same workaround already used for LU-LOI-DONNEES-PENAL-2018) serves
> the Mémorial A No. 686 PDF directly, confirming the act's own text —
> its scope (Article 1), the CNPD's legal form (Article 3) and the 2002
> predecessor's repeal (Article 72) — rather than only its title via
> CNPD's own page.

> **Date corrected 2026-11-28** (roadmap #775). `start_date` was the date of the law (1 August 2018); it is now the
> date of entry into force, **20 August 2018**, which Legilux's own metadata records (`jolux:dateEntryInForce`,
> queried on its SPARQL endpoint). The act has no article on entry into force; it was published in the Mémorial A of
> 16 August 2018, and the Journal officiel law of 23 December 2016 (Article 4, read directly) makes acts binding on
> the fourth day after publication unless the act sets another period.

## Description

Luxembourg's national implementation of the GDPR, dated **1 August
2018** and published as **Mémorial A No. 686**. Confirmed by reading
cnpd.public.lu's own "Droit luxembourgeois" legislation page directly:
the page lists this act by its full official title and distinguishes it
from a second, separate law of the same date (Mémorial A No. 689) that
implements the Law Enforcement Directive (2016/680) in criminal and
national-security matters — a different instrument, not modelled here or
anywhere else in the Atlas yet.

[[LU-CNPD]] previously sourced only the **date** (1 August 2018) via an
ELI URL fragment on its own "Législation" page, without a confirmed
official title — `legilux.public.lu` itself, which would carry the act's
full text, is a JavaScript single-page application returning no static
content to this environment's fetch tooling, on both this pass and the
2026-08-25 pass that first found the date. The official title above comes
from CNPD's own page, not from Legilux directly.

**Confirmed directly 2026-09-30**: `data.legilux.public.lu`'s filestore
mirror serves the Mémorial A No. 686 PDF's full text. Article 1(1) opens
by naming both this law and Regulation (EU) 2016/679 as the governing
texts for personal-data processing in Luxembourg; Article 3 establishes
the CNPD as "un établissement public indépendant doté de la personnalité
juridique" (an independent public institution with legal personality);
Article 72 repeals the 2 August 2002 predecessor act; and Article 73
confirms the CNPD continues that 2002 body's legal personality and staff.

## The seventh national GDPR instrument

| Instrument | Country | Type |
|---|---|---|
| [[NL-UAVG]] | NL | `implements-requirement-from` |
| [[DE-BDSG]] | DE | `implements-requirement-from` |
| [[ES-LOPDGDD]] | ES | `implements-requirement-from` |
| [[PL-ODO]] | PL | `implements-requirement-from` |
| [[IE-DPA-2018]] | IE | `implements-requirement-from` |
| **LU-LOI-PROTECTION-DONNEES** | **LU** | `implements-requirement-from` |
| [[NO-PERSONOPPLYSNINGSLOVEN]] | NO | `implements-requirement-from` — via the EEA |
| [[GB-UK-GDPR]] | GB | `derived-from` |
| [[CH-REVDSG]] | CH | `aligned-with` |

## Not modelled

- The act's full **section-level content** beyond what is cited above —
  its 76 articles cover the CNPD's detailed powers and procedures, and
  numerous Luxembourg-specific derogations (e.g. the workplace-monitoring
  provisions at Article 71, which amend the Code du travail) that this
  entity does not attempt to catalogue exhaustively.
- The **2002 predecessor act** the 2018 law repeals — now confirmed
  directly (Article 72, "la loi modifiée du 2 août 2002... est abrogée")
  rather than only via a WebSearch cross-check, but still not itself
  modelled as a separate Atlas entity.

**Closed 2026-09-13**: the Mémorial A No. 689 law of the same date is now
[[LU-LOI-DONNEES-PENAL-2018]], sourced by reading the Journal Officiel's
own text directly via Legilux's filestore subdomain — a workaround for
`legilux.public.lu`'s own JavaScript single-page shell, confirmed
unreadable across two prior passes.

## Relationships

- `implements-requirement-from` [[EU-GDPR]].
- `applies-to` [[LU-CNPD]], which it organises.

## Sources

Three sources, all now read directly: CNPD's own legislation page and,
as of 2026-09-30, the Mémorial A No. 686 PDF itself via
`data.legilux.public.lu`'s filestore mirror — `legilux.public.lu`'s main
site remains a JavaScript SPA with no static content.
