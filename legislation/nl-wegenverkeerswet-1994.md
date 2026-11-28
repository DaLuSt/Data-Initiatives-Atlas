---
id: NL-WEGENVERKEERSWET-1994
type: act
name: Wegenverkeerswet 1994
alternative_names:
  - WVW 1994
  - Wegenverkeerswet
description: >
  Dutch road traffic act of 1994, the statutory basis of the vehicle
  registration maintained by the RDW.

level: national
country: NL
region: EU

status: active
rank: ordinary
confidence: medium
coverage: low
verification: primary-source
start_date: 1995-01-01
end_date: null
last_verified: "2026-11-28"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations:
  - NL-RDW
related_entities:
  - NL-BASISREGISTRATIES
relationships:
  - type: applies-in
    target: NL
    source: fact
    evidence: "Wegenverkeerswet 1994 is a Dutch act, published on wetten.overheid.nl under identifier BWBR0006622 (wetten.overheid.nl/BWBR0006622), confirmed 2026-08-21. Anchor edge — added under the rule in metadata/relationship-types.md §2.3 that every entity must reach its scope anchor. It asserts scope and nothing more."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Wetstechnische informatie, Wegenverkeerswet 1994 (BWBR0006622)"
    url: "https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0006622/BWBR0006622.WTI"
    publisher: "Basiswettenbestand (officiele-overheidspublicaties.nl)"
    accessed: "2026-11-28"
  - title: "Wegenverkeerswet 1994 — BWBR0006622"
    url: "https://wetten.overheid.nl/BWBR0006622"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
  - title: "Wegenverkeerswet 1994 — informatie"
    url: "https://wetten.overheid.nl/BWBR0006622/informatie"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
---

# Wegenverkeerswet 1994

> **Corrected 2026-11-28** (roadmap #775): `start_date` is the date of entry into force, **1 January 1995**, not the date the act was signed (1994-04-21). Source: the BWB's technical record for the act (BWBR0006622, wetstechnische informatie, read directly): the act came into force in stages, the first on 1995-01-01 (by a decree signed 15 December 1994), then 1995-05-01 and 1996-06-01 (Stb. 1996, 279); the first stage is the start_date.

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.

## Description

The statutory basis of [[NL-BRV]], the base registration of vehicles. The
statute text opens: *"Wet van 21 april 1994, houdende vervanging van de
Wegenverkeerswet"* — enacted 21 April 1994 (recorded as `start_date`
until 2026-11-28; see the correction above). BWBR0006622 and the official abbreviations `WVW` / `WVW 1994`
are both confirmed on the `wetten.overheid.nl` metadata page.

## A general act that happens to contain a base registration

Like the Wet WOZ, this is not a registration statute. It is the Dutch **road
traffic act** — licensing, vehicle requirements, traffic offences — and the
vehicle registration sits inside it.

Three of the seven acts in this batch are of this kind: general statutes with
a base registration inside them (Wegenverkeerswet, Wet WOZ, Kadasterwet), and
four were written to constitute a registration (BAG, BGT, BRO,
Handelsregisterwet). That split is invisible from the register entities and
visible from the statutes, which is a decent argument for having created
them.

## Relationships

- `applies-in` [[NL]] — an anchor edge.

## Which body

[[NL-RDW]] is listed under `organisations` because it maintains [[NL-BRV]], which this instrument governs (the edges are on [[NL-BRV]]). That is an association drawn from edges the Atlas already holds, not a statement of the instrument's text: which authority supervises compliance with it was not read. (Added 2026-11-14, roadmap #770.)

## Sources

Listed in frontmatter.
