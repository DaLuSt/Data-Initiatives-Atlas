# countries/

One sub-folder per participating country, `countries/<iso2-lowercase>/`.
Each sub-folder holds exactly two things (`metadata/ontology.md` §3.1):

1. The `country` anchor entity itself, e.g. `nl/nl.md`.
2. A curated `index.md` of wikilinks into the flat type folders
   (`initiatives/`, `legislation/`, ...) for that country's key entities.

A country whose national layer has not been researched still has both: the
anchor carries its position in the European frameworks, and the index is the
standard empty skeleton. How far each country is modelled is visible on the
site, where the country filter shows its entities.

Country-scoped entities themselves (initiatives, legislation, organisations,
...) do **not** live here — they live in their type folder, tagged with
`country: <ISO2>`.

## Participating countries

Most countries start as a base anchor (an anchor entity and an empty index) and
gain a modelled national layer as contributors add it. The non-European parties
to [[INTL-CONVENTION-108]] were added with that treaty and are listed
separately below.

| Country | Code | Folder |
|---|---|---|
| Andorra | `AD` | [`ad/`](ad/) |
| Albania | `AL` | [`al/`](al/) |
| Armenia | `AM` | [`am/`](am/) |
| Austria | `AT` | [`at/`](at/) |
| Azerbaijan | `AZ` | [`az/`](az/) |
| Bosnia and Herzegovina | `BA` | [`ba/`](ba/) |
| Belgium | `BE` | [`be/`](be/) |
| Bulgaria | `BG` | [`bg/`](bg/) |
| Belarus | `BY` | [`by/`](by/) |
| Switzerland | `CH` | [`ch/`](ch/) |
| Cyprus | `CY` | [`cy/`](cy/) |
| Czechia | `CZ` | [`cz/`](cz/) |
| Germany | `DE` | [`de/`](de/) |
| Denmark | `DK` | [`dk/`](dk/) |
| Estonia | `EE` | [`ee/`](ee/) |
| Spain | `ES` | [`es/`](es/) |
| Finland | `FI` | [`fi/`](fi/) |
| France | `FR` | [`fr/`](fr/) |
| United Kingdom | `GB` | [`gb/`](gb/) |
| Georgia | `GE` | [`ge/`](ge/) |
| Greece | `GR` | [`gr/`](gr/) |
| Croatia | `HR` | [`hr/`](hr/) |
| Hungary | `HU` | [`hu/`](hu/) |
| Ireland | `IE` | [`ie/`](ie/) |
| Iceland | `IS` | [`is/`](is/) |
| Italy | `IT` | [`it/`](it/) |
| Liechtenstein | `LI` | [`li/`](li/) |
| Lithuania | `LT` | [`lt/`](lt/) |
| Luxembourg | `LU` | [`lu/`](lu/) |
| Latvia | `LV` | [`lv/`](lv/) |
| Monaco | `MC` | [`mc/`](mc/) |
| Moldova | `MD` | [`md/`](md/) |
| Montenegro | `ME` | [`me/`](me/) |
| North Macedonia | `MK` | [`mk/`](mk/) |
| Malta | `MT` | [`mt/`](mt/) |
| Netherlands | `NL` | [`nl/`](nl/) |
| Norway | `NO` | [`no/`](no/) |
| Poland | `PL` | [`pl/`](pl/) |
| Portugal | `PT` | [`pt/`](pt/) |
| Romania | `RO` | [`ro/`](ro/) |
| Serbia | `RS` | [`rs/`](rs/) |
| Russia | `RU` | [`ru/`](ru/) |
| Sweden | `SE` | [`se/`](se/) |
| Slovenia | `SI` | [`si/`](si/) |
| Slovakia | `SK` | [`sk/`](sk/) |
| San Marino | `SM` | [`sm/`](sm/) |
| Türkiye | `TR` | [`tr/`](tr/) |
| Ukraine | `UA` | [`ua/`](ua/) |
| Holy See | `VA` | [`va/`](va/) |
| Kosovo | `XK` | [`xk/`](xk/) |

### Countries outside Europe that are parties to Convention 108

| Country | Code | Folder |
|---|---|---|
| Argentina | `AR` | [`ar/`](ar/) |
| Cabo Verde | `CV` | [`cv/`](cv/) |
| Mauritius | `MU` | [`mu/`](mu/) |
| Mexico | `MX` | [`mx/`](mx/) |
| Morocco | `MA` | [`ma/`](ma/) |
| Senegal | `SN` | [`sn/`](sn/) |
| Tunisia | `TN` | [`tn/`](tn/) |
| Uruguay | `UY` | [`uy/`](uy/) |

These eight are **not** in the Atlas under the European rule below. They are
here because [[INTL-CONVENTION-108]] — the only binding international treaty
on data protection — is open to accession by any state, and they acceded.
Modelling that treaty without them would have modelled it as the regional
instrument it is expressly not.

They are base anchors, added for the reach of one treaty rather than as a
global country layer. Each says so on its own page. Whether the Atlas should
extend to every United Nations member state is an open scope decision, tracked
in roadmap issue [#451](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/451);
until it is taken, the European rule below is the rule.

### Countries added through the roadmap (UN member states, group by group)

Base anchors with a first sourced slice each, added from the roadmap's country groups
(`discovery/candidates.md` C10). They are outside the European rule below: the roadmap
([#451](https://github.com/DaLuSt/Data-Initiatives-Atlas/issues/451)) is extending the Atlas to the UN member states.

| Country | Code | Folder |
|---|---|---|
| Kenya | `KE` | [`ke/`](ke/) |
| Nepal | `NP` | [`np/`](np/) |
| Philippines | `PH` | [`ph/`](ph/) |
| Somalia | `SO` | [`so/`](so/) |
| Uzbekistan | `UZ` | [`uz/`](uz/) |

### Base anchors created from Wikipedia, verified against UN sources (2026-11-29 and 2026-11-30)

So that every UN member state has an anchor, the owner asked on 2026-11-29 for the last 25 to be created from
Wikipedia, to be verified later. On 2026-11-30 each was checked against the UN's own member-state list (name and date
of admission) and the UN Statistics Division's M49 table (name and ISO code); all 25 matched, and each is now
`verification: primary-source`, `confidence: medium`, with a `high` UN membership edge (`participates-in` [[UN]] then, `member-of` since 2026-12-03). Where an anchor
lists another name in `alternative_names` (a long official name, or a common short one), that name alone still rests
on Wikipedia, which stays in its sources labelled as secondary. Eight of them have since gained national entities
from official sites; the country-group roadmap issues record the rest.

| Country | Code | Folder |
|---|---|---|
| Afghanistan | `AF` | [`af/`](af/) |
| Bhutan | `BT` | [`bt/`](bt/) |
| Cambodia | `KH` | [`kh/`](kh/) |
| Central African Republic | `CF` | [`cf/`](cf/) |
| Comoros | `KM` | [`km/`](km/) |
| Cuba | `CU` | [`cu/`](cu/) |
| Democratic People's Republic of Korea | `KP` | [`kp/`](kp/) |
| Democratic Republic of the Congo | `CD` | [`cd/`](cd/) |
| Djibouti | `DJ` | [`dj/`](dj/) |
| Dominica | `DM` | [`dm/`](dm/) |
| Equatorial Guinea | `GQ` | [`gq/`](gq/) |
| Eritrea | `ER` | [`er/`](er/) |
| Iran (Islamic Republic of) | `IR` | [`ir/`](ir/) |
| Israel | `IL` | [`il/`](il/) |
| Lao People's Democratic Republic | `LA` | [`la/`](la/) |
| Libya | `LY` | [`ly/`](ly/) |
| Marshall Islands | `MH` | [`mh/`](mh/) |
| Myanmar | `MM` | [`mm/`](mm/) |
| Palau | `PW` | [`pw/`](pw/) |
| Syrian Arab Republic | `SY` | [`sy/`](sy/) |
| Tajikistan | `TJ` | [`tj/`](tj/) |
| Tonga | `TO` | [`to/`](to/) |
| Turkmenistan | `TM` | [`tm/`](tm/) |
| Yemen | `YE` | [`ye/`](ye/) |
| Zambia | `ZM` | [`zm/`](zm/) |

### Anchors added for regional-body memberships (2026-12-03)

Anchors that are not UN member states, created by the owner's decisions so that their memberships of regional bodies
can be recorded (`member-of`, `metadata/relationship-types.md` §2.7): the Sahrawi Arab Democratic Republic, an African
Union member with no ISO or M49 code (hence `XS`, see below), and the State of Palestine, a UN non-Member Observer State
in the M49 table, a member of the OIC and the Union for the Mediterranean. The Cook Islands and Niue (in ISO and M49) were added the same day for their full membership of the Pacific Islands Forum and the Pacific Community; dependent territories that some bodies list (Montserrat, French Polynesia, New Caledonia, Hong Kong) were deliberately not anchored. **Exception, 2026-12-04 (owner's decision):** the Faroe Islands, Guernsey, the Isle of Man and Jersey (all in ISO and M49) were anchored so that the European Commission's adequacy decision for each can carry `applies-in`; no other dependent territory is anchored.

| Country | Code | Folder |
|---|---|---|
| Sahrawi Arab Democratic Republic | `XS` | [`xs/`](xs/) |
| State of Palestine | `PS` | [`ps/`](ps/) |
| Cook Islands | `CK` | [`ck/`](ck/) |
| Niue | `NU` | [`nu/`](nu/) |
| Faroe Islands | `FO` | [`fo/`](fo/) |
| Guernsey | `GG` | [`gg/`](gg/) |
| Isle of Man | `IM` | [`im/`](im/) |
| Jersey | `JE` | [`je/`](je/) |

### Places with their own data protection law (owner's rule, 2026-12-19)

**Rule (roadmap #1091):** a place that is not a UN member state gets a country anchor when it has its own data
protection law in force and that law can be read at an official source. The anchor uses the place's ISO 3166-1
alpha-2 code, records what the sources say and takes no position on its status. Bodies such as APEC and the Global
CBPR Forum may name it differently ("Chinese Taipei"); those names are kept as alternative names.

Taiwan was the first: its Ministry of Justice publishes the Personal Data Protection Act in English. **Hong Kong**
(Personal Data (Privacy) Ordinance, Cap. 486) and **Macao** (Law 8/2005) meet the rule on paper but are not anchored
yet: on 2026-12-19 Hong Kong's e-Legislation site was script-built and Macao's official gazette did not answer, so
neither law could be read (candidate C17).

| Place | Code | Folder |
|---|---|---|
| Taiwan | `TW` | [`tw/`](tw/) |

### Which states count as European

There is no single authoritative list, so the Atlas states its rule instead
of implying one. A state gets an anchor if it satisfies **any** of:

1. **EU membership** — every member state.
2. **EFTA or EEA membership** — [[IS]], [[LI]], [[NO]], [[CH]].
3. **Council of Europe membership** — every member state, plus [[RU]],
   whose membership was terminated in 2022.
4. **A live EU accession relationship** — the candidate countries and
   [[XK]] as a potential candidate.

Plus [[BY]] and [[VA]], which are European states satisfying none of the
four: Belarus has never been a Council of Europe member, and the Holy See is
an observer rather than a member.

The rule is a **union, not a geography**. It admits [[AM]], [[AZ]], [[GE]]
and [[TR]], which the UN M49 geoscheme places in Western Asia, on their
Council of Europe membership. Each of those four entities says so on its own
page rather than leaving the reader to wonder. Drawing a tighter line was
possible; drawing it silently was not.

### Two codes are not ISO codes

[[XK]] is the first exception to `metadata/ontology.md` §3.1's rule that a
national scope segment is the ISO 3166-1 alpha-2 code. Kosovo has no ISO
code; `XK` is a user-assigned code used operationally by the European
Commission, the IMF and the World Bank. §3.1 now names the exception rather
than being quietly broken by it.

[[XS]], the Sahrawi Arab Democratic Republic, is the second (owner decision of 2026-12-03): a
Member State of the African Union with no ISO or UN M49 code, given the user-assigned code `XS`
by the Atlas itself so that its AU membership can be recorded. Neither anchor takes a position on
recognition.

Adding a new country means creating its sub-folder with an anchor entity and
an index — the ontology requires no other change (README
§"Geographic scope").

## What adding countries has shown

The country-neutral design has been tested against states with very different
constitutional shapes (unitary, federal, devolved, and a non-EU state), and
adding them has not required a change to the schema, ontology, taxonomy,
relationship types, folder structure or any validation rule. Two points are
worth keeping:

- **Sub-national scope.** The `level` vocabulary includes `subnational` (part
  of one country's territory) and `local`, so regions, Länder and similar units
  can be represented. `metadata/ontology.md` defines how each is used.
  `level: regional` still means *supra-national* (it is what [[EU]] carries).
  Where a sub-national programme has not yet been modelled, it is listed in
  `discovery/unresolved.md` rather than invented.
- **Non-EU states.** The United Kingdom is not an EU member state, so no EU
  instrument carries `applies-in` to it and its entities have `region: null`.
  It reaches the European layer through `derived-from` (assimilated law) and
  `implements-requirement-from` (transposition made while still a member
  state). A `country` field is not an edge, so a country anchor with no EU
  instrument pointing at it is connected through its own anchor edges.

No sub-national term was invented for any single country, because doing so for
one country is exactly the country-specific change the model exists to
prevent. See `discovery/unresolved.md` for what is still open, and
`validation/germany-second-country-report.md` for the second-country test.
