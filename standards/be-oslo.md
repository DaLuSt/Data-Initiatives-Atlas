---
id: BE-OSLO
type: standard
name: OSLO
alternative_names:
  - Open Standaarden voor Linkende Organisaties
  - Open Standards for Linking Organisations
  - Open Standards for Local Administrations (OSLO, original name)
description: >
  Flemish semantic interoperability standard providing open, extensible
  data vocabularies for exchanging core government data — contact
  information, persons, location and public-service delivery. Development
  began in October 2012 under the name "Open Standards for Local
  Administrations," led by V-ICT-OR (the Flemish local-government ICT
  association) as a public-private collaboration with 58 people from 28
  organisations; version 1.0 was released 30 May 2013. That original
  initiative is marked as completed and archived in the European
  Commission's Interoperable Europe catalogue. A broader successor
  effort, "Open Standaarden voor Linkende Organisaties", continues under the
  Flemish government. Its register names a responsible public body for each
  standard, most often [[BE-DIGITAAL-VLAANDEREN]].

level: subnational
country: BE
region: EU

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: 2012-10-01
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - BE-DIGITAAL-VLAANDEREN
relationships:
  - type: maintained-by
    target: BE-DIGITAAL-VLAANDEREN
    source: fact
    evidence: "Read 2026-12-25 in the Flemish government's 'OSLO Standaardenregister' (data.vlaanderen.be/standaarden), whose data name a responsible organisation for each standard: 141 of the 266 standards listed name Agentschap Digitaal Vlaanderen. The others name other public bodies, such as Agentschap Wegen en Verkeer (42), so the agency maintains the largest part of OSLO, not all of it."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "OSLO — Open Standards for Local Administrations, Flanders"
    url: "https://interoperable-europe.ec.europa.eu/collection/oslo-open-standards-local-administrations-flanders/solution/oslo-open-standards-local-administrations-flanders"
    publisher: "European Commission — interoperable Europe"
    accessed: "2026-12-25"
  - title: "OSLO Standaardenregister"
    url: "https://data.vlaanderen.be/standaarden/"
    publisher: "Vlaamse overheid (data.vlaanderen.be)"
    accessed: "2026-12-25"
---

# OSLO

> **Re-read 2026-12-25** (roadmap #1096). The `maintained-by` link rested on a search result nobody had opened; it now rests on the
> Flemish government's own OSLO register. That register lists 266 standards (187 with the status "erkende standaard", recognised
> standard) and names a responsible body for each: Digitaal Vlaanderen for 141, and for the rest other public bodies, such as the
> roads agency (Agentschap Wegen en Verkeer, 42). No page read states when or why the initiative was renamed.

> **Added 2026-09-04, `verification: primary-source` from creation.**
> `discovery/research-queue.md` had flagged OSLO as "a major European
> semantic-interoperability programme, entirely unmodelled," blocked (it
> said) on the Atlas having no `level` term for a Belgian Region —
> resolved by `level: subnational`, added 2026-08-21. The European
> Commission's own interoperable Europe catalogue page was read
> directly this pass; the current, post-2017 phase of OSLO rests on a
> WebSearch-surfaced secondary summary that was not independently
> fetched, and is flagged as such below.

## Description

OSLO provides open, extensible data vocabularies for four domains: contact
information, persons, location and public-service delivery. Reading the
European Commission's own **interoperable Europe** catalogue page
directly: development began in **October 2012** under the original name
**"Open Standards for Local Administrations,"** led by **V-ICT-OR** (the
Flemish local-government ICT association) as a public-private
collaboration involving **58 people from 28 organisations**, sponsored by
ICT service providers and government bodies including Belgacom, CIPAL and
Digipolis. **Version 1.0 was released 30 May 2013**, after a public
review period.

## Built on the EU's own core vocabularies

The same page states the specifications are **"a local extension of the
standards developed at European level within the ISA Programme"**
(Interoperability Solutions for European Public Administrations),
specifically extending the EU's Core Person, Core Business, Core
Location and Core Public Service vocabularies. No relationship is
asserted to those EU-level vocabularies, because none is an Atlas entity
— the same restraint the Atlas already applies to unmodelled European
vocabularies elsewhere (see [[EU-DCAT-AP]]'s own upstream, [[INTL-DCAT]]).

## Two phases, one name

The European Commission's own catalogue entry records the **original**
OSLO initiative — the local-government-scoped one V-ICT-OR led — as
**archived**. The current OSLO is the Flemish government's register of
data standards, read 2026-12-25 (see above); the spelled-out name "Open
Standaarden voor Linkende Organisaties" was not on the pages read. This entity's `status: active`
and `maintained-by` edge describe that later, continuing phase; the
`start_date` records the original 2012 origin because no source read
gives a separate founding date for the renamed continuation.

## Not modelled

- The EU's own **ISA Programme core vocabularies** (Person, Business,
  Location, Public Service) that OSLO extends. Not Atlas entities.
- **V-ICT-OR**, OSLO's original 2012 initiator, now a secondary role
  once the Flemish government took over stewardship.

## Relationships

- `maintained-by` [[BE-DIGITAAL-VLAANDEREN]], for the largest part of its standards.

## Sources

Listed in frontmatter, both read 2026-12-25.
