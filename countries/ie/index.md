# Ireland — Index

Curated navigation hub for all Ireland-scoped (`country: IE`) entities in
the Atlas. This is a human-maintained page, not a generated one — add a
wikilink here whenever a new IE-scoped entity is judged important enough to
belong on the country's front page (`CONTRIBUTING.md`).

Anchor entity: [[IE]]

> **Re-verified 2026-08-22.** Every Irish entity below now carries
> `verification: primary-source` — all cited pages were read directly.
> One structural bug found in the process: [[IE-NSAI]]'s `participates-in`
> edges to [[EU-CEN]] and [[EU-CENELEC]], already described in its own
> body text, were missing from its structured data and have been added.

## Organisations

- [[IE-DPC]] — Data Protection Commission _(**lead supervisory authority**
  under [[EU-GDPR]] Article 56 for much of the technology sector
  established in the Union; only the **third** entity in the Atlas to carry
  `participates-in` [[EU-EDPB]])_
- [[IE-NCSC]] — National Cyber Security Centre _(**will be** the NIS2
  competent authority — contrast [[GB-NCSC]], which explicitly is not)_
- [[IE-CSO]] — Central Statistics Office _(the **sixth** member of
  [[EU-ESS]] in the Atlas)_
- [[IE-TAILTE]] — Tailte Éireann _(mapping, land registration and
  valuation merged into one body on 1 March 2023)_
- [[IE-NSAI]] — National Standards Authority of Ireland _(`participates-in`
  [[EU-CEN]] and [[EU-CENELEC]])_
- [[IE-NSB]] — National Statistics Board
- [[IE-INFORMATION-COMMISSIONER]] — Information Commissioner _(also the Commissioner for Environmental Information and the appeal body for re-use of public sector information)_
- [[IE-OIFIG-IS]] — Oifig IS na hÉireann _(the AI Act's single point of contact and coordinator of the competent
  authorities; established 31 July 2026)_

## Legislation

- [[IE-STATISTICS-ACT-1993]] — Statistics Act, 1993 (the Central Statistics Office's functions and independence; enacted 14 July 1993) _(added 2026-12-14)_
- [[IE-DPA-2018]] — Data Protection Act 2018 _(a national procedural
  statute doing work in twenty-seven member states, through Article 60)_
- [[IE-FOI-ACT-2014]] — Freedom of Information Act 2014 _(the right of access to records of FOI bodies; the
  Information Commissioner reviews decisions; added 2026-12-14)_
- [[IE-SI-133-2007]] — access to information on the environment _(implements
  [[EU-ENVIRONMENTAL-INFORMATION-DIRECTIVE]]; added 2026-10-09)_
- [[IE-NCS-BILL]] — National Cyber Security Bill 2026 _(`proposed`, introduced 11 December 2026; the NIS2
  transposition is **overdue**, deadline 17 October 2024 missed)_
- [[IE-PSI-REGULATIONS-2021]] — European Union (Open Data and Re-use of Public Sector Information) Regulations 2021
- [[IE-AI-ACT-2026]] — Regulation of Artificial Intelligence Act 2026 _(`implements-requirement-from` [[EU-AI-ACT]]; in
  operation 31 July 2026)_
- [[IE-HEALTH-IDENTIFIERS-ACT-2014]] — Health Identifiers Act 2014 _(commenced from 13 July 2015; added 2026-12-21)_
- [[IE-SI-37-2022]] — European Union (Internal Market in Electricity) (No. 2) Regulations 2022 (smart metering, data access) _(made 25 January 2022; added 2026-12-21)_
- [[IE-DSGA-2019]] — Data Sharing and Governance Act 2019: public-sector data sharing, base registries, the Data Governance Board _(commenced from 18 April 2019; added 2026-12-21)_
- [[IE-HEALTH-INFORMATION-ACT-2026]] — Health Information Act 2026, giving further effect to the EHDS: national Electronic Health Record _(commenced from 30 April 2026; added 2026-12-21)_

## Platforms

- [[IE-DATA-GOV-IE]] — the national open data portal _(⚠ no custodian
  modelled, like [[NL-DATA-OVERHEID]] and [[ES-DATOS-GOB-ES]])_

---

## Why Ireland, ahead of larger member states

**The one-stop-shop has a centre, and it is Dublin.**

Before this batch the Atlas held **eight** national data protection
authorities and modelled no mechanism connecting any of them. The GDPR's
one-stop-shop — how most consequential enforcement in the Union actually
happens — existed nowhere in the graph.

[[EU-GDPR]] Article 56 makes the authority of the member state where a
controller has its **main EU establishment** the lead authority for its
cross-border processing; Article 60 then requires that authority to submit a
**draft decision** to the other concerned authorities before it binds.
Because so much of the technology sector places its EU headquarters in
Dublin, that concentrates enforcement in [[IE-DPC]].

The worked example is the DPC's **€530 million TikTok decision**, published
by the EDPB as the "Irish Supervisory Authority" decision following an
Article 60 draft.

**Ireland is also the only common-law member state in the Atlas.** [[GB]]
brought common law in, but as a *former* member.

## EU instruments that apply in Ireland

Eighteen, recorded as `applies-in` edges on the instruments themselves:
[[EU-GDPR]], [[EU-NIS2]], [[EU-AI-ACT]], [[EU-DATA-ACT]], [[EU-DGA]],
[[EU-EIDAS]], [[EU-EIDAS2]], [[EU-CER]], [[EU-CYBERSECURITY-ACT]],
[[EU-INSPIRE]], [[EU-ITS-DIRECTIVE]], [[EU-OPEN-DATA-DIRECTIVE]],
[[EU-SDG]], [[EU-INTEROPERABLE-EUROPE-ACT]],
[[EU-ENVIRONMENTAL-INFORMATION-DIRECTIVE]], [[EU-EHDS]], [[EU-EIF]] and
[[EU-DIGITAL-DECADE]].

[[UN-AARHUS]] now applies here too, added 2026-09-12 (`discovery/unresolved.md`
row #118): the European Commission's own page confirming all 27 EU member
states are Parties covers Ireland the same way it covers the other six.
Ireland's own specific ratification date and terms are still not identified
— no source names them, matching the same gap already recorded for the
other six countries.

## A transposition that is overdue, not merely pending

Ireland missed the **17 October 2024** NIS2 deadline. [[IE-NCS-BILL]] is
carried as `status: proposed`.

The Atlas holds one other pending cyber instrument, [[GB-CSRB]], and the two
are **not the same kind of thing**: the UK's is a sovereign choice about a
directive that no longer binds it, Ireland's is a member state late on an
obligation. The graph shows them identically; the entities say why they
differ.

## Not modelled

- **Northern Ireland** and the post-Brexit interaction between the two
  jurisdictions.
- **CSIRT-IE**, designated alongside [[IE-NCSC]] by the Bill.
- Ireland's **Open Data Directive transposition** — an S.I. that was not
  identified, joining Belgium, France and Spain on that list.
- The **Freedom of Information Act 2014**.
- The **Law Enforcement Directive** transposition in [[IE-DPA-2018]]'s
  Part 5 — the Directive itself is still not an Atlas entity.
- The **Statistics Act 1993** and [[IE-TAILTE]]'s establishing legislation.
