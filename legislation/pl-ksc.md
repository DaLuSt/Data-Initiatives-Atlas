---
id: PL-KSC
type: act
name: Ustawa o krajowym systemie cyberbezpieczeństwa
name_en: "National Cybersecurity System Act"
alternative_names:
  - Ustawa o KSC
  - KSC
  - National Cybersecurity System Act
description: >
  Polish act establishing the national cybersecurity system, originally of
  2018, as amended to implement the NIS2 Directive. The NIS2 amendment came
  into force on 3 April 2026. Poland missed the 17 October 2024
  transposition deadline, received a European Commission letter of
  formal notice alongside 22 other member states, and was later named
  among 19 member states sent a reasoned opinion on 7 May 2025 — one
  stage short of a referral to the Court of Justice, which Poland
  avoided by completing transposition first.
  The amendment expands the scope from roughly 400 to roughly 42,000
  entities, replaces administrative designation with self-identification,
  introduces a distinction between critical and important entities, makes
  management personally responsible, and extends obligations across the
  supply chain to subcontractors. Entities have six months to register and
  twelve months to implement a full security management system, with
  self-assessment by 3 October 2026 and registration through the S46
  system, and penalties up to ten million euro.

level: national
country: PL
region: EU

status: active
rank: ordinary
confidence: high
coverage: medium
verification: primary-source

start_date: 2026-04-03
end_date: null
last_verified: "2026-12-09"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-CYBERSECURITY
  - DOMAIN-SPACE
  - DOMAIN-POSTAL
  - DOMAIN-MANUFACTURING
  - DOMAIN-CHEMICALS
  - DOMAIN-FOOD
  - DOMAIN-WATER
organisations: []
related_entities:
  - PL
  - EU-NIS2
  - NL-CBW
  - DE-NIS2UMSUCG
  - BE-NIS2-WET
  - FR-NIS2-LOI
  - ES-LCGC
relationships:
  - type: applies-in
    target: PL
    source: fact
    evidence: "Confirmed by reading gov.pl's own knowledge-base page directly (2026-08-26): 'Nowelizacja KSC weszła w życie 3 kwietnia 2026 roku' (the KSC amendment entered into force on 3 April 2026). Anchor edge under metadata/relationship-types.md §2.3."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: implements-requirement-from
    target: EU-NIS2
    source: fact
    evidence: "Confirmed by reading gov.pl's own knowledge-base page, itwiz.pl and trecom.pl directly (2026-08-26): the amendment to the Act on the National Cybersecurity System (KSC), implementing NIS2, entered into force 3 April 2026 (gov.pl's own date; trecom.pl separately reports 2 April, a one-day discrepancy not resolved this pass in the government source's favour), expanding scope to new sectors (ICT services management, electronic communications, space, postal services, manufacturing, chemicals, food, waste management and nuclear facilities per gov.pl) with self-assessment and registration via the S46 system due by 3 October 2026. **Correction of a prior claim**: this entity previously stated Poland 'is in proceedings before the Court of Justice of the European Union.' None of the three sources read this pass, nor the European Commission's own digital-strategy.ec.europa.eu page (also read directly), support that. The Commission's page instead confirms Poland was among 23 member states sent a **letter of formal notice** — explicitly the first stage of the infringement procedure ('these countries now have two months to respond... in the absence of a satisfactory response, the Commission may decide to issue a reasoned opinion') — not a referral to the Court of Justice. **NARROWED 2026-09-13**: a second European Commission digital-strategy.ec.europa.eu page, read directly, confirms Poland *did* subsequently reach the reasoned-opinion stage — the Commission sent a reasoned opinion on 7 May 2025 to 19 member states named explicitly in the page's own text, including Poland, giving them two months to respond 'otherwise the Commission may decide to refer the cases to the Court of Justice.' Poland was not among the four states (Ireland, Spain, France, Netherlands) referred to the CJEU on 8 July 2026 per the Hunton Andrews Kurth alert already cited on those entities — consistent with Poland completing transposition on 3 April 2026, before any referral decision, and avoiding the next stage."
    confidence: high
    valid_from: 2026-04-03
    valid_until: null

sources:
  - title: "Sprawa K 19/26 — metryka i wniosek Prezydenta RP z lipca 2026 r."
    url: "https://ipo.trybunal.gov.pl/ipo/Sprawa?cid=1&sprawa=29517"
    publisher: "Trybunał Konstytucyjny (Internetowy Portal Orzeczeń)"
    accessed: "2026-12-09"
  - title: "KSC podpisane przez Nawrockiego - część przepisów do Trybunału Konstytucyjnego"
    url: "https://gsmonline.pl/artykuly/ksc-podpisane-przez-nawrcokiego-czesc-przepisow-do-trybunalu-konstytucyjnego"
    publisher: "GSMonline.pl"
    accessed: "2026-10-16"
  - title: "Poland's amendment to the National Cybersecurity System Act has been signed by the President"
    url: "https://www.osborneclarke.com/insights/polands-amendment-national-cybersecurity-system-act-has-been-signed-president"
    publisher: "Osborne Clarke"
    accessed: "2026-10-16"
  - title: "Nowelizacja ustawy o krajowym systemie cyberbezpieczeństwa — Baza wiedzy"
    url: "https://www.gov.pl/web/baza-wiedzy/nowelizacja-ustawy-o-krajowym-systemie-cyberbezpieczenstwa"
    publisher: "Portal Gov.pl"
    accessed: "2026-08-26"
  - title: "Nowelizacja ustawy o KSC zaczyna obowiązywać — rusza harmonogram wdrożenia NIS2 w Polsce"
    url: "https://itwiz.pl/nowelizacja-ustawy-o-ksc-zaczyna-obowiazywac-rusza-harmonogram-wdrozenia-nis2-w-polsce/"
    publisher: "ITwiz"
    accessed: "2026-08-26"
  - title: "Ustawa o KSC w 2026 roku: Jak polskie prawo wdraża NIS 2?"
    url: "https://www.trecom.pl/ustawa-o-ksc-w-2026-roku-jak-polskie-prawo-wdraza-nis-2/"
    publisher: "Trecom"
    accessed: "2026-08-26"
  - title: "Commission calls on 23 Member States to fully transpose the NIS2 Directive"
    url: "https://digital-strategy.ec.europa.eu/en/news/commission-calls-23-member-states-fully-transpose-nis2-directive"
    publisher: "European Commission — Shaping Europe's digital future"
    accessed: "2026-08-26"
  - title: "Ustawa KSC 2026 — co zmienia nowelizacja NIS2"
    url: "https://legalgeek.pl/en/blog/nis2-ksc-2026-wprowadzenie/"
    publisher: "LegalGeek"
  - title: "Commission calls on 19 Member States to fully transpose the NIS2 Directive"
    url: "https://digital-strategy.ec.europa.eu/en/news/commission-calls-19-member-states-fully-transpose-nis2-directive"
    publisher: "European Commission — Shaping Europe's digital future"
    accessed: "2026-09-13"
---

# KSC — Ustawa o krajowym systemie cyberbezpieczeństwa

> **Re-verified 2026-08-26, and one claim corrected.** Three of four cited
> pages were read directly, plus the European Commission's own page on
> the NIS2 infringement track. The transposition facts (dates, scope,
> S46 deadlines) all check out. **The CJEU claim did not**: this entity
> previously said Poland "is in proceedings before the Court of Justice."
> The Commission's own page says Poland received a **letter of formal
> notice** — the first infringement stage — not a court referral. See
> below.
>
> **Narrowed 2026-09-13**, closing part of `discovery/unresolved.md` row
> #153. A second European Commission page, read directly, confirms Poland
> *did* go on to reach the reasoned-opinion stage — one step further than
> the previous pass could confirm — on 7 May 2025, alongside 18 other
> member states, before completing transposition on 3 April 2026 and
> avoiding a CJEU referral. `confidence` raised to `high`.

## Description

The KSC Act establishes Poland's national cybersecurity system. Originally
of 2018, it was **amended to implement [[EU-NIS2]]**, with the amendment in
force from **3 April 2026**, confirmed by reading gov.pl's own knowledge-base
page directly.

What the amendment changes:

- **scope from ~400 to ~42,000 entities** in Poland;
- **self-identification** replaces administrative designation;
- a distinction between **critical** and **important** entities;
- **personal responsibility of management** for implementation;
- obligations cascading **across the supply chain** to subcontractors.

Entities have **six months to register** and **twelve months** to implement
a full security management system, with self-assessment due by **3 October
2026** and registration through the **S46** system. Penalties reach **ten
million euro**.

## A sixth NIS2 state, in force despite a late start — corrected this pass

| Country | Instrument | State |
|---|---|---|
| Belgium | [[BE-NIS2-WET]] | in force 18 Oct 2024 |
| Germany | [[DE-NIS2UMSUCG]] | in force 6 Dec 2025 — **amends** [[DE-BSIG]] |
| Netherlands | [[NL-CBW]] | in force 15 Aug 2026 |
| France | [[FR-NIS2-LOI]] | in force 25 Dec 2026 (Loi n° 2026-1234), some parts by later decree |
| Spain | [[ES-LCGC]] | **`proposed`** — still a draft |
| **Poland** | **this act** | **in force 3 Apr 2026, after a Commission letter of formal notice for the delay** |

Five countries gave five states. Poland gives a sixth that is **not on the
done/not-done axis at all**: the instrument is now in force, but only after
the member state missed the 17 October 2024 deadline and was named among 23
states sent a letter of formal notice by the European Commission.

**This entity previously overstated that**, saying Poland "is in proceedings
before the Court of Justice of the European Union." Re-reading in the
2026-08-26 pass — the European Commission's own digital-strategy page, read
directly — found no such thing at the time: a letter of formal notice is
the *first* stage of the EU infringement procedure, three steps short of a
Court referral (formal notice → reasoned opinion → referral to the CJEU →
judgment), and nothing read that pass placed Poland beyond the first stage.

**Narrowed 2026-09-13**: a second Commission page, read directly, closes
that gap the other way — Poland *did* progress to the reasoned-opinion
stage, the second of the four, on **7 May 2025**, named explicitly
alongside 18 other member states (including Bulgaria, Germany, Ireland,
Spain, France and the Netherlands). Poland was not, however, among the
four states the Commission referred to the Court of Justice on 8 July
2026 (Ireland, Spain, France, the Netherlands, per the same Hunton
Andrews Kurth alert cited on those entities) — consistent with Poland
completing transposition on 3 April 2026, ahead of any referral decision.
Poland's own escalation path is now fully sourced: formal notice →
reasoned opinion (7 May 2025) → transposition completed (3 April 2026),
stopping one stage short of where Ireland, Spain, France and the
Netherlands were referred.

`status: active` is correct either way, and the Atlas still has no field for
"transposed after a delay that drew Commission attention" — but the prose
now describes the delay's full extent rather than a partial reading of it.

## The amendment question, for the third time

Poland amends an existing act, as Germany did. The Atlas's handling differs
between them:

| | Germany | Poland |
|---|---|---|
| Amending instrument | [[DE-NIS2UMSUCG]] — has its own name and is its own entity | *nowelizacja* — no separate name found, **not an entity** |
| Amended act | [[DE-BSIG]] — separate entity, left `active` | **this entity**, which is the amended act |
| Edge | `supersedes`, `confidence: low` | none needed |

The Polish case needed no workaround because the amendment has no
independent identity in the sources — the same treatment [[FR-LIL]] and
[[ES-LEY-37-2007]] received. Germany's needed one because the amending act
is separately named.

Three countries, three amendment situations, and the Atlas has now handled
them three different ways. `progress/backlog.md` carries *"decide on an
amendment relationship type"*; this is the third data point for it.

## The sectors the amendment adds, and the domain tags (2026-10-16)

gov.pl's own knowledge-base page on the amendment (a source of this entity, re-read 2026-10-16) says it "extends the catalogue
of entities of the national cybersecurity system with new sectors and branches of the economy: ICT service management,
electronic communications, space, postal services, manufacturing, nuclear energy facilities, production and distribution of
chemicals, of machinery and equipment (including electronic and transport), production and distribution of food,
wastewater discharge, waste management". The domains tagged above are the ones that list names: space, postal, manufacturing,
chemicals, food, and water (wastewater). This is the page's summary of the Act, not the Act's annexes, which were not read, so
the tags say "the Act's scope names the sector", as for [[DE-BSIG]], [[BE-NIS2-WET]] and [[LU-LOI-NIS2]], without a list of
entity types. Electronic communications, ICT services, nuclear and waste management have no domain of their own and are not tagged.

## Signed with a request to the Constitutional Tribunal (found 2026-10-16, case found 2026-12-09)

Roadmap #502's early re-check found something the entity did not say. The President signed the amendment but announced a request to the Constitutional Tribunal for **follow-up review** (*kontrola następcza*) of "the provisions that impose duties on businesses" (GSMonline.pl, quoting the President's statement, read directly). He said the Act "strengthens defence mechanisms ... and makes it possible to eliminate high-risk suppliers", and that business complaints that the duties are "excessive and disproportionate" should be examined by the Tribunal. The referral did not stop the Act from entering into force on 3 April 2026, as above (reports said it would, unless the Tribunal ordered an interim measure; none was found). Osborne Clarke (read directly) confirms the signature and the one-month entry into force, and describes the high-risk-supplier power and the fines (up to EUR 10 million or 2% of turnover for essential entities); it does not mention the referral. Search results suggest the date of signature was in February 2026.

**Found 2026-12-09: case K 19/26.** The Tribunal's own case register (`ipo.trybunal.gov.pl`, read directly) lists the President's request as **K 19/26**, received on 21 July 2026, with the Prosecutor General and the Sejm as participants; on 9 December 2026 it is still *sprawa w toku* (pending), with no hearing date or ruling. The request itself (46 pages, read on the same register) challenges the Act as amended by the Act of 23 January 2026 (Dz. U. 2026 poz. 252), and only the **high-risk-supplier procedure**: Articles 67b (the proceedings and the decision recognising a supplier as high-risk, including the duty to withdraw its ICT products within 4 or 7 years), 67c, 67e (no court review of some steps) and 67g, with the definitions in Article 2 points 11k-11m. It invokes, among others, Articles 2, 22, 31(3), 45(1), 64 and 78 of the Constitution. The rest of the Act, including the NIS2 duties of essential and important entities, is not challenged. This is not modelled as an edge: a pending review changes nothing in force. A ruling that strikes these articles down would narrow the Act, not end it, so `status: active` stays right either way; the next quarterly pass (#502) should check the case again. An amicus curiae opinion (27 August 2026) is also on file and was not read.

## Not modelled

**Correction: all three national CSIRTs are now modelled.** This
section previously said none of CSIRT NASK, CSIRT GOV and CSIRT MON had
been researched — stale as of an earlier pass. [[PL-ABW]] `implements` this
entity for CSIRT GOV and [[PL-NASK]] `implements` it for CSIRT NASK.
**Closed 2026-09-06**: CSIRT MON is now [[PL-CSIRT-MON]], `implements`
this entity too, sourced from gov.pl's own page rather than the
CAPTCHA-walled `csirt-mon.wp.mil.pl` — its parent, the Ministry of
National Defence, remains unmodelled, so the new entity carries a `part-of`
[[PL]] anchor instead.

**No 2018 original as a separate entity.** This entity is the act as
amended, dated from the amendment's entry into force. Whether the 2018
original warrants its own entity is the same question [[NL-WBNI]] /
[[NL-CBW]] answered differently — there the predecessor is separate.

## Relationships

- `applies-in` [[PL]] — anchor edge, confirmed this pass.
- `implements-requirement-from` [[EU-NIS2]], valid from 3 April 2026.
- [[PL-ABW]] and [[PL-NASK]] both carry `implements` edges pointing here.

## Sources

Listed in frontmatter. Five of six read directly across two passes,
including two separate European Commission digital-strategy pages — the
first (2026-08-26) caught the overstated CJEU claim, the second
(2026-09-13) supplied the reasoned-opinion date the first pass could not
confirm. `legalgeek.pl` was not read either pass.
