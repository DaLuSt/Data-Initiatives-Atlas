# Netherlands — Index

Curated navigation hub for all Netherlands-scoped (`country: NL`) entities
in the Atlas. This is a human-maintained page, not a generated one — add a
wikilink here whenever a new NL-scoped entity is judged important enough to
belong on the country's front page (`CONTRIBUTING.md`).

Anchor entity: [[NL]]

> **Sourcing caveat.** Most Dutch entities below were compiled from
> search-engine results only: the cited pages were confirmed to exist but
> were **not read**, because the working environment blocked page
> retrieval. They carry `verification: search-only` (or worse) and need a
> re-verification pass against primary sources. See
> `progress/current-batch.md`. Entities marked ✅ below have already been
> re-verified against primary sources and promoted to
> `verification: primary-source`; see each entity's own file for what was
> read and `discovery/unresolved.md` for what remains open.

## Strategies

- [[NL-NDS]] — Nederlandse Digitaliseringsstrategie (2025)
- [[NL-IBDS]] — Interbestuurlijke Datastrategie
- [[NL-DIGIBETER]] — NL DIGIbeter: Agenda Digitale Overheid
- [[NL-DATA-AGENDA-OVERHEID]] — NL DIGITAAL: Data Agenda Overheid
- [[NL-WERKAGENDA-WAARDENGEDREVEN-DIGITALISEREN]] — Werkagenda Waardengedreven Digitaliseren _(superseded)_

## Policies

- [[NL-PAS-TOE-OF-LEG-UIT]] — 'Pas toe of leg uit'-beleid (open standards)

## Frameworks and Architecture

### Reference architectures

- [[NL-NORA]] — Nederlandse Overheid Referentie Architectuur _(the root)_
  - [[NL-GEMMA]] — municipalities _(based-on NORA)_
  - [[NL-EAR]] — central government _(superseded)_ → [[NL-RORA]] _(since 2024)_
  - [[NL-PETRA]] — provinces _(`maintained-by` [[NL-PPA]], the Platform
    Provincie-Architecten, sourced 2026-09-06)_
  - [[NL-ROSA]] — education sector

### Data and governance frameworks

- [[NL-FDS]] — Federatief Datastelsel
- [[NL-BASISREGISTRATIES]] — Stelsel van Basisregistraties _(the ten below)_
  - [[NL-BRP]] — persons _(RvIG)_ ✅ re-verified 2026-08-27
  - [[NL-NHR]] — businesses and legal entities _(KvK)_ ✅ re-verified 2026-08-27
  - [[NL-BAG]] — addresses and buildings _(municipalities; Kadaster runs the facility)_ ✅ re-verified 2026-08-27
  - [[NL-BRT]] — topography, small/medium scale _(Kadaster)_ ✅ re-verified 2026-08-27
  - [[NL-BRK]] — property ownership _(Kadaster)_ ✅ re-verified 2026-08-27
  - [[NL-BGT]] — topography, large scale, 20 cm _(seven kinds of bronhouder)_ ✅ re-verified 2026-08-27
  - [[NL-WOZ]] — property values _(municipalities; Waarderingskamer supervises)_ ✅ re-verified 2026-08-27
  - [[NL-BRV]] — vehicles _(RDW)_ ✅ re-verified 2026-08-27
  - [[NL-BRI]] — income _(Belastingdienst)_ ✅ re-verified 2026-08-27
  - [[NL-BRO]] — the subsurface _(TNO / Geologische Dienst)_ ✅ re-verified 2026-08-27
- [[NL-BOMOS]] — Beheer- en OntwikkelModel voor Open Standaarden
- [[NL-BIO]] — Baseline Informatiebeveiliging Overheid _(current version BIO2)_
  - [[NL-ENSIA]] — accountability system for municipal information
    security, `based-on` BIO _(since 1 July 2017; added 2026-09-04)_

### Further entries

- [[NL-API-STRATEGIE]] — API Strategie voor de Nederlandse Overheid (NL API Strategy)
- [[NL-MONITOR-BREDE-WELVAART-SDG]] — Monitor Brede Welvaart en de Sustainable Development Goals (Broad Prosperity and SDG Monitor)
- [[NL-WILMA]] — Waterschaps Informatie & Logisch Model Architectuur

## Standards

- [[NL-DIGIKOPPELING]] — message exchange _(Logius, mandatory)_
- [[NL-DIGIMELDING]] — reporting inaccuracies back to base registers
  _(Logius, added 2026-09-04)_
- [[NL-ADR]] — NLGov REST API Design Rules _(Logius, mandatory)_
- [[NL-DCAT-AP-NL]] — metadata profile _(Geonovum)_
- [[NL-NEN-3610]] — base model for geo-information _(NEN / Geonovum)_ ✅ re-verified 2026-08-27

_The wider 'pas toe of leg uit' list is not yet enumerated entity-by-entity;
see `discovery/research-queue.md`._

## Programmes and Initiatives

- [[NL-MIDO]] — Meerjarenprogramma Infrastructuur Digitale Overheid
- [[NL-COMMON-GROUND]] — Common Ground
- [[NL-HDAB-NL]] — programme preparing the Dutch EHDS Health Data Access
  Body's technical infrastructure _(VWS with RIVM, CBS, ICTU and
  Health-RI; started Nov 2023; added 2026-09-06)_

## Platforms

- [[NL-GDI]] — Generieke Digitale Infrastructuur
- [[NL-DATA-OVERHEID]] — national open data portal _(custodian confirmed
  2026-08-30: [[NL-LOGIUS]], via KOOP)_
- [[NL-DIGID]] — digital identity and login for citizens _(added
  2026-08-30, the Netherlands' answer to [[FR-FRANCECONNECT]],
  [[ES-CLAVE]] and [[PL-MOBYWATEL]]; notified under [[EU-EIDAS]] at
  Substantial/High since 2020)_ ✅ 2026-09-06
- [[NL-PDOK]] — geodata platform ✅ re-verified 2026-08-27
- [[NL-NDW]] — national road traffic data portal ✅ re-verified 2026-08-27
  - [[NL-NTM]] — national access point for mobility data _(EU obligation)_
- [[NL-DINOLOKET]] — subsurface data portal, delivering both the DINO
  databank and [[NL-BRO]]'s data _(added 2026-09-17)_

## Data Spaces and Ecosystems

- [[NL-FDS]] — Federatief Datastelsel _(government-wide, listed under Frameworks)_
- [[NL-HEALTH-RI]] — national health data infrastructure _(participates
  in [[NL-HDAB-NL]], the EHDS Health Data Access Body preparation
  programme; the actual HDAB will be a new independent body, not
  Health-RI itself; added 2026-09-06)_
- [[NL-DSGO]] — Digitaal Stelsel Gebouwde Omgeving _(built environment;
  [[NL-DIGIGO]] carries the `produces` edge, added 2026-09-04)_
- [[NL-ISHARE]] — trust framework used to establish data spaces

## Organisations

- [[NL-ACM]] — Authority for Consumers and Markets

### Government and governance

- [[NL-BZK]] — Ministerie van Binnenlandse Zaken en Koninkrijksrelaties
- [[NL-IENW]] — Ministerie van Infrastructuur en Waterstaat _(established
  2010, renamed 2017; added 2026-09-05)_
- [[NL-OBDO]] — Overheidsbreed Beleidsoverleg Digitale Overheid
- [[NL-LOGIUS]] — Logius
- [[NL-ICTU]] — Stichting ICTU
- [[NL-CIO-RIJK]] — CIO Rijk, chairs the CIO-beraad _(`part-of`
  [[NL-BZK]]; added 2026-09-04)_
- [[NL-ACICT]] — Adviescollege ICT-toetsing _(formerly Bureau
  ICT-toetsing; statutory since 2024; added 2026-09-04)_
- [[NL-BNC-SDG]] — Bureau Nationaal Coördinator Single Digital Gateway,
  coordinates Dutch implementation of [[EU-SDG]] _(added 2026-09-06)_

### Cybersecurity and national security

- [[NL-NCSC]] — Nationaal Cyber Security Centrum, sectoral CSIRT under
  [[NL-CBW]] _(part of the Ministry of Justice and Security; added to
  this index 2026-09-05)_
- [[NL-NCTV]] — Nationaal Coördinator Terrorismebestrijding en Veiligheid
  _(same ministry; added 2026-09-05)_

### Koepelorganisaties (decentralised tiers)

- [[NL-VNG]] — Vereniging van Nederlandse Gemeenten (municipalities)
  - [[NL-VNG-REALISATIE]] — implementation arm, formerly KING;
    maintains [[NL-GEMMA]] _(added 2026-09-04)_
- [[NL-IPO]] — Interprovinciaal Overleg (provinces)
  - [[NL-PPA]] — Platform Provincie-Architecten, maintains [[NL-PETRA]]
    _(not part of IPO — a separate cross-provincial working group;
    added 2026-09-06)_
- [[NL-UVW]] — Unie van Waterschappen (water authorities)
  - [[NL-WATERSCHAPSHUIS]] — joint ICT coordination body for all 21
    water authorities, founded 2005 _(added 2026-09-04)_

### Standardisation

- [[NL-FORUM-STANDAARDISATIE]] — Forum Standaardisatie
- [[NL-GEONOVUM]] — Geonovum (geo-standards)
- [[NL-NEN]] — Stichting Koninklijk Nederlands Normalisatie Instituut
- [[NL-NICTIZ]] — Nictiz (health information standards)
- [[NL-DIGIGO]] — digital collaboration foundation, built environment
  sector; initiator of [[NL-DSGO]] _(added 2026-09-04)_
- ~~[[NL-NOIV]]~~ — Nederland Open in Verbinding, historical action plan
  and programme office (2007–2011); `produces` [[NL-BOMOS]]
  _(`status: superseded`; added 2026-09-05)_

### Registries and statistics

- [[NL-KADASTER]] — Kadaster _(BRK, BRT; national facility for BAG, BGT, WOZ)_ ✅ re-verified 2026-08-27
- [[NL-RIJKSWATERSTAAT]] — executive agency of [[NL-IENW]]; founding
  partner of [[NL-PDOK]] and [[NL-NDW]], and a named [[NL-BGT]] bronhouder
  _(added 2026-09-05; BGT edge added 2026-09-06)_
- [[NL-SVB-BGT]] — Stichting Samenwerkingsverband Bronhouders BGT,
  coordinates the seven [[NL-BGT]] bronhouder categories _(founded 2014;
  added 2026-09-06)_
- [[NL-PRORAIL]] — state-owned rail infrastructure manager; a named
  [[NL-BGT]] bronhouder _(founded 2005; added 2026-09-13)_
- [[NL-RVO]] — Rijksdienst voor Ondernemend Nederland; SVB-BGT board
  representative _(founded 2014; added 2026-09-13)_
- [[NL-KVK]] — Kamer van Koophandel _(Handelsregister)_
- [[NL-RDW]] — RDW _(BRV, vehicles)_ ✅ re-verified 2026-08-27
- [[NL-RVIG]] — Rijksdienst voor Identiteitsgegevens _(BRP)_ ✅ re-verified 2026-08-27
- [[NL-WAARDERINGSKAMER]] — Waarderingskamer _(WOZ supervisor and functional manager)_ ✅ re-verified 2026-08-27
- [[NL-BELASTINGDIENST]] — Belastingdienst _(BRI)_ ✅ re-verified 2026-08-27
- [[NL-TNO]] — TNO / Geologische Dienst Nederland _(BRO facility)_
- [[NL-CBS]] — Centraal Bureau voor de Statistiek _(part-of [[EU-ESS]])_
  - ~~[[NL-CCS]]~~ — Centrale Commissie voor de Statistiek, CBS's
    former independent supervisor _(`status: superseded`, abolished
    1 Jan 2017; added 2026-09-04)_

### Internet infrastructure

- [[NL-SIDN]] — Stichting Internet Domeinregistratie Nederland,
  `.nl` registry since 1996 _(added 2026-09-04)_

### Oversight and information management

- [[NL-AP]] — Autoriteit Persoonsgegevens (data protection)
- [[NL-NATIONAAL-ARCHIEF]] — Nationaal Archief ✅ re-verified 2026-08-27
- [[NL-UWV]] and [[NL-SVB]] — the employee-insurance and the pension/child-benefit bodies
  _(established by [[NL-WET-SUWI]]; added 2026-10-09)_

### Research

- [[NL-SURF]] — SURF
- [[NL-TNO]] — TNO
- [[NL-NWO]] — Nederlandse Organisatie voor Wetenschappelijk Onderzoek,
  the national research-funding council _(founded 1950 as ZWO; added
  2026-09-04)_
  - [[NL-DANS]] — Data Archiving and Networked Services, joint
    NWO/KNAW research-data repository, founded 2005 _(added
    2026-09-04)_
  - [[NL-ODISSEI]] — National Research Infrastructure for Social
    Sciences, 45-member consortium hosted by Erasmus University
    _(launched 2016; added 2026-09-05)_
- [[NL-RIVM]] — Rijksinstituut voor Volksgezondheid en Milieu, national
  public health and environment institute _(agency of VWS since 2004;
  added 2026-09-04)_

### Education

- [[NL-EDUSTANDAARD]] — network organisation for education
  data-exchange standards; maintains [[NL-ROSA]] _(founded 2004;
  added 2026-09-04)_

### Regional

- [[INTL-BENELUX]] — Benelux Union, and its [[INTL-BENELUX-DIGITAL-2016]] declaration of the three
  Prime Ministers _(added 2026-10-10)_

### Further entries

- [[NL-DEFENSIE]] — Ministerie van Defensie (Ministry of Defence)
- [[NL-EZK]] — Ministerie van Economische Zaken en Klimaat (Ministry of Economic Affairs and Climate)
- [[NL-NEC]] — Stichting Koninklijk Nederlands Elektrotechnisch Comité (Royal Netherlands Electrotechnical Committee)

## Domains

- [[DOMAIN-GOVERNMENT]] — Government
- [[DOMAIN-GEOSPATIAL]] — Geospatial
- [[DOMAIN-RESEARCH]] — Research
- [[DOMAIN-EDUCATION]] — Education
- [[DOMAIN-HEALTH]] — Health
- [[DOMAIN-MOBILITY]] — Mobility
- [[DOMAIN-CYBERSECURITY]] — Cybersecurity _([[NL-WBNI]], [[NL-CBW]], [[NL-BIO]])_

_Domains are created only once they connect two or more entities
(`metadata/taxonomy.md` §1). Energy, Environment, Finance, Justice,
Agriculture, Social Security and Built Environment remain below that
threshold and are queued._

## Legislation

- [[NL-UW-DATAVERORDENING]] — Data Act Implementation Act (Netherlands)
- [[NL-UW-DATAGOVERNANCE]] — Data Governance Act Implementation Act (Netherlands)

### Dutch implementation legislation (EU-originated)

- [[NL-UAVG]] — Uitvoeringswet AVG → implements [[EU-GDPR]]
- [[NL-WHO]] — Wet hergebruik van overheidsinformatie → implements [[EU-OPEN-DATA-DIRECTIVE]]
- [[NL-CBW]] — Cyberbeveiligingswet → implements [[EU-NIS2]] _(in force 15 Aug 2026)_
- [[NL-WWKE]] — Wet weerbaarheid kritieke entiteiten → implements
  [[EU-CER]] _(in force 15 Aug 2026, alongside NL-CBW; added 2026-09-05)_

### Dutch national legislation

- [[NL-WOO]] — Wet open overheid _(supersedes [[NL-WOB]])_
- [[NL-WDO]] — Wet digitale overheid
- [[NL-ARCHIEFWET-1995]] — Archiefwet 1995 ✅ re-verified 2026-08-27
- [[NL-WET-BRP]] — Wet basisregistratie personen ✅ re-verified 2026-08-27
- [[NL-WET-CBS]] — Wet op het Centraal bureau voor de statistiek
- [[NL-TNO-WET]] — TNO-wet
- [[NL-WET-SUWI]] — Wet structuur uitvoeringsorganisatie werk en inkomen _(establishes
  [[NL-UWV]] and [[NL-SVB]]; added 2026-10-09)_

### Superseded / forthcoming

- [[NL-WOB]] — Wet openbaarheid van bestuur _(superseded 1 May 2022)_
- [[NL-WBNI]] — Wet beveiliging netwerk- en informatiesystemen _(ends 15 Aug 2026)_
- [[NL-ARCHIEFWET-2026]] — Archiefwet 2026 _(enacted, Stb. 2026, 149; in force 1 Jan 2027 by KB)_ ✅ re-verified 2026-08-27
- [[NL-WBP]] — Wet bescherming persoonsgegevens _(superseded by [[NL-UAVG]], 25 May 2018; added 2026-09-13)_

### Further entries

- [[NL-AWR]] — Algemene wet inzake rijksbelastingen (General State Taxes Act)
- [[NL-HANDELSREGISTERWET]] — Handelsregisterwet 2007
- [[NL-KADASTERWET]] — Kadasterwet
- [[NL-ORGANISATIEWET-KADASTER]] — Organisatiewet Kadaster
- [[NL-WEGENVERKEERSWET-1994]] — Wegenverkeerswet 1994
- [[NL-WET-BAG]] — Wet basisregistratie adressen en gebouwen
- [[NL-WET-BGT]] — Wet basisregistratie grootschalige topografie
- [[NL-WET-BRO]] — Wet basisregistratie ondergrond
- [[NL-WET-WOZ]] — Wet waardering onroerende zaken

## Applicable EU legislation

Recorded once, country-neutrally, with `applies-in → NL`:

- [[EU-GDPR]] · [[EU-OPEN-DATA-DIRECTIVE]] · [[EU-NIS2]]

_Minimal anchors created in Batch 3 to carry the implementation chain;
Batch 8 deepens them._

---

Last updated: 2026-08-14 (Batch 5).

## Intelligence and security services

Added with the intelligence-services batch. These entities sit **outside**
EU data law — see [[DOMAIN-NATIONAL-SECURITY]] — so none of them appears in
the *Applicable EU legislation* list above, and that absence is deliberate.

- [[NL-AIVD]] — civilian service, `part-of` [[NL-BZK]] _(the only service in
  this batch the Atlas can place in a ministry alongside [[DE-BFV]])_
- [[NL-MIVD]] — military service, under Defence _(no ministry edge: the
  Ministry of Defence is not an Atlas entity)_
- [[NL-TIB]] — **binding prior** review of intended use of special powers
- [[NL-CTIVD]] — **retrospective** oversight of how powers were used

Legislation:

- [[NL-WIV-2017]] — one act for **both** services, and for both reviewers.
  The Netherlands and Belgium are the two single-organic-act countries in
  the Atlas.
- [[NL-TWCO]] — temporary act, in force 1 July 2024, **expiring four years
  later**. The first Atlas entity whose `status: active` is known in advance
  to be temporary.
