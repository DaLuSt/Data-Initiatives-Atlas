---
id: NL-KADASTERWET
type: act
name: Kadasterwet
alternative_names: []
description: >
  Dutch act of 3 May 1989 containing rules on the public registers for
  registered property and on the cadastre. The cadastral base registration
  and the topographic base registration are maintained under it as authentic
  data, with database rights reserved to the Dienst voor het kadaster en de
  openbare registers.

level: national
country: NL
region: EU

status: active
rank: ordinary
confidence: medium
coverage: medium
verification: primary-source
start_date: 1992-01-01
end_date: null
last_verified: "2026-11-29"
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
    evidence: "Kadasterwet is a Dutch act, published on wetten.overheid.nl under identifier BWBR0004541 (wetten.overheid.nl/BWBR0004541), confirmed 2026-08-21. Anchor edge — added under the rule in metadata/relationship-types.md §2.3 that every entity must reach its scope anchor. It asserts scope and nothing more."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Wetstechnische informatie, Kadasterwet (BWBR0004541)"
    url: "https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0004541/BWBR0004541.WTI"
    publisher: "Basiswettenbestand (officiele-overheidspublicaties.nl)"
    accessed: "2026-11-28"
  - title: "Kadasterwet — BWBR0004541"
    url: "https://wetten.overheid.nl/BWBR0004541"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
  - title: "Kadasterwet — informatie"
    url: "https://wetten.overheid.nl/BWBR0004541/informatie"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
  - title: "Organisatiewet Kadaster — informatie"
    url: "https://wetten.overheid.nl/BWBR0006463/2024-01-01/0/informatie"
    publisher: "Overheid.nl (wetten.nl)"
    accessed: "2026-08-21"
---

# Kadasterwet

> **Corrected 2026-11-28** (roadmap #775): `start_date` is the date of entry into force, **1 January 1992**, not the date the act was signed (1989-05-03). Source: the BWB's technical record for the act (BWBR0004541, wetstechnische informatie, read directly), whose first entry for the new regulation is dated 1992-01-01, from a commencement decree signed 20 February 1990 (not itself read).

> **Verified 2026-08-21.** Every cited source was read and confirmed to
> support what this entity says. `verification: primary-source`.

## Description

The Kadasterwet, of **3 May 1989**, contains the rules on the public
registers for registered property and on the cadastre. The statute text
opens: *"Wet van 3 mei 1989, houdende regelen met betrekking tot de openbare
registers voor registergoederen, alsmede met betrekking tot het kadaster"* —
confirming both the date and the description above. `Hoofdstuk 3` governs the
*basisregistratie kadaster* and `Hoofdstuk 6a` the *basisregistratie
topografie*; `Titel 5` of Chapter 1a reserves the *databankenrecht* (database
right). BWBR0004541 is confirmed as the Kadasterwet's own identifier, not a
neighbouring act's — the near-miss this Atlas has already made once, with the
Archiefwet.

## Correction

`alternative_names` previously listed **"Kadasterwet 1989"**. The statute's
own `wetten.overheid.nl` metadata records `Niet officiële titel: Geen` — no
informal title exists for this act — so that name is not attested by the
primary source and has been removed rather than carried forward unread.

## It closes the weakest of the ten

`discovery/research-queue.md` recorded [[NL-BRT]] as *"the only one of the
ten where **no statute was found at all** … the weakest of the ten."*

This act is it. The sources state that **the cadastral base registration and
the topographic base registration** are maintained under the Kadasterwet as
authentic data, with database rights reserved to the Dienst voor het kadaster
en de openbare registers.

So one statute carries **two** of the ten base registrations —
[[NL-BRK]] and [[NL-BRT]] — which is why the gap was hard to find by
searching for a "Wet basisregistratie topografie" that does not exist.

That is the useful shape of this batch: seven statutes for nine registers,
not ten statutes for ten registers. The stelsel's legal underpinning is not
one-to-one, and the Atlas can now show that.

## Not modelled

- The **Organisatiewet Kadaster** (BWBR0006463), which constitutes the
  Dienst voor het kadaster en de openbare registers — [[NL-KADASTER]] — as an
  organisation. The Kadasterwet governs the registers; the Organisatiewet
  governs the body. That pair is the cleanest example in the Atlas of the
  distinction, and only one half is modelled.

## Which body (roadmap #770), 2026-11-29

The sources recorded above state that the registers kept under the Act are maintained by the Dienst voor het
kadaster en de openbare registers, [[NL-KADASTER]]. No edge is drawn from this Act because its text was not read
directly (wetten.overheid.nl blocks automated requests); the body's own legal basis is the Organisatiewet Kadaster
([[NL-ORGANISATIEWET-KADASTER]]), to which [[NL-KADASTER]] is linked.

## Relationships

- `applies-in` [[NL]] — an anchor edge.

## Sources

Listed in frontmatter.
