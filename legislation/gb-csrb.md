---
id: GB-CSRB
type: act
name: Cyber Security and Resilience (Network and Information Systems) Bill
alternative_names:
  - Cyber Security and Resilience Bill
  - CSRB
description: >
  United Kingdom bill introduced to Parliament in November 2025, described
  as the most significant reform of the UK cyber security framework since
  the Network and Information Systems Regulations 2018. It amends rather
  than replaces the existing framework, extending its reach to new
  categories of organisation including managed service providers and data
  centres, strengthening reporting and enforcement, addressing supply
  chains, and placing the National Cyber Security Centre's Cyber Assessment
  Framework on a firmer statutory footing as the baseline standard for
  organisations in scope. Both Houses have passed it; on 28 December 2026 it was
  awaiting Royal Assent.

level: national
country: GB
region: null

status: proposed
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-CYBERSECURITY
organisations:
  - GB-NCSC
related_entities:
  - GB-CAF
  - GB-NIS-REGULATIONS
  - EU-NIS2
  - ES-LCGC
relationships:
  - type: references
    target: GB-CAF
    source: fact
    evidence: "Confirmed by reading gov.uk's 'Summary of the Bill' factsheet (2026-08-22), which describes NCSC's 'recent launch of Cyber Assessment Framework version 4.0' and the bill's intent to place it on a firmer statutory footing."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: related-to
    target: GB-NIS-REGULATIONS
    source: fact
    evidence: "Confirmed by reading gov.uk's 'Summary of the Bill' factsheet (2026-08-22): 'Since then, cyber criminals are exploiting new routes – managed service providers, data centres and critical parts of supply chains – to threaten our way of life ... By bringing into scope more of the core services.' This describes an extension of, not a replacement for, the NIS Regulations 2018 framework. Kept as related-to (reviewed 2026-11-17): the Atlas now has an `amends` type, but this is a bill, and `amends` would state a change that has not been made; there is no type for a proposed amendment (`proposes-to-supersede` is for replacement)."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Cyber Security and Resilience (Network and Information Systems) Bill — stages (UK Parliament Bills API, bill 4035)"
    url: "https://bills-api.parliament.uk/api/v1/Bills/4035/Stages?Take=50"
    publisher: "UK Parliament"
    accessed: "2026-12-28"
  - title: "Lords divisions on the bill, 26 October 2026 (UK Parliament Lords Votes API)"
    url: "https://lordsvotes-api.parliament.uk/data/Divisions/search?SearchTerm=Cyber%20Security&StartDate=2026-10-26&EndDate=2026-10-26"
    publisher: "UK Parliament"
    accessed: "2026-11-23"
  - title: "Cyber Security and Resilience (Network and Information Systems) Bill 2024-26 — research briefing CBP-10442"
    url: "https://commonslibrary.parliament.uk/research-briefings/cbp-10442/"
    publisher: "House of Commons Library"
  - title: "Cyber Security and Resilience (Network and Information Systems) Bill factsheets — Summary of the Bill"
    url: "https://www.gov.uk/government/publications/cyber-security-and-resilience-network-and-information-systems-bill-factsheets/summary-of-the-bill"
    publisher: "GOV.UK"
    accessed: "2026-08-22"
  - title: "Five major changes to the regulation of cybersecurity in the UK under the Cyber Security and Resilience Bill"
    url: "https://www.globalpolicywatch.com/2025/11/five-major-changes-to-the-regulation-of-cybersecurity-in-the-uk-under-the-cyber-security-and-resilience-bill/"
    publisher: "Global Policy Watch (Covington)"
    accessed: "2026-08-22"
  - title: "Cyber Security and Resilience Bill"
    url: "https://en.wikipedia.org/wiki/Cyber_Security_and_Resilience_Bill"
    publisher: "Wikipedia"
    accessed: "2026-09-26"
  - title: "Cyber Security and Resilience Bill: Government defeated twice as Lords demand stronger protections (29 October 2026)"
    url: "https://vinciworks.com/blog/cyber-security-bill-amendments/"
    publisher: "VinciWorks (compliance training provider, secondary)"
    accessed: "2026-11-08"
  - title: "Cybersecurity Awareness Month: update on the Cyber Security and Resilience Bill (15 October 2026)"
    url: "https://www.hilldickinson.com/our-view/articles/cybersecurity-awareness-month-update-on-the-cyber-security-and-resilience-bill/"
    publisher: "Hill Dickinson (law firm, secondary)"
    accessed: "2026-11-08"
---

# Cyber Security and Resilience Bill

> **Re-read 2026-12-28 from the Bills API** (bill 4035, read directly): the Lords considered the Commons' amendments and
> reasons on **7 December 2026** and the Commons considered the Lords' message on **14 December 2026**. The current stage
> is "Royal Assent", without a date, and the record still says `isAct: false` (last updated 18 December).
> legislation.gov.uk's list of new Acts does not show it. So Parliament is done, but it isn't law yet; `status` stays
> `proposed`.

> **Re-checked 2026-11-08** (re-verification of pending instruments). Two law-firm and training-provider articles read through a summarising fetch tool: the Lords completed Report stage on **26 October 2026**, the Government was defeated twice (amendments 163 and 164, by 202 to 155 and 194 to 155), and Third Reading in the Lords was scheduled for **2 November 2026**, after which the bill returns to the Commons; a search result says the Lords finished its scrutiny on 2 November. No source read says it has received Royal Assent. bills.parliament.uk answers 403 here, so this is not from the Parliament record. `status` stays `proposed`.

> **Re-read 2026-11-29 from the Bills API** (bills-api.parliament.uk, bill 4035, read directly): since the entry
> below, the Commons considered the Lords amendments on **24 November 2026** (with a programme motion that day and a
> carry-over motion on 4 November), and the Lords' consideration of Commons amendments and/or reasons is listed for
> **7 December 2026**. The bill is not yet an Act; `status` stays `proposed`.

> **Re-read 2026-11-23 from Parliament's own record** (roadmap #768). The website bills.parliament.uk still answers 403, but Parliament's APIs do not. The Bills API (bills-api.parliament.uk, bill 4035, "Cyber Security and Resilience (Network and Information Systems) Bill") lists: Commons first reading 12 November 2025; carried over and reintroduced on 14 May 2026; Commons report and third reading 16 June 2026; Lords first reading 17 June, second reading 14 July, committee 1, 3 and 7 September, **report 26 October** and **third reading 2 November 2026**; a Commons carry-over motion on 4 November; and **consideration of Lords amendments** set for **24 November 2026**. Its record has `isAct: false`. The Lords Votes API (lordsvotes-api.parliament.uk) shows two divisions on 26 October carried against the Not-Contents: amendment 163 (moved by Lord Birt, 202 to 155) and amendment 164 (moved by Viscount Camrose, 194 to 155), both inserting new clauses after clause 58. That the Government opposed them, and so was "defeated", is the articles' description and not in the vote records. `status` stays `proposed`.

> **Verified 2026-08-22.** gov.uk's own "Summary of the Bill" factsheet
> and Global Policy Watch's legal commentary were read directly and
> confirmed the claims below. `commonslibrary.parliament.uk` returned a
> bot-defense challenge (403) and was not read.

## Description

Introduced to Parliament in **November 2025** and passed by both Houses in
December 2026, the CSRB is the most significant reform to UK cyber security
regulation since [[GB-NIS-REGULATIONS]]. Confirmed on globalpolicywatch.com
(2026-08-22): the Bill "will amend the existing Network and Information
Systems Regulations 2018 ... to cover, among other things, data centers and
managed service providers ... [and] increase potential fines—up to GBP 17m
or 4% of the worldwide turnover." It **amends rather than replaces**
that instrument, and would:

- extend scope to **managed service providers, data centres and supply
  chains**;
- strengthen **reporting and enforcement**, with fines up to **£17 million
  or 4% of worldwide turnover**;
- put the **Cyber Assessment Framework** — confirmed on gov.uk to have
  recently reached "version 4.0" — on a firmer statutory footing as
  the baseline for organisations in scope.

## Parallel evolution, not transposition

This is what the UK did instead of NIS2, and the comparison is exact enough
to be worth stating carefully.

|  | [[EU-NIS2]] | This bill |
|---|---|---|
| Relationship to the 2016 framework | **repeals** [[EU-NIS]] | **amends** the 2018 Regulations |
| Scope extension | essential/important entities, wide sectoral expansion | MSPs, data centres, supply chains |
| Baseline | national baselines, unharmonised | the NCSC's Cyber Assessment Framework |
| Status | in force since Jan 2023, transposition due Oct 2024 | **`proposed`**, introduced Nov 2025 |

Both start from the 2016 NIS framework. Both extend scope to managed
service providers and supply chains. Neither derives from the other, and
**no relationship between them is asserted** — they are two jurisdictions
reacting to the same threat landscape, which is not a relationship. The same
position was taken for [[FR-FRANCECONNECT]] and [[DE-BUNDID]], and for
[[ES-ENS]] against [[NL-BIO]].

What can be said is that the UK is **roughly a year behind the EU's
timetable and about nine years after the shared starting point**, and that
its instrument is domestic in origin.

## The second `proposed` cyber instrument

[[ES-LCGC]] is the other one — a Spanish draft implementing NIS2. The two
are `proposed` for opposite reasons: Spain is **late transposing an
obligation** and has drawn a reasoned opinion for it; the UK is **under no
obligation at all** and is legislating on its own schedule. The status value
is identical and carries none of that difference.

## The Cyber Assessment Framework, now modelled

The CAF is central to this bill and is now an Atlas entity — [[GB-CAF]] —
which this bill `references`. It is the UK counterpart to [[NL-BIO]],
[[DE-IT-GRUNDSCHUTZ]] and [[ES-ENS]], and it is `aligned-with`
[[INTL-ISO-IEC-27001]], so the chain from an international standard down
through a national baseline to an EU directive is complete on the UK side.

[[GB-OFCOM]] is modelled too. **The sectoral competent authorities the bill
would empower — the departments for energy, transport, health and drinking
water — still are not.**

## `status: proposed`

Introduced November 2025, Royal Assent *expected* in 2026. This entity is
dated 17 August 2026 and the Atlas **has not established whether that has
happened** — the same class of uncertainty as [[GB-ICO]]'s Information
Commission. `proposed` is the honest value while that is unknown, and it
will be wrong the moment the bill passes.

## Re-checked 2026-09-26: progress through both Houses, still not enacted

Confirmed by reading Wikipedia's own article on the Bill directly: it
passed **first reading 12 November 2025**, **second reading (Commons) 6
January 2026**, Commons committee stage running to **24 February 2026**,
and its **Commons third reading on 16 June 2026**, after which it moved to
the **House of Lords** for committee stage. As of the article's own
24 August 2026 update, it remained in **House of Lords committee stage** —
still `status: proposed`, with no Royal Assent recorded. `commonslibrary.
parliament.uk` and `bills.parliament.uk` (the official Bill tracker)
both returned HTTP 403 on every attempt this pass, so the precise current
Lords stage and any scheduled Report-stage date could not be confirmed
from Parliament's own source.

## Relationships

- `references` [[GB-CAF]] — the framework this bill would put on a statutory
  footing.
- `related-to` [[GB-NIS-REGULATIONS]] — amendment, in the evidence string
  because no type carries it. The **fifth** amendment case in the Atlas; see
  [[GB-DUAA]] for the running tally.

## Sources

Listed in frontmatter — a Commons Library briefing (bot-walled, not read
this pass), a GOV.UK factsheet, and legal commentary. The originally cited
NCSC policy-statement PDF now 404s and was dropped rather than re-cited
unread.
