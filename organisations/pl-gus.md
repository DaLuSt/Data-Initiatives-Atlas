---
id: PL-GUS
type: organisation
name: Główny Urząd Statystyczny
name_en: "Statistics Poland"
alternative_names:
  - GUS
  - Statistics Poland
  - Central Statistical Office
description: >
  Polish national statistical office: a central government office
  responsible for collecting and providing statistical information on most
  areas of public life and some aspects of private life. It operates under
  the Act on Public Statistics of 29 June 1995, which defines its
  competencies, tasks and organisation. As national coordinator of Polish
  public statistics it is obliged to provide statistical information at many
  levels, including transmitting European statistics to Eurostat, and it
  describes the European Statistical System as the partnership between the
  Commission through Eurostat and the national statistical offices, with
  Regulation (EC) No 223/2009 as its framework legal act.

level: national
country: PL
region: null

status: active
confidence: medium
coverage: medium
verification: primary-source
organisation_role: executive

start_date: null
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - PL
  - EU-ESS
  - EU-EUROSTAT
  - PL-USTAWA-STATYSTYCE-1995
relationships:
  - type: governed-by
    target: PL-USTAWA-STATYSTYCE-1995
    source: fact
    evidence: "A research-queue pickup (2026-09-04) created the entity this file's own description had named and dated but not linked. Reading bip.stat.gov.pl's own legal-acts page directly confirms the Ustawa z dnia 29 czerwca 1995 r. o statystyce publicznej (Dz.U. 1995 Nr 88 poz. 439) determines the principles and foundations for statistical research and defines GUS's competencies, tasks and organisation. Same pattern as NL-CBS's edge to NL-WET-CBS, DE-BSI's edge to DE-BSIG, and BE-STATBEL's edge to BE-STATISTIEKWET-1962."
    confidence: medium
    valid_from: 1995-11-01
    valid_until: null
  - type: part-of
    target: PL
    source: fact
    evidence: "Confirmed by reading bip.stat.gov.pl's own page directly (2026-08-26): 'Prezes GUS, jako centralny organ administracji rządowej właściwy w sprawach statystyki, pełni rolę koordynacyjną w systemie polskiej statystyki publicznej' (the President of GUS, as the central government administrative authority for statistics, fulfils a coordinating role within Poland's public statistics system), citing Article 25 of the Act on Public Statistics. Anchor edge under metadata/relationship-types.md §2.3."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: part-of
    target: EU-ESS
    source: fact
    evidence: "Confirmed by reading stat.gov.pl's own ESS page directly (2026-08-26): GUS describes the European Statistical System as the partnership between the Commission (Eurostat) and the national statistical offices and other national bodies responsible in each member state for developing, producing and disseminating European statistics, with Regulation (EC) No 223/2009 as the framework legal act. bip.stat.gov.pl's own page, also read directly, confirms GUS's national-coordinator role. stat.gov.pl's 'Dane Eurostatu' page was read but does not itself state the transmission obligation in those words."
    confidence: medium
    valid_from: null
    valid_until: null
  - type: governed-by
    target: PL-USTAWA-ZARZADZANIE-DANYMI
    source: fact
    evidence: "Read 2026-12-24. Article 17: 'Właściwym podmiotem, o którym mowa w art. 7 ust. 1 rozporządzenia 2022/868, jest Prezes Głównego Urzędu Statystycznego'."
    confidence: high
    valid_from: 2026-07-23
    valid_until: null

sources:
  - title: "ESS — Europejski System Statystyczny oraz Eurostat"
    url: "https://stat.gov.pl/statystyka-miedzynarodowa/instytucjeorganizacje-miedzynarodowe/ess-europejski-system-statystyczny-oraz-eurostat/"
    publisher: "Główny Urząd Statystyczny (GUS)"
    accessed: "2026-08-26"
  - title: "Polski system statystyczny — Biuletyn Informacji Publicznej GUS"
    url: "https://bip.stat.gov.pl/dzialalnosc-statystyki-publicznej/polski-system-statystyczny/"
    publisher: "Główny Urząd Statystyczny (GUS)"
    accessed: "2026-08-26"
  - title: "Dane Eurostatu — GUS"
    url: "https://stat.gov.pl/dla-mediow/dane-eurostatu/"
    publisher: "Główny Urząd Statystyczny (GUS)"
    accessed: "2026-08-26"
  - title: "Rekomendacje międzynarodowe dotyczące doskonalenia jakości w statystyce publicznej"
    url: "https://bip.stat.gov.pl/dzialalnosc-statystyki-publicznej/jakosc-w-statystyce/rekomendacje-miedzynarodowe"
    publisher: "Główny Urząd Statystyczny (GUS)"
  - title: "Ustawa z dnia 27 marca 2026 r. o zarządzaniu danymi, Dz.U. 2026 poz. 548, PDF"
    url: "https://api.sejm.gov.pl/eli/acts/DU/2026/548/text.pdf"
    publisher: "Sejm of the Republic of Poland, ELI service"
    accessed: "2026-12-24"
---

# GUS — Główny Urząd Statystyczny

> **Corrected 2026-11-28** (roadmap #775): The edge dates move from 1995-06-29, the signing date of [[PL-USTAWA-STATYSTYCE-1995]], to 1995-11-01, the date it entered into force (the Sejm's ELI record; see that entity).

> **Verified 2026-08-26.** Three of four cited pages were read directly.

## Description

GUS is Poland's national statistical office — a central government office
collecting and providing statistical information across most areas of public
life. It operates under the **Act on Public Statistics of 29 June 1995**,
which defines its competencies, tasks and organisation.

As **national coordinator** of Polish public statistics it is obliged to
provide statistical information at many levels, **including transmitting
European statistics to Eurostat**.

## The best-sourced ESS membership in the Atlas

Five national statistical offices now sit in [[EU-ESS]], and this one has
the strongest evidence of any of them.

The other four attach on the ESS **composition rule** — the partnership is
defined as the Commission plus the national statistical institutes, and each
office is its country's NSI, so membership follows. That reasoning is sound
but it is the Atlas joining two facts.

GUS's own pages **describe the European Statistical System directly**, in
the same terms as Eurostat and Regulation (EC) No 223/2009, and state GUS's
obligation to transmit European statistics to Eurostat. The membership is
asserted by the member, on its own site, in its own words.

| Country | Office | Basis for `part-of` [[EU-ESS]] |
|---|---|---|
| Netherlands | [[NL-CBS]] | composition rule |
| Germany | [[DE-DESTATIS]] | composition rule |
| Belgium | [[BE-STATBEL]] | composition rule |
| Spain | [[ES-INE]] | composition rule + INE's own SEE explanation |
| **Poland** | **GUS** | **its own ESS page + stated Eurostat obligation** |
| France | *(INSEE not modelled)* | — |

**France remains the only modelled country with no statistical office**, and
that hole is now visible in a five-member structure rather than among
unconnected nodes.

## Not asserted

**No edge to [[EU-EUROSTAT]] directly**, despite the sourced obligation to
transmit statistics to it. The transmission is an operational duty flowing
from ESS membership, and the Atlas records the membership. Adding a second
edge would double-count one relationship — and "transmits data to" is
another instance of the missing data-movement vocabulary the register batch
documented.

**No edge to [[UN-FPOS]]**, [[UN-UNSC]] or [[UN-CES]]. Nothing read connects
GUS to the UN statistical layer, which the UN batch reached through
[[EU-EUROSTAT]] rather than through national offices.

## Relationships

- `governed-by` [[PL-USTAWA-STATYSTYCE-1995]] — closed 2026-09-04.
- `part-of` [[PL]] — anchor edge, confirmed 2026-08-26.
- `part-of` [[EU-ESS]].

## Sources

Listed in frontmatter — four GUS pages, three read directly in the
2026-08-26 pass. `bip.stat.gov.pl`'s legal-acts page was read again in
the 2026-09-04 pass that closed the Act on Public Statistics gap.
