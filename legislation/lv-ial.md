---
id: LV-IAL
type: act
name: Informācijas atklātības likums
name_en: "Freedom of Information Law"
alternative_names:
  - IAL
  - Freedom of Information Law
  - Information Disclosure Law
description: >
  Latvian freedom-of-information act, adopted 29 October 1998 and in
  force since 20 November 1998, governing access to and re-use of
  information held by public bodies. Its own "Informatīva atsauce uz
  Eiropas Savienības direktīvām" (Informative Reference to EU
  Directives) section states it incorporates the rules of Directive
  (EU) 2019/1024 on open data and the re-use of public sector
  information — Latvia's transposing instrument for the EU Open Data
  Directive. Amendments in force from 13 June 2022 added provisions on
  high-value datasets and dynamic data required by that directive.

level: national
country: LV
region: EU

status: active
rank: ordinary
confidence: high
coverage: low
verification: primary-source

start_date: 1998-10-29
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - EU-OPEN-DATA-DIRECTIVE
  - EU-CJEU
relationships:
  - type: implements-requirement-from
    target: EU-OPEN-DATA-DIRECTIVE
    source: fact
    evidence: "Confirmed by reading likumi.lv's own text of the act directly (2026-09-25, Latvia's official legal-acts portal): its 'Informatīva atsauce uz Eiropas Savienības direktīvām' section names 'Eiropas Parlamenta un Padomes 2019. gada 20. jūnija direktīvas (ES) 2019/1024 par atvērtajiem datiem un publiskā sektora informācijas atkalizmantošanu' (the EU's Open Data and Public Sector Information Reuse Directive of 20 June 2019). The act was adopted 29 October 1998, in force 20 November 1998; amendments dated 19 May 2022, in force 13 June 2022, added 'augstvērtīgas datu kopas' (high-value datasets) and 'dinamiskie dati' (dynamic data) provisions specific to that directive's requirements. Closes the Latvia half of the scoping gap discovery/unresolved.md item #44 flagged: 'Bulgaria and Latvia still lack a modelled transposing instrument,' alongside [[BG-ZDOI]]."
    confidence: high
    valid_from: 2022-06-13
    valid_until: null
  - type: referred-to-court-over
    target: EU-CJEU
    source: fact
    evidence: "Confirmed by reading digital-strategy.ec.europa.eu's own news page directly (2026-09-25, a European Commission subdomain): 'The European Commission has just decided to refer Belgium, Bulgaria, Latvia and the Netherlands to the Court of Justice of the European Union for failing to transpose EU rules on open data and the re-use of public sector data (Directive EU 2019/1024, referred to as the Open Data Directive) into national law,' dated 15 February 2023, following the transposition deadline of 17 July 2021, a letter of formal notice in September 2021, and a reasoned opinion between April and June 2022. An eng.lsm.lv news account, also read directly, independently corroborates the same 15 February 2023 date specifically for Latvia. No source read confirms whether the resulting case was subsequently closed or withdrawn, or whether the June 2022 amendments (which predate the referral) were judged sufficient."
    confidence: high
    valid_from: 2023-02-15
    valid_until: null

sources:
  - title: "Informācijas atklātības likums"
    url: "https://likumi.lv/doc.php?id=50601"
    publisher: "Latvijas Vēstnesis (likumi.lv, Latvia's official legal-acts portal)"
    accessed: "2026-12-19"
  - title: "The European Commission decides to refer Belgium, Bulgaria, Latvia and the Netherlands to the Court of Justice of the European Union for failing to enact EU rules on open data and public sector data re-use"
    url: "https://digital-strategy.ec.europa.eu/en/news/european-commission-decides-refer-belgium-bulgaria-latvia-and-netherlands-court-justice-european"
    publisher: "European Commission"
    accessed: "2026-12-19"
  - title: "EC refers Latvia to EU Court for non-compliance with open data rules"
    url: "https://eng.lsm.lv/article/politics/diplomacy/ec-refers-latvia-to-eu-court-for-non-compliance-with-open-data-rules.a498687/"
    publisher: "Latvian Public Broadcasting (LSM)"
    accessed: "2026-12-19"
---

# Informācijas atklātības likums (Freedom of Information Law)

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 3 cited sources opened again; every passage quoted from them was found again, unchanged. The phrases it does not find there are the Atlas's own earlier notes (a gap this entity closed, or another entity's wording), not source text.

> **Created 2026-09-25**, closing the Latvian half of the scoping gap
> `discovery/unresolved.md` item #44 flagged: Latvia (and Bulgaria, now
> [[BG-ZDOI]]) lacked a modelled transposing instrument for the
> [[EU-OPEN-DATA-DIRECTIVE]], even though both were named among the four
> member states referred to the CJEU over it in February 2023. Sourced
> from likumi.lv (Latvia's own official legal-acts portal), a European
> Commission subdomain's own news page, and an independent Latvian news
> account, all read directly.

## Description

Latvia's Informācijas atklātības likums (Freedom of Information Law)
was **adopted 29 October 1998** and entered into force **20 November
1998**, governing access to and re-use of information held by public
bodies. Confirmed directly on likumi.lv's own text: the act's own
"Informatīva atsauce uz Eiropas Savienības direktīvām" section names
**Directive (EU) 2019/1024** (the Open Data Directive) among the EU
instruments it incorporates — Latvia's transposing instrument, unlike
Bulgaria's, is a long-standing general information-access law amended
piecemeal, not a single named transposition act.

**Amendments in force from 13 June 2022** (dated 19 May 2022) added
provisions on high-value datasets and dynamic data — the specific
categories the Open Data Directive introduces beyond the earlier PSI
Directive.

## Referred to the CJEU regardless

Confirmed directly on a European Commission subdomain's own news page,
independently corroborated by a Latvian Public Broadcasting (LSM) news
account: the Commission referred **Belgium, Bulgaria, Latvia and the
Netherlands** to the Court of Justice of the European Union on
**15 February 2023** for failing to transpose the Open Data Directive,
following the 17 July 2021 deadline, a September 2021 letter of formal
notice, and an April–June 2022 reasoned opinion. Unlike Bulgaria's later
fix, Latvia's own June 2022 amendment **predates** the referral —
raising the question of why the Commission still judged transposition
incomplete at the time of referral, which no source read this pass
answers.

## Not modelled

- Why the June 2022 amendment, which addresses the directive's own
  high-value-dataset and dynamic-data requirements, did not avert the
  February 2023 CJEU referral — no source read explains the gap.
- Whether the resulting CJEU case against Latvia was subsequently closed
  or withdrawn.

## Relationships

- `implements-requirement-from` [[EU-OPEN-DATA-DIRECTIVE]].
- `referred-to-court-over` [[EU-CJEU]] — 15 February 2023.

## Sources

Listed in frontmatter, all three read directly.
