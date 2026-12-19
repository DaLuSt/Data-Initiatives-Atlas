# Relationship Model

Relationships are first-class information in the Atlas (README §13). This
document defines the controlled relationship vocabulary, how relationships
are recorded with provenance, and how facts are kept separate from Atlas
interpretation.

---

## 1. Two ways to record a connection

### 1.1 `related_entities:` / `organisations:` — lightweight references

Plain frontmatter lists of entity IDs:

```yaml
organisations:
  - NL-FORUM-STANDAARDISATIE
related_entities:
  - NL-NORA
```

Use these for straightforward, low-stakes associations where provenance
doesn't need to be argued — e.g. "this standard is maintained by this
organisation" when that fact is stated on the entity's own page with a
source. They imply an unqualified `related-to`-strength connection in the
direction of the list owner.

### 1.2 `relationships:` — provenanced relationships

Use this whenever the *type* of connection matters (implements, supersedes,
governed-by, ...) or the relationship itself needs to be traceable to
evidence:

```yaml
relationships:
  - type: implements-requirement-from
    target: EU-DATA-ACT
    source: fact                # "fact" | "interpretation"
    evidence: "Explanatory memorandum, Kamerstuk XX-XX, section 2"
    confidence: high
    valid_from: 2024-09-24
    valid_until: null
  - type: related-to
    target: NL-FEDERATIEF-DATASTELSEL
    source: interpretation
    evidence: "Both concern federated public-sector data exchange; no single authoritative source states this link directly"
    confidence: medium
    valid_from: null
    valid_until: null
```

Field reference:

| Field | Required | Meaning |
|---|---|---|
| `type` | yes | One value from §2 below |
| `target` | yes | The `id` of the other entity |
| `source` | yes | `fact` if directly stated by an authoritative source, `interpretation` if derived by the Atlas (§3) |
| `evidence` | yes if `source: fact` | Citation (section, page, or matching entry in that entity's `sources:` list) or, for interpretation, a one-line rationale |
| `confidence` | yes | `high`, `medium`, `low` — confidence in the relationship itself, independent of the entity's own `confidence` field |
| `valid_from` / `valid_until` | no | ISO date, when the relationship is time-bounded (e.g. an `applies-in` relationship that ends when a regulation is repealed for that country) |

Relationships are recorded on the entity where they are most naturally
authored (usually the "downstream" entity, e.g. the national law records
`implements-requirement-from` pointing at the EU regulation) and should not
be duplicated in reverse on the target unless the reverse direction is
independently useful for navigation — in that case use the paired inverse
type from §2.2.

---

## 2. Controlled relationship types

### 2.1 Vocabulary

| Type | Meaning |
|---|---|
| `related-to` | General association, no stronger semantics apply |
| `influences` | One entity shapes another without a formal dependency |
| `implements` | One entity carries out or operationalises another (e.g. a programme implements a strategy) |
| `implemented-by` | Inverse of `implements` |
| `depends-on` | One entity requires another to function or be meaningful |
| `derived-from` | One entity was produced by adapting another |
| `based-on` | One entity's design follows another's, more loosely than `derived-from` |
| `references` | One entity cites another without a structural dependency |
| `supersedes` | This entity has formally replaced another (see also `status: superseded` + `successor` on the old entity). **Ontology decision, 2026-09-20** (closing `discovery/unresolved.md` item #34): does a Bund-Länder-style institutional transformation need a second type distinguishing "succession" (legal continuity, a `następca prawny`/legal-successor relationship) from "abolition-and-replacement" (the old body dissolved, a fresh one created, functions redistributed with no continuing legal personality)? No — every case examined so far ([[ES-AEAD]]'s own file, modelled `supersedes` [[ES-SGAD]]; [[PL-UODO]]'s own 2018 annual report describing itself as GIODO's `następca prawny`; Poland's proposed COI→Agencja Informatyzacji transformation) is, on its own source's language, a case of continuity, not abolition-with-no-continuity — so no modelled or candidate case actually needs the distinction to be a first-class graph edge rather than a fact narrated in the entity's own evidence prose, exactly as [[ES-AEAD]] already does. Revisit only if a genuine abolition-and-replacement case is found — one whose own source explicitly denies legal continuity to the successor, not merely one this Atlas hasn't yet modelled as an entity (GIODO and Agencja Informatyzacji remain unmodelled for want of a two-sided source, an unrelated verification gap, not a vocabulary one) |
| `replaces` | Synonym of `supersedes`, used when "replace" is the natural English for the domain (e.g. a platform replacing another) |
| `proposes-to-supersede` | A **pending** instrument (typically `status: proposed`) that would supersede or repeal the target *if adopted*. Distinct from `supersedes`, which asserts that supersession has actually happened. Use this so that proposals are visible in the graph without falsely retiring the instruments they target — the target keeps `status: active` until adoption is sourced. Added in Batch 8 for the EU Digital Omnibus proposal, which would repeal the Data Governance Act and the Open Data Directive |
| `amends` | This instrument modifies the text of another instrument, which continues to exist under its own name and date. Distinct from `supersedes`, which retires the target, and from `implements-requirement-from`, which records the EU obligation being discharged. An amending act typically carries both: `amends` the domestic act it edits, `implements-requirement-from` the directive it transposes. Added in the third research-queue batch, where three of the five Open Data Directive transpositions turned out to be amendments to pre-existing national re-use acts rather than standalone instruments. **Applies regardless of how extensive the revision is** — [[DE-NIS2UMSUCG]]'s edge to [[DE-BSIG]] was recorded `supersedes` at `confidence: low` in the German batch (2026-08-15) for want of a better type, because "comprehensively revised" felt too strong for `amends`' first examples; re-examined 2026-09-20 as an ontology decision closing `discovery/unresolved.md` items #7 and #68, `amends` fits without qualification — the type's own definition turns on whether the target *continues to exist under its own name*, not on how much of its text changed. A future amending act, however sweeping, should be checked against `amends` before a weaker or overstating type is used |
| `part-of` | Structural containment (a program is part of a strategy; a domain is part of a broader domain) |
| `governed-by` | This entity's operation is governed by the target (usually an organisation or framework) |
| `applies-to` | A rule, standard or framework applies to a class of entities |
| `applies-in` | A regulation, standard or initiative is applicable within a given country/region (the primary mechanism for country-neutral applicability, README §16) |
| `produces` | An organisation or programme produces the target (e.g. a standard) |
| `maintained-by` | The target organisation maintains this entity |
| `owned-by` | The target organisation owns/is accountable for this entity |
| `participates-in` | An organisation or country participates in a programme, data space or initiative |
| `aligned-with` | Two entities are deliberately kept consistent without one implementing the other |
| `implements-requirement-from` | A national legal instrument transposes/implements obligations from an EU (or other higher-level) legal instrument — the specific case of `implements` used for the EU→national legislative chain (README §"Cross-Border Relationships" and Batch 3) |
| `cooperates-with` | Two organisations have entered a formal cooperation arrangement — an agreement, a partnership, a memorandum — under which neither implements, governs, contains or is aligned with the other. Symmetric: assert it once, on whichever party the source is about, not twice. Added in the candidate-clearing batch of 2026-08-21 for the UNESCO–European Commission agreement on accelerating implementation of the Recommendation on the Ethics of Artificial Intelligence, where the Commission funds UNESCO to help *other* countries implement an instrument the Commission neither adopts nor is bound by |
| `measures` | This entity assesses, scores or indexes the target — a study, index or benchmark against a country or an organisation. Directional and asymmetric: the measuring entity carries the edge, and being measured implies nothing about the target. Distinct from `applies-to`, which would make a study into a rule, and from `references`, which would suggest citation rather than assessment. Added 2026-08-21 for [[EU-DESI]] and [[EU-EGOV-BENCHMARK]], the Atlas's first `type: publication` entities |
| `supplements` | A national instrument fills in optional/discretionary provisions (opening clauses, derogations) that a higher-level instrument leaves to national law, where that higher-level instrument is already directly applicable and not itself being transposed. Distinct from `implements-requirement-from`, which records a transposition obligation being discharged — a `supplements` target is already in force in the jurisdiction without the national instrument's help. Added 2026-08-21 for [[LI-DSG]], which exercises the GDPR's national opening clauses (employment data, journalistic expression, video surveillance, national identification numbers, criminal-conviction data) after the GDPR became directly applicable in Liechtenstein through the EEA Agreement — the prior text on that entity used `implements-requirement-from` as the closest available type while explicitly flagging that it overstated the relationship |
| `uses-data-from` | An organisation is an authorised consumer ("afnemer") of another entity's data for its own operational purpose, without holding, maintaining or governing that entity. Distinct from `depends-on`, which would overstate operational necessity, and from `applies-to`, which would invert the direction. Added 2026-09-20 for the Dutch stelsel van basisregistraties, whose own documentation describes "provider, holder and user" as three distinct roles an organisation can occupy toward the same register — the Atlas could record only the first two (via `maintained-by`) until this type existed. First examples: [[NL-BELASTINGDIENST]] (uses [[NL-WOZ]] property values for several national taxes) and [[NL-RDW]] (uses [[NL-BRP]] data, per the stelsel's own worked example of an organisation being provider, holder and user of the vehicle register at once) |
| `carries-identifier-of` | This entity's own records incorporate another entity's identifier as a shared key, coupling the two datasets without either governing, maintaining or depending operationally on the other. Distinct from `derived-from`, which would imply the whole record was produced by adapting the other, and from `references`, which suggests a document citation rather than a data-level key. Added 2026-09-20 for the Dutch stelsel van basisregistraties. First examples: [[NL-BRK]] (its own products increasingly carry the KvK number, [[NL-NHR]]'s identifier, for organisations) and [[NL-BRP]] (since January 2024, every current residential/postal address must carry a BAG identification code from [[NL-BAG]] and match its values exactly) |
| `referred-to-court-over` | A subject (typically a member state's national transposing instrument) was referred by an enforcement authority to a court, for failure to comply with or transpose the target instrument. Deliberately generic on **which** court: the specific court is named in `evidence` and cross-referenced via `related_entities`, the same way `governed-by`'s specific governing body or `maintained-by`'s specific maintainer is named in `target`/`evidence` rather than folded into the type — a type name should describe the kind of relationship, not the specific party on the other end of it. All current examples are Court of Justice of the EU referrals (TFEU Articles 258/260 infringement procedure) via [[EU-CJEU]], but the type is written to also cover, without renaming, a future case involving a different court (a constitutional court, the ECtHR). Distinct from `implements-requirement-from`, which records the transposition obligation itself, from `applies-in`, which records mere applicability, and from a plain `related-to`, which would lose the "this is specifically a judicial referral" content — one procedural stage short of a judgment. Recorded on the national instrument rather than on the court entity, matching the phrasing "referred to the Court over [instrument]" this gap was originally flagged under on [[EU-OPEN-DATA-DIRECTIVE]] and [[EU-CJEU]]'s own entities. Where no national transposing instrument exists as an Atlas entity (e.g. Bulgaria and Latvia's Open Data Directive referral), the fact is recorded in the directive's own prose instead — a scoping gap, not a vocabulary one. Added 2026-09-20 (originally as the CJEU-specific `referred-to-cjeu-over`, renamed the same day before any release for consistency with the rest of this vocabulary — see git history). First examples: [[IE-NCS-BILL]], [[ES-LCGC]], [[FR-NIS2-LOI]] and [[NL-CBW]] (all referred to [[EU-CJEU]] over [[EU-NIS2]] on 8 July 2026) and [[BE-HERGEBRUIK-WET-2023]] and [[NL-WHO]] (referred to [[EU-CJEU]] over [[EU-OPEN-DATA-DIRECTIVE]] on 15 February 2023). This does **not** close the separate, larger ontology gap of having no entity type for an individual infringement procedure (the stages before and after the referral, and any resulting judgment, remain unmodelled) |
| `member-of` | A country (or an organisation) is a Member State or member of the target organisation, by that organisation's own list of members. The member carries the edge; `valid_from` and `valid_until` hold the joining and leaving dates where the organisation's own pages give them. Not for associates, observers, parties to one treaty, or bodies a country only takes part in (`participates-in`). See §2.7 |
| `subject-to` | The source entity is bound by obligations in the target instrument, whether or not it meets them yet. Compliance, partial or not, is said in the evidence. Use it where the binding is the fact to record and `implements`, `implements-requirement-from` or `applies-in` would claim too much or point the wrong way (an app or a body under an EU regulation). See §2.8 |

### 2.2 Natural inverse pairs

`implements` / `implemented-by`, `supersedes` / (use `status: superseded` +
`successor` on the superseded entity rather than a separate inverse type),
`maintained-by` / `owned-by` are directional from the "subject" entity. Do
not invent ad hoc inverse types beyond what is listed here; if a batch finds
it genuinely needs one, add it to this table with a definition in the same
commit.

### 2.3 Every entity must reach its scope anchor

**Rule: every entity carries at least one provenanced relationship, in or
out.** An entity that connects to nothing is invisible in the graph, and the
Atlas exists to be a graph.

Where an entity has no substantive relationship yet — because its statutory
basis was not identified, its custodian was not named, or the obvious edge
rests on a page that was found but not read — it takes an **anchor edge** to
the scope it belongs to. Which type depends on what the entity is:

| Entity | Edge | Target |
|---|---|---|
| An instrument — `act`, `regulation`, `directive`, `decision`, `subordinate-legislation`, `agreement`, `policy`, `strategy`, `framework`, `standard`, `programme`, `data-space` | `applies-in` | its country |
| A body or platform **of the state** — `organisation`, `platform` | `part-of` | its country |
| A national body that is **not** part of the state (member-owned, a foundation, a private association) | `related-to` | its country |
| A country anchor that is a member of the EU or the UN | `member-of` | `EU`, `UN` (§2.7) |
| An EU-scoped entity | `part-of` | `EU` |
| A UN-scoped entity | `part-of` | `UN` |

These follow the two conventions the repository already had: country anchors
are reached by `applies-in`, and the [[EU]] and [[UN]] anchors by `part-of`.

Three things an anchor edge is **not**:

- **It is not a substitute for research.** It asserts scope and nothing more.
  The substantive edge is still missing, and belongs in
  `discovery/unresolved.md` until it is found.
- **It is not licence to blur a type.** `part-of` means structural
  containment. [[NL-SURF]] is a cooperative owned by its members and
  [[NL-NICTIZ]] is a foundation; neither is part of the Dutch state, so both
  take `related-to` instead. Getting this wrong would turn a filing
  convention into a false claim about ownership.
- **It is not exempt from provenance.** An anchor edge carries evidence like
  any other, and every one in this repository ends with a sentence naming
  itself as an anchor edge so it can be found and revisited.

**Domains are exempt.** `type: domain` entities are classification nodes:
they carry no factual claims, are exempt from the source requirement
(`validate_sources`), and are reached by **association** through every
entity's `domains:` list rather than by typed relationships. They are not
weakly connected — the three largest nodes in the Atlas's association layer
are `DOMAIN-GOVERNMENT` (degree 232), `DOMAIN-NATIONAL-SECURITY` (47) and
`DOMAIN-CYBERSECURITY` (35). Giving them typed edges would mean inventing a
hierarchy that does not exist.

`validate_relationships.py` enforces this rule and names the exemption.

### 2.4 Extending the vocabulary

New relationship types are added only when an existing type cannot express
the connection (README §15: "Add new relationship types only when there is
a clear semantic need"). Document the addition here, including at least one
real example, before using it in an entity file.

**Worked example — `cooperates-with`, and the two cases that were not two
cases.** `discovery/candidates.md` recorded two EU↔UN interactions the
vocabulary could not express and concluded that "two examples is the
threshold §2.3 sets for proposing a new type". Two things were wrong with
that, and both are worth recording because they are easy mistakes to repeat:

1. **The threshold is one, not two.** This section asks for "at least one
   real example". Nothing in §2.3 sets a threshold for new types at all —
   §2.3 is the anchor-edge rule.
2. **The two cases were not instances of the same missing type.** One was a
   cooperation agreement between two organisations. The other was a report
   submitted to a UN process — and that turned out not to need a
   relationship type at all, only the `publication` entity type the ontology
   had defined and nothing had used. It is now
   [[EU-VOLUNTARY-REVIEW-2023]].

So one genuine gap remained, and it is filled by `cooperates-with` on the
strength of the single well-sourced example the type was added for. A count
of unmodellable things is not the same as a count of instances of one
missing type.

### 2.5 Decisions of 2026-10-09 (roadmap #461)

Three questions the data kept raising, each decided by re-reading the data rather than the
backlog's count of it.

1. **The GDPR's supervisory authority.** The backlog said [[NL-AP]] was the only organisation
   with `implements-requirement-from` [[EU-GDPR]]. It is not the odd one out: of the 73 edges of
   this type, 52 go from an `act` or `subordinate-legislation`, and the rest from a platform (12),
   a standard (3), an organisation (3, among them [[NL-AP]]) and three other types (a directive,
   a technology and a programme). The type's meaning is "carries out
   an obligation from a higher instrument", whatever carries it out. **Rule:** a supervisory
   authority is recorded by `part-of` its country and `participates-in` [[EU-EDPB]] (the Board has
   one authority per member state, GDPR Article 68(3)). An `implements-requirement-from` edge to the
   GDPR is allowed where the authority's own source says its tasks derive from it, as for
   [[NL-AP]], but is not required of the others. No edge is changed.
2. **`applies-in` to one's own country.** These edges (72 of 471 `applies-in` edges at this date)
   are the anchor edge of §2.3 for an instrument, and §2.3 requires an anchor edge where no
   substantive one is yet known, so they cannot be removed. They are kept, and a reader should
   take them as "this instrument belongs to this country's legal order", not as a finding. The
   type keeps its wider meaning for an instrument that applies in a country other than its own.
3. **A domain with no entity.** An unknown domain ID on an entity already fails
   `validate_relationships.py` ("domains references unknown id"); a test now holds that, so the
   site's domain filter cannot show a row labelled with a bare ID.

4. **Anchor edges on the graph.** `build_graph.py` marks a relationship `anchor: true` when its type
   is `applies-in`, `part-of` or `related-to` and its target is a country or region anchor (including
   the EU and the UN). The count is `stats.scope_edges`; the site's "Connections shown" panel has a
   "Hide scope edges" box (off by default, so nothing disappears unasked), the edge detail panel shows a
   "Scope edge" chip, and the address carries `anchor=hide`. The relationship-type counts are not
   split: a type that is mostly scope (`applies-in`) still counts all its edges, and the box is what
   separates them. The mark is derived, never written in a file.

### 2.6 Decisions of 2026-10-11 (roadmap #535)

1. **A Land-hosted office inside a federal cooperation** ([[DE-KOSIT]], [[DE-FITKO]]; closes
   `discovery/unresolved.md` row #17). Neither `part-of` nor `cooperates-with` is asserted, because
   no source says the office is a unit of the cooperation (`part-of`) or that the two have an
   agreement between them (`cooperates-with`, §2.1). **Rule:** record the body that created and
   directs the office with `governed-by`; record the cooperation it works under with a plain
   `related-to`; tell the host Land in the entity text, because the Atlas has no sub-national
   level. No new type: §2.4 asks for a case the existing types cannot hold, and this one is held by
   two true statements. [[DE-KOSIT]] is the first case.
   **Revised 2026-11-29 (roadmap #535):** FITKO's own page on federal IT standards, read
   2026-11-22, names a framework agreement ("Rahmenvereinbarung") between FITKO and the KoSIT, so the
   condition for `cooperates-with` is met and, on the owner's decision, [[DE-KOSIT]]'s edge to
   [[DE-FITKO]] is `cooperates-with` instead of `related-to`. The rule stands for an office that works
   under a cooperation without a stated agreement: `governed-by` its creator, `related-to` the
   cooperation.
2. **A rename with no new thing** ([[DE-BUNDID]] to DeutschlandID; closes row #18). A new name for
   a service that has the same operator, legal basis and users is an `alternative_name`, not a
   `supersedes` edge. **Revisit** when a source gives the successor an operator, a legal basis or a
   cut-over date of its own.

---

### 2.7 `member-of` (decided by the owner 2026-12-03, roadmap #539)

Regional blocs and other membership organisations list their Member States. Until 2026-12-03
those memberships were recorded on the bloc's file as `related-to` the country, which the
graph could not tell apart from any other association and which the build marked as a scope
edge. The owner chose a dedicated type.

- **Direction and placement:** `country member-of organisation`, on the country's file
  (`countries/<cc>/<cc>.md`), as the UN membership edge already is. The evidence quotes the
  organisation's own list of members.
- **Dates:** `valid_from` is the joining date and `valid_until` the leaving date, only where
  the organisation's own pages give a full date. ECOWAS's three former members carry
  `valid_until: 2025-01-29` from the Commission's release of 30 January 2025. Where a page
  gives a joining date that is not membership of this body (the AU's page gives the date of
  joining the OAU, its predecessor), the date stays in the evidence.
- **Not membership:** associates and observers (the Global CBPR Forum's Associates), a
  state in accession (Bolivia in MERCOSUR), national parliaments in an inter-parliamentary
  assembly, the parties represented on a treaty's commission (USMCA's Free Trade Commission,
  the CEFTA Joint Committee), the countries an office sits in, and an organisation's
  subsidiary bodies (the Eurasian Economic Commission). Those stay `related-to` or
  `participates-in`.
- **EU and UN too** (owner decision, the same day): a country's EU membership, until then
  `part-of` [[EU]] (27 edges), and its UN membership, until then `participates-in` [[UN]]
  (25 edges, on the anchors created from 2026-11-29), are `member-of` as well, with the same
  evidence and dates. On a country anchor these remain its §2.3 anchor edge; `member-of` aimed
  at the [[EU]] region anchor is a scope edge for the site, like `part-of` was. Entities *scoped*
  to the EU or the UN (a body, an instrument) still reach them by `part-of`: they are part of
  the Union or the UN system, not members of it.

- **Council of Europe** (the same day): the 21 country edges `part-of` [[INTL-COE]] became
  `member-of` (Russia's keeps `valid_until`), and the other 26 member States on the Council's own
  46-member poster (February 2024) were added, so all 46 are linked. The Holy See stays
  `related-to` it as an observer.

Example: [[KE]] `member-of` [[INTL-AU]], [[INTL-COMESA]], [[INTL-IGAD]] and [[INTL-EAC]].
The conversion of 2026-12-03 moved 239 edges from 20 organisations to 136 countries.

### 2.8 Decisions of 2026-12-04 (owner, roadmap #457)

The vocabulary gaps listed in roadmap #457, decided one by one:

- **`subject-to` added** (schema 1.2.0). Example: [[PL-MOBYWATEL]] `subject-to` [[EU-EIDAS2]]. The app is bound by
  the regulation's wallet requirements and, per its sources, does not yet meet them; that stays in the evidence.
  Until now this was `related-to`.
- **Partial implementation: declined.** An instrument that implements only part of another ([[ES-LOPDGDD]] and the
  GDPR) keeps the ordinary edge, and the evidence names the articles or parts covered. One example does not
  justify a type (§2.4).
- **Infringement stages: declined.** `referred-to-court-over` records the referral; a letter of formal notice, a
  reasoned opinion or a judgment is told in the entity's text and the evidence, with its date.
- **Succession that fans out** and **statuses for uncommenced or expiring instruments**: rules in
  `metadata/metadata-schema.md` (`successor`, `status`), no new vocabulary.
- **What `country` means for a data space** was already settled in `metadata/ontology.md` (2026-10-13).


### 2.9 Matches to other vocabularies (2026-12-13, roadmap #1113)

The published vocabulary (`site/vocab/`, `tools/build_vocab.py`, #1109) records how some Atlas terms relate to
established vocabularies, so that tools built on them can read the Atlas. Each term below was checked in the
published ontology file on 2026-12-13: ELI (`http://data.europa.eu/eli/ontology`), the W3C Organization Ontology
(`https://www.w3.org/ns/org.ttl`) and DCMI Terms. They are **close** or **related** matches, never exact ones, so
`atlas.jsonld` keeps its own terms; an exact match would be a further decision.

| Atlas term | Match | Why not exact |
|---|---|---|
| `member-of` | close: `org:memberOf` | ORG's member is an agent; the Atlas's members are mostly countries |
| `part-of` | close: `dcterms:isPartOf` | the Atlas uses it for structure (a body within a ministry), DCMI for resources |
| `references` | close: `dcterms:references`; related: `eli:cites` | `eli:cites` is a citation in the text of legislation; Atlas `references` is wider |
| `replaces` | close: `dcterms:replaces` | |
| `supersedes` | close: `dcterms:replaces`; related: `eli:repeals` | supersession is not always a formal repeal |
| `amends` | close: `eli:amends` | ELI's sense ("introduces legal changes in another resource") is near, at the level of a legal work |
| `implements-requirement-from` | close: `eli:transposes` | ELI's sense is transposition of a directive; the Atlas also uses it for national laws that implement a regulation (the GDPR) |
| the six legislation types | subclass of `eli:LegalResource` | |
| `organisation` | subclass of `org:Organization` | |

**The domain list (2026-12-19).** The vocabulary publishes the domains as a SKOS concept scheme (`atlas:domains`),
whose concepts are the domain entities themselves, with EuroVoc matches. Each EuroVoc concept was looked up in the
Publications Office's SPARQL endpoint (EuroVoc thesaurus, scheme `http://eurovoc.europa.eu/100141`; none
deprecated). A **close** match means EuroVoc's English preferred or alternative label equals the domain's label;
a **related** match means only a policy or broader concept exists, or the label matches but the meaning does not.

| Domain | EuroVoc | Match |
|---|---|---|
| Chemicals | 2739 *chemical product* (alt. "chemicals") | close |
| Cybersecurity | c_04ae3ba8 *information security* (alt. "cybersecurity") | close |
| Education | 668 *education* | close |
| Health | 2479 *health policy* (alt. "health") | close |
| Research | 2914 *research* | close |
| Social Security | 4050 *social security* | close |
| Water | 597 *water* | close |
| Energy | 2498 *energy policy* | related |
| Food | 2735 *foodstuff* | related |
| Government | 1172 *government* | related: EuroVoc's concept is the executive; the Atlas domain is the public sector |
| Manufacturing | 1377 *processing industry* (alt. "manufacturing industry") | related |
| National security and intelligence | 4045 *public safety* (alt. "national security") | related |
| Postal and Courier Services | 4133 *postal service* | related |
| Space | 4185 *space policy* | related |

Built Environment, Digital Infrastructure, Environment, Finance, Geospatial and Mobility have no EuroVoc concept with
their label, so they carry no match.

**DCAT: no match for entity types (decided 2026-12-19).** The Atlas itself is described in DCAT-AP 3.0.1
(`site/dcat-ap.jsonld`, #1111). For the entity types, no DCAT class fits: `dcat:Catalog` is a curated collection of
metadata records and `dcat:DataService` an operation giving access to data, while an Atlas `platform` may be a portal,
a registry or an infrastructure and a `data-space` is a governance arrangement. A match would mislead a DCAT tool, so
none is recorded.

**PROV-O: not mapped (decided 2026-12-19).** The export carries provenance as `atlas:provenance` (fact or
interpretation), `atlas:evidence` and `citation` with `atlas:accessed`. PROV-O would need each source document and
each reading as its own entity and activity, which the Atlas does not model; mapping its terms onto literals would
claim more structure than there is. This stays open only if sources are ever modelled as entities.

## 3. Facts vs. Atlas interpretation

- **Fact**: a directly sourced statement — "the initiative is maintained by
  Organisation X" — with a citation in `evidence` pointing at an
  authoritative source.
- **Atlas interpretation**: a relationship or classification the Atlas
  derives by analysis and that is not directly stated anywhere — "these two
  initiatives are both about federated data governance." Mark these
  `source: interpretation` and give a one-line `evidence` rationale.

Never present an interpretation as a fact. When in doubt, use
`source: interpretation` and `confidence: low` or `medium`, and record the
uncertainty in `discovery/unresolved.md` if it needs a second look.

---

## 4. Obsidian navigability

Every relationship recorded in `relationships:`, `organisations:` or
`related_entities:` should also be reachable from the entity's prose body via
a `[[TARGET-ID]]` wikilink at least once, so the graph stays browsable
directly in Obsidian/GitHub without tooling. `validation/validate_links.py`
checks that wikilinks resolve to a real ID, but does not currently enforce
that every frontmatter relationship has a matching wikilink — treat that as
a house style, not (yet) a hard validation rule.
