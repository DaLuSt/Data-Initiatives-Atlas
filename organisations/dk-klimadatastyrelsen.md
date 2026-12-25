---
id: DK-KLIMADATASTYRELSEN
type: organisation
name: DMI, Kort og Grunddata
name_en: "DMI, Maps and Basic Data"
alternative_names:
  - DMI, Maps and Basic Data
  - DMIKG
  - Klimadatastyrelsen
  - KDS
  - Agency for Climate Data
  - Danish Agency for Climate Data
description: >
  Danish agency for weather, climate, maps and basic data, formed on 1 December
  2026 by merging Klimadatastyrelsen (the Agency for Climate Data) with the
  Danish Meteorological Institute. It takes over Klimadatastyrelsen's work:
  Datafordeleren, the national channel for Danish basic data, and full or partial
  responsibility for four acts, on location-based information, the INSPIRE
  Directive, the register of utility owners, and addresses.

level: national
country: DK
region: EU

status: active
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-12-25"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
  - DOMAIN-GEOSPATIAL
organisations: []
related_entities:
  - DK
  - DK-DATAFORDELER
  - EU-INSPIRE
  - EU-EUROGEOGRAPHICS
relationships:
  - type: part-of
    target: DK
    source: fact
    evidence: "Confirmed by reading klimadatastyrelsen.dk's own 'Lovstof' page directly (2026-08-25, again 2026-12-25; it still uses the old name): 'Bekendtgørelsen fastsætter hvilke beføjelser i ovennævnte love, Klimadatastyrelsen udøver på vegne af klima-, energi- og forsyningsministeren' (the executive order sets out which powers under the above acts Klimadatastyrelsen exercises on behalf of the Minister for Climate, Energy and Utilities) — a Danish state agency acting on ministerial authority. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EUROGEOGRAPHICS
    source: fact
    evidence: "PARTIALLY CLOSES discovery/unresolved.md row #50. EuroGeographics' own member profile page (eurogeographics.org/member/agency-for-data-supply-and-infrastructure/), read directly 2026-09-19, states 'Member status: Full', 'National name: Klimadatastyrelsen', 'English spelling: Agency for Climate Data', with the agency's own Copenhagen postal address. This is a direct membership statement on EuroGeographics' own site, not the composition-rule inference the other five member edges rest on."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "About DMI, Maps and Basic Data"
    url: "https://eng.klimadatastyrelsen.dk/about-us"
    publisher: "DMI, Kort og Grunddata"
    accessed: "2026-12-25"
  - title: "Om DMI, Kort og Grunddata"
    url: "https://klimadatastyrelsen.dk/om-dmi-kort-og-grunddata/om-os"
    publisher: "DMI, Kort og Grunddata"
    accessed: "2026-12-25"
  - title: "Organisation"
    url: "https://klimadatastyrelsen.dk/om-dmi-kort-og-grunddata/organisation"
    publisher: "DMI, Kort og Grunddata"
    accessed: "2026-12-25"
  - title: "Lovstof"
    url: "https://klimadatastyrelsen.dk/om-dmi-kort-og-grunddata/lovstof"
    publisher: "DMI, Kort og Grunddata"
    accessed: "2026-12-25"
  - title: "Agency for Climate Data — member profile"
    url: "https://eurogeographics.org/member/agency-for-data-supply-and-infrastructure/"
    publisher: "EuroGeographics"
    accessed: "2026-12-25"
---

# DMI, Kort og Grunddata

> **Merged on 1 December 2026** (found 2026-12-25, roadmap #1096: the pages this entry cited had moved). The agency's own page:
> "Danmarks Meteorologiske Institut (DMI) og Klimadatastyrelsen (KDS) blev den 1. december 2026 fusioneret til én samlet styrelse
> under navnet DMI, Kort og Grunddata." The entry keeps its ID, DK-KLIMADATASTYRELSEN, because the merged agency carries on
> everything it describes. The site was still being rebuilt that day, and its page on legislation still names Klimadatastyrelsen.

## Description

The agency describes itself as the authority for mapping and basic data ("kortlægnings- og grunddatamyndighed") that collects,
produces and maintains maps, geodata, basic data and selected registers, besides its weather and climate work ("Om os", read
2026-12-25).

## It runs Datafordeleren

The "Organisation" page, read 2026-12-25, shows a centre for basic data ("Center for Grunddata") with a unit for managing the
Data Distributor and the data supply ("Forvaltning af Datafordeler og Dataforsyning"). Before the merger the same page showed an
office for Datafordeleren (read 2026-08-25). This supports the `maintained-by` edge that [[DK-DATAFORDELER]] carries.

## Four acts, one with an incidental find for [[EU-INSPIRE]]

Confirmed by reading klimadatastyrelsen.dk's own "Lovstof" page directly
(2026-08-25): "Klimadatastyrelsen har helt eller delvist ansvar for
følgende love: Lov om stedbestemt information [Act on Geographically
Referenced Information, Act No. 380 of 26 April 2017], Lov om
infrastruktur for geografisk information i den Europæiske Union
(INSPIRE) [the Danish INSPIRE transposition act], Lov om
Ledningsejerregistret (LER-loven) [Utility Owner Register Act] og
Adresseloven [Address Act]."

The same page names the INSPIRE act precisely: "Lov om infrastruktur for
geografisk information i Den Europæiske Union (INSPIRE-loven). Loven
gennemfører INSPIRE direktivet i dansk ret ... Lbk. nr. 746 af
15.06.2017" — Denmark's INSPIRE transposition, Consolidated Act
(Lovbekendtgørelse) No. 746 of 15 June 2017. [[EU-INSPIRE]] carried no
Danish `applies-in` edge before this pass; it now does, sourced to this
citation.

## Not modelled

- The **four acts named above** as separate law entities. Only the
  INSPIRE act's citation was added as a relationship (on [[EU-INSPIRE]]
  itself); the Act on Geographically Referenced Information, the Utility
  Owner Register Act and the Address Act are named and dated here but no
  entity was created for any of them, matching the threshold this Atlas
  applies elsewhere (e.g. [[PL-GUS]]'s Act on Public Statistics).
- `retsinformation.dk`, Denmark's official legal-text portal, cited on
  the Lovstof page for every act — it is a JavaScript single-page
  application returning no static content ("You need to enable
  JavaScript to run this app"), so none of the underlying legal texts
  were read directly; every citation here is as Klimadatastyrelsen's own
  page quotes it.
- The **start date** is left empty: the merger is dated (above), but no source read says when Klimadatastyrelsen began.
- The Danish Meteorological Institute as an entity of its own.

## A EuroGeographics member, found — 2026-09-19

`discovery/unresolved.md` row #50 asks which of EuroGeographics' roughly
60 member organisations are Atlas entities. EuroGeographics' own member
profile page, read directly, confirms Klimadatastyrelsen as a **full
member**, under the English spelling "Agency for Climate Data" — the
agency's former name, retained on the profile despite the 2023 rename
recorded elsewhere on this entity. `participates-in` [[EU-EUROGEOGRAPHICS]]
is recorded at `confidence: high`, since the source is EuroGeographics'
own membership directory rather than the composition-rule inference the
other five member edges rest on.

## Relationships

- `part-of` [[DK]] — anchor edge.
- `participates-in` [[EU-EUROGEOGRAPHICS]] — see above.

[[DK-DATAFORDELER]] carries the `maintained-by` edge pointing here.
[[EU-INSPIRE]] carries the `applies-in` [[DK]] edge this pass's Lovstof
reading supports.

## Sources

Listed in frontmatter, all read 2026-12-25. `retsinformation.dk` was tried
on 2026-08-25 and could not be read (it needs scripts).
