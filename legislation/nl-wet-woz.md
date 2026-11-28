---
id: NL-WET-WOZ
type: act
name: Wet waardering onroerende zaken
alternative_names:
  - Wet WOZ
  - WOZ-wet
description: >
  Dutch act of 1994 governing the valuation of immovable property. It
  regulates the valuation of all real estate in the Netherlands for tax
  collection and for the housing valuation system, and is the statutory basis
  of the base registration of property values.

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
organisations: []
related_entities:
  - NL-BASISREGISTRATIES
relationships:
  - type: applies-in
    target: NL
    source: fact
    evidence: "Wet waardering onroerende zaken is a Dutch act, published on wetten.overheid.nl under identifier BWBR0007119 (wetten.overheid.nl/BWBR0007119), confirmed 2026-08-21. Anchor edge — added under the rule in metadata/relationship-types.md §2.3 that every entity must reach its scope anchor. It asserts scope and nothing more."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Wetstechnische informatie, Wet waardering onroerende zaken (BWBR0007119)"
    url: "https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0007119/BWBR0007119.WTI"
    publisher: "Basiswettenbestand (officiele-overheidspublicaties.nl)"
    accessed: "2026-11-28"
  - title: "Wet waardering onroerende zaken — BWBR0007119"
    url: "https://wetten.overheid.nl/BWBR0007119"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
  - title: "Wet waardering onroerende zaken"
    url: "https://nl.wikipedia.org/wiki/Wet_waardering_onroerende_zaken"
    publisher: "Wikipedia"
    accessed: "2026-08-21"
  - title: "Wet waardering onroerende zaken — informatie"
    url: "https://wetten.overheid.nl/BWBR0007119/informatie"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
---

# Wet waardering onroerende zaken

> **Corrected 2026-11-28** (roadmap #775): `start_date` is the date of entry into force, **1 January 1995**, not the date the act was signed (1994-12-15). Source: the BWB's technical record for the act (BWBR0007119, wetstechnische informatie, read directly), whose entry for the new regulation is dated 1995-01-01, with the act itself (Stb. 1994, 874) as the commencement source.

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.

## Description

The statutory basis of [[NL-WOZ]], adopted in **1994**. The statute text
opens: *"Wet van 15 december 1994, houdende algemene regels inzake de
waardering van onroerende zaken"* — enacted 15 December 1994 (recorded
as `start_date` until 2026-11-28; see the correction above). BWBR0007119 and the official abbreviations `WOZ` / `Wet
WOZ` are both confirmed on the `wetten.overheid.nl` metadata page.

## The one register statute that is not about a register

The other six acts in this batch exist to constitute a registration. The Wet
WOZ exists to govern **valuation** — municipalities determine the WOZ value
of every property for tax purposes — and the base registration is a
consequence of that, not its purpose.

That is why [[NL-WOZ]] is the register in the stelsel whose *content* is a
number produced by an administrative judgement rather than a fact recorded
from the world. The distinction matters for anyone reasoning about data
quality across the ten.

## Relationships

- `applies-in` [[NL]] — an anchor edge.

## Sources

Listed in frontmatter.
