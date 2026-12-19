# Ontology

This document defines the entity model of the Data Initiatives Atlas: what
kinds of things the Atlas records, how each kind is identified, and where it
lives in the repository. It is the authoritative reference for Batch 0 and
every batch after it. If a later batch needs a concept this document does not
cover, extend this document first, then use the new concept.

The ontology is deliberately **country-neutral**: nothing here is defined in
terms of Dutch government structures. The Netherlands is the first dataset
loaded into a model designed to hold any country.

---

## 1. Entity types

Every entity in the Atlas has exactly one `type`, drawn from this controlled
vocabulary:

| Type | Meaning | Example |
|---|---|---|
| `initiative` | A named effort, project or programme-like activity that does not fit a more specific type below | `NL-COMMON-GROUND` |
| `organisation` | A body: ministry, agency, standards body, research institute, international organisation | `NL-FORUM-STANDAARDISATIE` |
| `country` | A national geographic/jurisdictional anchor node | `NL` |
| `region` | A regional geographic/jurisdictional anchor node (e.g. the EU) | `EU` |
| `policy` | A non-binding policy position or plan adopted by an organisation | |
| `soft-law` | A non-binding instrument adopted by an international or supranational body in a formal act: a recommendation, resolution, declaration, compact or set of principles. Not legislation, so it is filed under `soft-law/` | `UN-AI-ETHICS-RECOMMENDATION` |
| `act` | Primary legislation: a statute with the rank of law, whether passed by a parliament (including a regional parliament's decree or ordinance) or issued by a government under a constitutional power to make law-rank acts (decree-law). Includes bills and draft acts, with `status: proposed`/`planned` | `NL-WDO` |
| `regulation` | A binding EU regulation (directly applicable), or a national text that is itself a regulation carried over from one (the UK GDPR) | `EU-DATA-ACT` |
| `directive` | An EU directive (requires national transposition) | `EU-OPEN-DATA-DIRECTIVE` |
| `decision` | A binding decision of an EU or EEA body addressed to specific recipients: Commission adequacy decisions, EEA Joint Committee Decisions | `EU-CH-ADEQUACY` |
| `subordinate-legislation` | National legislation made under the authority of an act and ranking below it: statutory instruments, ministerial orders, executive decrees | `IE-PSI-REGULATIONS-2021` |
| `agreement` | A binding agreement between states, or between the governments of one federation: an international treaty, convention or protocol, or a Bund-Länder Verwaltungsvereinbarung | `UN-AARHUS` |
| `strategy` | A published strategic plan | `NL-IBDS` |
| `standard` | A technical or semantic standard | `EU-DCAT-AP` |
| `framework` | An architecture or governance framework that organises standards/policies | `NL-NORA` |
| `programme` | A funded, time-bound programme that delivers initiatives | |
| `data-space` | A federated data-sharing ecosystem for a sector | `EU-HEALTH-DATA-SPACE` |
| `platform` | A concrete technical platform or system | |
| `technology` | A named technology, protocol or technical building block referenced by other entities | |
| `domain` | A subject-matter domain used to classify other entities (Mobility, Health, ...) | `DOMAIN-MOBILITY` |
| `publication` | An independently significant document (report, study) that is not itself an initiative | |

The six legislation types (`act`, `regulation`, `directive`, `decision`,
`subordinate-legislation`, `agreement`) are all filed under `legislation/`
(see §3). They are kept as separate `type` values because they differ in
legal force and in how they relate to other instruments, and folding them
into a single `legislation` type would lose that. Use `country` + `region`
on the entity, and `implements` / `implements-requirement-from`
relationships (§ relationship-types.md), to express the EU → national
transposition chain — never a new `type` per country.

**How to choose among them.** Ask what kind of instrument it is, not how
important it is.

- An EU regulation or directive is `regulation` or `directive`; an EU or EEA
  body's decision to specific recipients is `decision`.
- An instrument between governments is an `agreement`.
- A national instrument made under the authority of a statute, such as a
  ministerial order or statutory instrument, is `subordinate-legislation`.
- Everything else national is an `act`. This includes Belgium's regional
  decrees and ordinances (adopted by regional parliaments), French
  *ordonnances* that Parliament has ratified, and the Spanish *Real
  Decreto-ley* and Portuguese *Decreto-Lei* (decree-laws with the rank of
  law).
- A bill or draft is typed as the instrument it would become, with
  `status: proposed` or `planned`; there is no `bill` type.

"Secondary legislation" in EU usage covers regulations, directives and
decisions; `subordinate-legislation` is named differently on purpose and
means only the national, ranks-below-a-statute sense.

**Rank within a type.** The type says what kind of instrument it is; an
optional `rank` field says where it sits in its legal order (§1.2), which is
how an organic law is told from an ordinary one. A code versus a single
statute (Italy's CAD) is a difference of form and is still not distinguished
(`discovery/unresolved.md` item #11).

**Soft law.** `soft-law` holds non-binding instruments of international or
supranational bodies (see its definition above). It is a separate type with
its own folder, not part of `legislation/`, because it is not legislation and
the `legislation` statistic should not count it. The test is whether the
instrument was adopted by a body in a formal act yet creates no obligation:
five entities qualify today ([[UN-AI-ETHICS-RECOMMENDATION]],
[[UN-2030-AGENDA]], [[UN-GDC]], [[UN-FPOS]] and [[EU-EIF]], a Commission
Communication). A national government's own
non-binding plan stays a `policy` or `strategy`, and a measurement
framework such as [[UN-SDG-INDICATORS]] stays a `framework`.

**Reference: the EU hierarchy of legal acts.** When a new instrument is hard
to classify, use the EU's own hierarchy as the model, and map it onto the
types like this:

| EU tier | Instruments | Atlas type |
|---|---|---|
| Primary law | The Treaties (TEU, TFEU), the Charter of Fundamental Rights, international agreements the EU concludes | `agreement` |
| Secondary law, binding | Regulation, directive, decision (TFEU Art. 288) | `regulation`, `directive`, `decision` |
| Secondary law, non-binding | Recommendations and opinions (TFEU Art. 288), and Commission communications and guidelines | `soft-law` |
| Tertiary law | Delegated and implementing acts adopted under a basic act | the form they take: `regulation`, `directive` or `decision` (for example [[EU-HVD-REGULATION]], an implementing regulation) |

National law has its own ladder, which the types only partly follow:
constitution, then organic law, then ordinary law and decree-law, then
regulations below a statute. `act` covers the middle rungs together and
`subordinate-legislation` the bottom one; the `rank` field (§1.2) records the
rung.

### 1.1 Organisation role (optional)

`type: organisation` is deliberately a big tent — a ministry, an executive
statistics office, a standards-mirror committee and a consultative council
all carry the same `type`. That conflated bodies whose function is to
*deliberate, select or coordinate* with bodies that *execute, publish or
operate*: e.g. [[FR-CNIS]] and [[BE-IIS]] each select a country's SDG
indicator set but publish neither the indicators nor anything else
themselves, and [[NL-NEC]] mirrors CENELEC/IEC standardisation rather than
running infrastructure — structurally different from an executive body like
[[BE-STATBEL]], though both are `type: organisation`.

Rather than splitting these into a new `type` (which would force a hard
line across what is really a spectrum, and relitigate every existing
`organisation` entity), an optional `organisation_role` field is available
on `type: organisation` entities only:

| Value | Meaning |
|---|---|
| `executive` | Runs, publishes or operates something directly |
| `consultative` | Deliberates, selects or advises without itself publishing/operating the result |
| `regulatory` | Sets or enforces binding rules for others |
| `standards-body` | Develops, mirrors or maintains technical/semantic standards |
| `advisory` | Provides non-binding expert input, distinct from `consultative` in that it does not select/decide anything |

The field is optional and additive — omitting it says nothing about an
entity's role, and existing `organisation` entities are not touched
retroactively. `validate_frontmatter.py` rejects it on any other `type` and
rejects any value outside this table. Decided 2026-09-26, closing the
ontology discussion opened by [[FR-CNIS]]/[[BE-IIS]]/[[NL-NEC]] (chose the
"non-breaking field on the existing type" option over a new `type` or
prose-only convention).

---


### 1.2 Legal rank (optional)

The legislation types say what kind of instrument something is. They do not
say how it ranks against other instruments in its own legal order, and that
rank can decide whether a provision binds at all: Title X of [[ES-LOPDGDD]]
binds only because it is an organic law, and an ordinary law such as
[[ES-LEY-37-2007]] cannot amend it. An optional `rank` field records this.

| Value | Meaning | EU analogue |
|---|---|---|
| `constitutional` | A constitution, or a law with constitutional force. No entity uses it yet | The Treaties and the Charter (primary law) |
| `organic` | A statute of higher rank than an ordinary one, usually passed or amended by a qualified majority and reserved for named subject matter (Spain's *Ley Orgánica*) | None |
| `ordinary` | An ordinary statute, including a decree-law that has the rank of law | A legislative act adopted under the ordinary legislative procedure |
| `delegated` | An instrument made under the authority of a statute and ranking below it | Delegated and implementing acts (TFEU Arts 290 and 291) |

Which types may carry which values is fixed in `metadata/schema.json`
(`rank_by_type`) and enforced by `validate_frontmatter.py`: an `act` may be
`constitutional`, `organic` or `ordinary`; `subordinate-legislation` is always
`delegated`; `regulation`, `directive` and `decision` may be `ordinary` or
`delegated`. No other type may carry a rank, and the field is rejected on
them.

Rules for using it:

- **Unset means not assessed.** It does not mean `ordinary`. Set a rank only
  when the entity's own file shows it, such as a title that says *Ley
  Orgánica* or *Orden*, or an instrument that calls itself an implementing
  regulation. Not every legal system has an organic rank, so leaving a
  statute unset is correct unless someone has checked.
- **Rank is not the same as type.** A Belgian "loi organique" is a body's
  founding statute (*organieke wet*), not a rank, and does not make an entity
  `organic`.
- **Rank is not bindingness.** A non-binding instrument is `soft-law`, which
  has no rank. A treaty is an `agreement`, whose place in a state's hierarchy
  differs by state, so it has no rank either.

- **A bill has no rank.** A `proposed` or `planned` instrument is left unset
  until it is enacted; validation rejects a rank on one.
- **Read the rank against the country.** `metadata/rank-basis.md` records, per
  country, which ranks the legal system has and how an instrument of the
  higher rank is recognised. Add a row there before setting a rank for a new
  country.

Added 2026-10-02, closing the organic-versus-ordinary half of
`discovery/unresolved.md` item #11. The national acts of every country in the
Atlas were then backfilled (115 `ordinary`, 2 `organic`), and the EU
instruments from their Official Journal records (30 `ordinary`, 3
`delegated`, with the implementing regulation set earlier). Proposals, the
EEA Joint Committee Decisions and the UK GDPR stay unset (see
`metadata/rank-basis.md`).

## 2. Identifiers

### 2.1 Format

```
<SCOPE>-<SLUG>
```

- `SCOPE` is one of:
  - `UN` — United Nations and UN-system bodies/initiatives
  - `EU` — European Union
  - `<ISO2>` — a national scope, using the ISO 3166-1 alpha-2 code (`NL`, `DE`, `BE`, ...).
    **One exception:** `XK` for Kosovo, which has no ISO 3166-1 code. `XK` is a
    *user-assigned* code — the range ISO reserves for this case — and is what the
    European Commission, the IMF and the World Bank use operationally. The
    exception is named here rather than left as an undocumented break in the rule;
    creating the entity records what the sources describe and takes no position on
    recognition. See `countries/README.md`.
    **A second exception (owner decision of 2026-12-03, roadmap #539):** `XS` for the
    Sahrawi Arab Democratic Republic, a Member State of the African Union with no ISO 3166-1
    or UN M49 code. `XS` is also from ISO's user-assigned range; unlike `XK` it is the Atlas's
    own choice and no standards body uses it for this entity. ISO's `EH` (the territory of
    Western Sahara) is a different thing and is not used for it. The anchor exists to record the
    AU membership and takes no position on recognition or on the territory's status.
    **Places outside the UN with their own data protection law (owner decision of 2026-12-19, roadmap #1091):**
    such a place gets an anchor when its law is in force and readable at an official source, under its ISO
    3166-1 alpha-2 code (`TW` for Taiwan, the first). The rule and the places it admits are in
    `countries/README.md`; each anchor takes no position on status.
  - `INTL` — international/global entities that are not UN-system (e.g. ISO, W3C, IETF, OECD)
  - `DOMAIN` — subject-matter domain entities (`metadata/taxonomy.md` §1),
    which are cross-cutting classification nodes rather than entities
    belonging to any one geography
- `SLUG` is an uppercase, hyphen-separated short form of the entity's name,
  stable once assigned.

Examples: `NL-IBDS`, `NL-FORUM-STANDAARDISATIE`, `EU-DATA-ACT`,
`UN-DATA-STRATEGY`, `INTL-ISO`.

The three geographic anchor entities are the exception: their `id` is just
the scope itself — `NL`, `EU`, `UN` — since they *are* the scope, not
something scoped within it.

### 2.2 Rules

1. **IDs are permanent.** Never reuse an ID, even after an entity is archived
   or superseded. A superseded entity keeps its ID and gets `status:
   superseded` plus a `successor` field pointing at the new entity's ID.
2. **One ID, one file.** No entity may be represented by more than one file.
3. **Country-neutral entities are never re-scoped per country.** `EU-DATA-ACT`
   is one entity. Do not create `NL-EU-DATA-ACT`. Applicability to a country
   is a relationship (`applies-in`), not a new entity (README §16, and see
   §5 below for the one legitimate exception: genuine national
   implementation legislation).
4. IDs are case-insensitive for comparison but written in upper case in
   frontmatter and prose. The filename is the lower-case form.

### 2.3 Filenames

A file's name is always `<id-lowercased>.md`, e.g. `id: NL-IBDS` →
`initiatives/nl-ibds.md`. This makes the mapping between a wikilink
`[[NL-IBDS]]` and its file mechanical, and lets `validation/validate_ids.py`
detect drift between an `id` field and its filename.

---

## 3. Directory structure and placement rule

```
data-initiatives-atlas/
├── initiatives/
├── legislation/        # act, regulation, directive, decision, subordinate-legislation, agreement
├── policies/
├── strategies/
├── standards/
├── frameworks/
├── programmes/
├── organisations/
├── data-spaces/
├── platforms/
├── publications/
├── domains/
├── countries/
│   └── nl/              # one sub-folder per participating country
├── regions/
│   └── eu/               # one sub-folder per participating region
├── international/
│   └── un/               # one sub-folder per international system/body treated as an anchor
├── metadata/
├── templates/
├── discovery/
├── validation/
└── progress/
```

**Placement is by `type`, not by geography.** An entity's home folder is
determined solely by its `type`, using this fixed map (also encoded
machine-readably in `metadata/schema.json` as `type_folder_map`):

| `type` | Folder |
|---|---|
| `initiative` | `initiatives/` |
| `act`, `regulation`, `directive`, `decision`, `subordinate-legislation`, `agreement` | `legislation/` |
| `soft-law` | `soft-law/` |
| `policy` | `policies/` |
| `strategy` | `strategies/` |
| `standard` | `standards/` |
| `framework` | `frameworks/` |
| `programme` | `programmes/` |
| `organisation` | `organisations/` |
| `data-space` | `data-spaces/` |
| `platform` | `platforms/` |
| `technology` | `platforms/` (technologies are filed alongside platforms; split out a `technology/` folder only if volume later justifies it) |
| `publication` | `publications/` |
| `domain` | `domains/` |
| `country` | `countries/<iso2>/` |
| `region` | `regions/<code>/` |

A Dutch initiative and a UN initiative both live in `initiatives/`, side by
side, distinguished by their `level`, `country` and `region` metadata — never
by a parallel folder tree. This is what keeps the ontology country-neutral
and lets a new country be added without restructuring anything (README
§"Country-Neutral Architecture").

### 3.1 What `countries/`, `regions/` and `international/` are for

These folders are **not** a second copy of the entity tree. They hold two
things only, per participating geography:

1. **The anchor entity itself** — the `country` or `region` node, e.g.
   `countries/nl/nl.md` (`id: NL`, `type: country`), `regions/eu/eu.md`
   (`id: EU`, `type: region`). `international/un/un.md` holds the UN as an
   `organisation` at `level: international`, anchoring the international
   layer the same way.
2. **A curated `index.md`** per geography — a human-maintained hub page of
   wikilinks into the flat type folders, e.g. `countries/nl/index.md` lists
   the key NL-scoped initiatives, legislation, organisations, etc. This
   exists because the canonical store is plain Markdown/YAML with no live
   query engine (README §"Source of Truth"), so a geography's "table of
   contents" has to be maintained as a real page to stay navigable in
   Obsidian and on GitHub.

Do not put entity files themselves inside `countries/nl/`,
`regions/eu/` or `international/un/` beyond the anchor + index described
above.

### 3.2 Domains

`domains/` holds `domain` entities (Mobility, Health, Government, ...) used
to classify other entities via the `domains:` frontmatter field. Only create
a domain when it is actually used to connect two or more other entities
(README Batch 5: "Only create domains where they provide useful graph
relationships").

---

## 4. Geographic model

`level` (controlled vocabulary): `international`, `regional`, `national`, `subnational`,
`local`.

- `international`: scope spans multiple countries by treaty, convention or
  membership, without being a single regional bloc's own instrument (UN
  bodies, ISO/IEC, other worldwide organisations).
- `regional`: scope is a supra-national regional bloc — used for both EU
  institutions and EU legislation directly applicable across member states.
- `national`: scope is one country as a whole. The default level for a
  country's own government bodies, legislation and platforms.
- `subnational`: scope is bounded to part of one country's territory — a
  German Land, a Spanish Comunidad Autónoma or province, a Belgian Region
  or Community — rather than the whole country. Added 2026-08-21 for
  Belgium's regional digital agencies; see `discovery/unresolved.md` item
  #5 for the cross-country modelling history.
- **`sectoral` (retired 2026-10-03).** Until then `level` had a `sectoral`
  value for entities "bounded to one industry or policy sector rather than by
  geography". It was documented on 2026-09-20 (item #10), but only 13
  entities ever used it, and none added afterwards did. It put a second axis
  (sector) into a field that is otherwise geographic, `domains` already
  carries sector, and the rule fitted 70 other entities that did not use it.
  It also took the 13 out of their country's band in the Global Atlas. All 13
  had a single `country` and became `national`: [[BE-KSZ]], [[NL-NICTIZ]],
  [[NL-ROSA]], [[NL-WILMA]], [[NL-DIGIGO]], [[NL-EDUSTANDAARD]], [[NL-DSGO]]
  and the six German data spaces ([[DE-CATENA-X]], [[DE-AEROSPACE-X]],
  [[DE-CONSTRUCT-X]], [[DE-FACTORY-X]], [[DE-HEALTHTRACK-X]], [[DE-MDS]]). Sector
  is expressed with `domains`. Three sectors had no domain to carry them, and
  two were created the same day: [[DOMAIN-SOCIAL-SECURITY]] ([[BE-KSZ]],
  [[BE-KSZ-WET]]) and [[DOMAIN-BUILT-ENVIRONMENT]] ([[NL-DIGIGO]],
  [[NL-DSGO]]). The third, [[NL-WILMA]]'s water authorities, is not covered by
  [[DOMAIN-WATER]] (drinking water and waste water only), so its sector still
  appears only in the entity's text. A `region: EU` tag on an entity does not
  change its level.
- `local`: scope is a municipality or other unit below `subnational`.

- `country`: ISO 3166-1 alpha-2 code, or `null` for EU/UN/international
  entities that are not scoped to one country. For an organisation, data space or framework it is the
  country whose law the **body that governs it is established under**, not where it operates (decided
  2026-10-13, roadmap #500, below).
- `region`: a region code such as `EU`, used to tag an entity's regional
  scope. Never used as a substitute for `country`.

## 5. National implementation entities

Per README §"Country-Neutral Architecture", a national implementation is its
own entity **only when a genuine national implementation act, decree or
programme exists** — not merely to mirror an EU entity. When it does exist,
it gets its own `<ISO2>-...` ID and is connected back with `implements` /
`implements-requirement-from` (target: the EU entity), never by embedding
the EU entity's slug into a national ID.

---

## 6. Design decisions recorded here (Batch 0)

- Added `platforms/` and `publications/` folders, not present in the
  original README diagram, to give the `platform`/`technology` and
  `publication` types (defined in README §"What is being mapped?") a home
  without overloading `domains/` or `data-spaces/`. README.md's structure
  diagram has been updated to match.
- The legislation types share the `legislation/` folder but remain distinct
  `type` values. Batch 0 had `law`, `regulation` and `directive`; `law` was
  split into `act`, `decision`, `subordinate-legislation` and `agreement` on
  2026-10-02 (§1).
- Relationship provenance is carried in a `relationships:` frontmatter list
  (see `metadata/relationship-types.md`), which adds an explicit `target`
  field to the block sketched in the brief — without a target, a relationship
  entry cannot be resolved to another entity.
- Country/region/UN anchor entities use their bare scope code as `id`
  (`NL`, `EU`, `UN`) rather than a `<SCOPE>-SLUG` form, since they are the
  scope.
- **Membership dates follow the Union's own list** (decided 2026-10-09, roadmap #533). An entity's
  date for when a country joined the EU is the date the Union's "EU countries" page gives: for
  Belgium, Germany, France, Italy, Luxembourg and the Netherlands that is 1 January 1958, the entry
  into force of the Treaty of Rome. The signature date (25 March 1957) is recorded in the entity's
  body where it matters. The same holds for later accessions: the date is the one the Union's list
  gives, not the signature or ratification date, and the evidence string cites that list.

### Records that fit two types (decided 2026-10-09, roadmap #499)

**Rule.** When a record fits two types, it is filed under the type its **own primary source** gives
it ("framework", "initiative", "programme", a register, an agency); if the source uses several
words, under the type of what it **does** (a system that runs is a `platform`, a body that decides
is an `organisation`, a set of agreements is a `framework`). The other fit is named in the entity's
prose, so a reader who searches by it is pointed to the record. A type is **not** changed for style,
and an existing record is retyped only when a filter or the folder gives a misleading answer. A new
type is added only under `metadata/relationship-types.md` §2.4's test (a clear semantic need, at
least one real example, a `schema_version` bump), never to settle one record.

| Record | Fits | Decision | Why |
|---|---|---|---|
| [[EU-SEMIC]], [[EU-DSSC]] | `organisation`, programme, "action" | stay `organisation` | the best available fit; the sources call SEMIC an action and give DSSC no clear legal form |
| [[UN-CES]] | `programme`, `organisation` | stays `programme` | convened by [[UN-UNECE]], the same reading as [[UN-GGIM]] |
| [[NL-HEALTH-RI]] | `data-space`, `organisation` | stays one `data-space` | the infrastructure has no name of its own, so a split would invent one |
| [[NL-NDW]] | `platform`, `organisation` | stays `platform` | typed by its primary function, though it is a partnership of 19 governments |
| [[NL-FDS]] | `framework`, `initiative`, `programme` | stays `framework` | its own sources call it an *afsprakenstelsel*, a system of agreements |
| [[NL-COMMON-GROUND]] | `initiative`, `framework`, `programme` | stays `initiative` | the sources use it as a vision first; the programme is a part of it |
| [[NL-GDI]] | `platform`, `framework` | stays `platform` | its own name is an infrastructure; the agreements inside it are described in prose |
| [[NL-BASISREGISTRATIES]] | `framework`, `platform` | stays `framework` | it is the *stelsel*, not a single register |
| the ten basisregistraties | `platform`, a missing `register` type | stay `platform` | no `register` or `dataset` type exists and one would touch ten files and the schema; decided in the section below (roadmap #458) |
| [[EU-EHDS]] | `data-space`, `regulation` | stays one `data-space` | Regulation (EU) 2025/327 and the space it establishes share one name and one identity in the sources, and it is the only common data space with its own regulation, so the instrument is the space's legal form; the entity's `alternative_names` and text name the regulation. **Split it** the first time an Atlas entity has to point at the regulation as an act: a national instrument that `implements-requirement-from` it, or an `amends` edge to the instruments it amends |
| [[NL-BIO]] | one entity or two | stays one with versions | BIO2 is a new version of a continuously named baseline, unlike Wob and Woo or Archiefwet 1995 and 2026, which are separate instruments with their own legal basis; split it if a re-verification contradicts this |
| ISO/IEC JTC 1 | an entity or none | not modelled | it sits between the two organisations and the standards; model it when a source ties a standard to it by name |

### The Dutch base registries (decided 2026-10-11, roadmap #458 and #536)

The Netherlands is the best-covered country and its register cluster is the pattern other countries'
registers will copy, so the four questions it raised are answered here.

1. **Authentic data (*authentiek gegeven*) is not a field.** The status (data that other bodies must
   use and may not re-determine) belongs to a register because a statute makes it a *basisregistratie*,
   and all ten registers carry a `part-of` edge to [[NL-BASISREGISTRATIES]], whose entity states
   the status and the definition from the AWR. A boolean field would be true for exactly those ten
   records and repeat the edge. **Revisit** when a second country's sources give its registers the same
   legal status as a category worth filtering (a lead to check, not a finding: Belgium's *authentieke
   bronnen*); then add an optional field under `metadata/metadata-schema.md` and a `schema_version` bump.
2. **Municipalities, provinces and water boards are not entities.** The sources name them only as a class
   (every municipality holds the BAG, determines WOZ values, is a BGT *bronhouder*), no source gives the
   class an actor of its own, and an entity per municipality is a different project. They are told in the
   text of the register, and [[NL-VNG]] is the link where a source ties them to it. `level: local` stays
   unused (`discovery/unresolved.md` row #231).
3. **Registers stay `platform`.** A `register` type would retype ten Dutch records and, to be consistent,
   those of other countries, for no question the site answers today. Revisit under
   `metadata/relationship-types.md` §2.4 if a filter needs registers apart from platforms.
4. **Subordinate instruments beneath a register statute (*Besluit*, *Regeling*) are not modelled by
   default.** The register's statute is the entity; the decree and the ministerial regulation beneath it
   are told in its prose. One is added when an Atlas edge needs it as a target or when it holds a fact the
   statute does not (the BRO's amendment that made the drinking-water companies source holders, Stb. 2025,
   35, is such a fact and sits in the [[NL-BRO]] text). No set is added in bulk.
5. **Ministries are modelled.** The note in [[NL-BGT]] that the Atlas does not model ministries in their
   own right described a convention that does not exist ([[NL-BZK]], [[NL-EZK]], [[NL-IENW]] are
   entities); the Ministry of Defence is now [[NL-DEFENSIE]].
6. **The statute behind each register exists.** [[NL-AWR]] was the last missing; it is recorded for its
   Hoofdstuk IVA, which is [[NL-BRI]]'s basis.


### The EU's Directorates-General and the adoption step (decided 2026-10-13, roadmap #509)

`discovery/unresolved.md` rows #15 and #16 asked whether the Atlas should show which part of the
Commission owns an instrument, and whether Parliament's and the Council's adoption of an instrument is an
edge. Both are answered; the rows are closed.

1. **A Directorate-General is an entity when an Atlas entity's own read source says the department
   develops, maintains or provides it, and the department's own page on commission.europa.eu has been
   read.** It is an `organisation` (`level: regional`, `region: EU`), `part-of` [[EU-COMMISSION]] and
   [[EU]], and the entity it runs points at it with `maintained-by` (or `owned-by` where a source says the
   department is accountable). [[EU-EUROSTAT]] was modelled this way before the question was asked. The
   ID is `EU-DG-<abbreviation>`. People (Directors-General, Commissioners) are not recorded.
2. **Today that is one department:** [[EU-DG-EMPL]], for [[EU-ESCO]] and [[EU-EUROPASS]], whose own pages
   say it develops, maintains or provides them. The pages of DG CNECT, DG DIGIT, DG MOVE and DG GROW were
   also read on 2026-10-13; they confirm the departments and what they do, but no Atlas entity has a read
   source that ties it to one of them. [[EU-DCAT-AP]]'s "joint initiative of DG CONNECT" is carried
   forward from an earlier description and was not re-confirmed, and [[EU-PUBLIC-ADMIN-DATA-SPACE]]'s own
   file records DG GROW's role as unestablished. A department with only an anchor edge would answer no
   question, so none is created for them. The next one is made when a source for an Atlas entity names it.
3. **The adoption step is not modelled.** Edges from Parliament and the Council to each regulation,
   directive and decision would be about 32 uniform edges for the ordinary legislative procedure, and the
   type does not imply them (the Commission adopts implementing and delegated acts alone; the Council
   adopts many decisions alone). The informative case is the exception, and it is told in the prose of the
   instrument. **Revisit** if a question the site should answer needs "which body adopted this"; then add
   one `adopted-by` type under `metadata/relationship-types.md` §2.4 and use it systematically, with a
   `schema_version` bump.

### `country` for an initiative that operates across borders (decided 2026-10-13, roadmap #500)

`discovery/unresolved.md` row #8 asked what `country` means when a data space starts in one country and
operates in several. The field had been used for three different things: where an initiative began, where
its governing body is established, and where it operates. [[NL-ISHARE]] had already been settled on the second
(2026-09-05), and [[DE-CATENA-X]] was the same case with a Shanghai hub.

1. **`country` is the country whose law the governing body is established under.** For iSHARE that is the
   Dutch foundation, domiciled in Rotterdam; for Catena-X it is the *Catena-X Automotive Network e.V.*, an
   *eingetragener Verein*, which is a German legal form (the register entry was not read). Where the
   origin and the seat differ, the seat decides, and the text says so.
2. **Operation elsewhere is not a second `country`.** `region` carries the wider reach (`EU` for both), and an
   `applies-in` edge to another country's anchor records operation there once a source states it and the anchor
   exists. Catena-X's Shanghai hub and its agreement with the China Association of Automobile Manufacturers
   are told in its text; the edge to China waited for the anchor and was added on 2026-12-04 from Catena-X's own release of 22 July 2026 (roadmap #500).
3. **A body with no single seat has `country: null`** and the level it really has (`international` or
   `regional`), as the EU's and the UN's bodies do. Nothing in the Atlas needs that for an industry data
   space today.

### Multilateral development banks and the World Bank Group (decided 2026-11-01, roadmap #511; a default the owner can change)

`discovery/unresolved.md` row #168 left the World Bank out because its institutions are, formally, UN
specialised agencies, and the UN or not-UN call looked risky. The Atlas does not need to make it.

1. **In scope when a multilateral body runs a published data programme** (a data platform, a data policy, a
   report on data) that other Atlas entities already relate to, **or has a data-protection framework of its own**
   (widened by the owner on 2026-12-05, for the AIIB's Policy on Personal Data Privacy). Nothing is added for a
   bank's lending alone.
2. **Filed as `organisation` at `level: international` with `country: null`**, under the prefix `INTL-` unless
   the body is a UN-system body proper (`UN-`: UNESCO, ITU, UNCTAD). The Atlas **does not assert** whether the
   World Bank Group is a UN specialised agency; it records what the body's own pages say about itself.
3. **UN DESA stays declined** (row #229); the World Bank Group is the first addition under this rule
   ([[INTL-WBG]], its two data platforms and its World Development Report on data). The regional development
   banks (ADB, AIIB, EBRD, EIB; AfDB, IDB and the IMF refuse the agent) are candidates, one at a time, when
   a data programme of theirs is read. The first was the Asian Development Bank ([[INTL-ADB]], 2026-12-04), for its
   Key Indicators for Asia and the Pacific ([[INTL-ADB-KEY-INDICATORS]]); then the European Investment Bank ([[EU-EIB]], an EU body, so `EU-` and `part-of` [[EU]]), for EIB open data ([[EU-EIB-OPEN-DATA]]); then the EBRD ([[INTL-EBRD]], 2026-12-05), for its surveys, which it commits to making public, starting with the Life in Transition Survey ([[INTL-EBRD-LITS]]). The AIIB ([[INTL-AIIB]], 2026-12-05) came in under the widened rule, for its Policy on Personal Data Privacy ([[INTL-AIIB-PPDP]]).
4. **Revisit** if the owner wants the UN family drawn as a boundary on the site: then add a `un_system` flag
   (a schema change, with a `schema_version` bump) instead of overloading the ID prefix.

5. **The UN's five regional commissions** (ECA, ECE, ECLAC, ESCAP, ESCWA) belong here, not with the regional
   blocs (decided by the owner 2026-12-03, roadmap #539 and #511). Each is a UN-system body proper (`UN-`
   prefix, `level: international`), added one at a time when its statistics or data guidance is read from its
   own site.

### The regional layer is blocs only (decided by the owner 2026-12-03, roadmap #539)

`level: regional` entities are regional blocs and the bodies and instruments they adopt (the EU, ECOWAS, SADC,
IGAD, BIMSTEC and the like): organisations with treaties, model laws or strategies of their own. The UN M49
regions and sub-regions are **not** entities. They group countries on the site only, from the generated
`metadata/m49-regions.json` (decision 2 of #539, built in #957). A bloc instrument is linked to the
countries it binds through `applies-in`, never through an M49 area.
