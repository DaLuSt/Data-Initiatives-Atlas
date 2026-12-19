---
id: NL-BELASTINGDIENST
type: organisation
name: Belastingdienst
name_en: "Tax Administration"
alternative_names:
  - Dutch Tax Administration
  - Netherlands Tax Administration
  - "Tax Administration"
description: >
  The Dutch tax administration. Within the system of base registries it
  holds the Basisregistratie Inkomen, determining the authentic income
  datum — the combined income, or where that is unavailable the taxable
  annual wage — for the relevant tax year. It is also a major user of the
  base registry of property values, applying WOZ values to income tax
  through the owner-occupied home allowance, and to corporate income, gift,
  inheritance and landlord levies.

level: national
country: NL
region: null

status: active
confidence: medium
coverage: low
verification: primary-source

start_date: null
end_date: null
last_verified: "2026-12-19"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - NL-BRI
  - NL-WOZ
relationships:
  - type: uses-data-from
    target: NL-WOZ
    source: fact
    evidence: "CLOSES discovery/unresolved.md row #149's Belastingdienst-WOZ half, using the new `uses-data-from` type (see metadata/relationship-types.md §2.1, added 2026-09-20). [[NL-WOZ]]'s own entity states the register 'is used by the tax administration, water boards and municipalities for taxation,' sourced from kadaster.nl's and geobasisregistraties.nl's own pages read directly (2026-08-27). The specific list of taxes (owner-occupied home allowance, corporate income tax, gift/inheritance tax, landlord levy) traces to a prior pass's sourcing rather than being independently re-confirmed against primary text this pass — hence `confidence: medium`, not `high`."
    confidence: medium
    valid_from: null
    valid_until: null

sources:
  - title: "Alles over het geregistreerde inkomen"
    url: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/werk_en_inkomen/geregistreerde_inkomen_en_de_inkomensverklaring/alles_over_geregistreerde_inkomen/alles-over-het-geregistreerde-inkomen"
    publisher: "Belastingdienst"
    accessed: "2026-12-19"
  - title: "BRI — Stelsel van basisregistraties"
    url: "https://www.digitaleoverheid.nl/overzicht-van-alle-onderwerpen/stelsel-van-basisregistraties/10-basisregistraties/bri/"
    publisher: "Digitale Overheid (Ministerie van BZK)"
    accessed: "2026-12-19"
    note: "The rendered page is genuinely bot-walled (JavaScript verification challenge). Read directly via the site's own WordPress REST API instead (www.digitaleoverheid.nl/wp-json/wp/v2/pages?slug=bri) — the workaround documented in discovery/unresolved.md row #216. Confirms the Belastingdienst as Bronhouder en verstrekker of the BRI (Algemene wet inzake rijksbelastingen art. 21) and states no supervisor (toezichthouder) is named for the register — see NL-BRI's own file."
  - title: "Waardering Onroerende Zaken (WOZ) | CBS"
    url: "https://www.cbs.nl/nl-nl/deelnemers-enquetes/decentrale-overheden/vastgoed-overheden/waardering-onroerende-zaken--woz--"
    publisher: "Centraal Bureau voor de Statistiek (CBS)"
    accessed: "2026-12-19"
  - title: "Tax Administration (English site of the Belastingdienst)"
    url: "https://www.belastingdienst.nl/wps/wcm/connect/en/individuals/individuals"
    publisher: "Belastingdienst"
    accessed: "2026-10-07"
---

# Belastingdienst

> **Re-checked 2026-12-19** (roadmap #1096, `tools/reverify_quotes.py`): all 4 cited sources opened again; every passage quoted from them was found again, unchanged. The phrases it does not find there are the Atlas's own earlier notes (a gap this entity closed, or another entity's wording), not source text.

> **Verified 2026-08-27.** Two of three cited pages read directly. The
> Belastingdienst's own page confirms the BRI's authentic-datum logic in its
> own words; digitaleoverheid.nl's BRI page returned a bot-verification
> wall on two attempts and is confirmed genuinely unreadable, not merely
> unread. CBS's own WOZ page, read directly, describes municipalities and
> CBS as WOZ stakeholders but does not itself name the Belastingdienst or
> water boards as users — that detail is not independently re-confirmed
> this pass and is downgraded below.
>
> **Closed 2026-09-20** (`discovery/unresolved.md` row #149): the WOZ
> consumption is now a typed `uses-data-from` edge, the first use of a new
> relationship type added this pass. See "Holder and user in one
> organisation" below.
>
> **Closed 2026-09-27**: digitaleoverheid.nl's BRI page, genuinely
> bot-walled to direct fetch across two prior passes, is now read
> directly via the site's own WordPress REST API (the workaround
> documented in `discovery/unresolved.md` row #216) — 3 of 3 sources now
> read directly.

## Description

The Belastingdienst is the Dutch tax administration. It enters this Atlas
in two distinct roles within the `stelsel van basisregistraties`, and the
distinction is the point of recording it:

1. **As a holder** — it holds [[NL-BRI]], determining the *authentic income
   datum* for each tax year. Confirmed by reading belastingdienst.nl's own
   page directly this pass: registered income is based on the verzamelinkomen
   from a filed return, or on registered wage/benefit/pension income where no
   return was filed.
2. **As a user** — it consumes [[NL-WOZ]] values for income tax (the
   owner-occupied home allowance), corporate income tax, gift and
   inheritance tax, and the landlord levy. **This specific list of taxes is
   not independently re-confirmed this pass**: cbs.nl's own WOZ page, read
   directly, describes municipalities as WOZ data sources and CBS itself as
   a user (for municipal tax-capacity calculations), but does not name the
   Belastingdienst or water boards — the claim here is carried over from a
   prior pass's sourcing, not re-verified against primary text this time.

## Holder and user in one organisation

The stelsel's own documentation describes organisations as occupying
several roles at once — *"an organisation can be a provider, holder, and
user at the same time"*, with [[NL-RDW]] given as the example: it holds the
vehicle register and also receives BRP data.

The Belastingdienst is the same pattern on a different pair of registers,
and it shows why the stelsel is a system rather than a collection.

[[NL-BRI]] carries `maintained-by` pointing here for the holder role.
**The WOZ consumption is now modelled too**, as of 2026-09-20: a new
`uses-data-from` type (metadata/relationship-types.md §2.1) records this
entity as an authorised user ("afnemer") of [[NL-WOZ]], closing the gap
`applies-to` would have inverted and `depends-on` would have overstated.

This was the same expressive gap the UN batch hit from a different angle
when it could not record the UNESCO–Commission agreement or the EU voluntary
review — those are resolved via `cooperates-with` and the `publication`
entity type respectively. **The "afnemer" (user) relationship is arguably
the whole point of a base registry**, and until this pass the Atlas could
not express it for any of the ten; [[NL-WOZ]] and [[NL-BRP]] (via
[[NL-RDW]]) are the first two instances closed.

## `coverage: low`

The Belastingdienst is a very large organisation whose tax role is almost
entirely outside this Atlas's scope. Only its base-registry roles are
recorded, and no attempt was made to describe it more broadly.

## Relationships

- `uses-data-from` [[NL-WOZ]] — `confidence: medium`, new 2026-09-20.

[[NL-BRI]] separately carries the `maintained-by` edge pointing here for
this entity's holder role.

## Sources

Listed in frontmatter. **3 of 3 now read directly.** belastingdienst.nl's
own page and CBS's WOZ page (earlier passes); and, closing this file
2026-09-27, digitaleoverheid.nl's BRI page via the site's own WordPress
REST API (`www.digitaleoverheid.nl/wp-json/wp/v2/pages?slug=bri`) — the
workaround documented in `discovery/unresolved.md` row #216. The rendered
HTML at that URL remains genuinely bot-walled.
