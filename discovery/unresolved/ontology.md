# Unresolved: Ontology (full detail)

The full text of the "Why it matters / status detail" column for the rows of
[`../unresolved.md`](../unresolved.md) that are too long to read in the table. The master table keeps the
row, its question, status and date and a short excerpt; **edit the long history here**, in the row's
section, and keep the excerpt in the table in step with it. Row numbers are never reused.

<a id="row-11"></a>
## Row 11 — Codes vs. single statutes, and a few unranked instruments

*Area: Ontology.*

**Declined 2026-10-09 (owner's decision, roadmap #449)**: a code ([[IT-CAD]]) versus a single statute is a difference of form that `rank` does not capture, and one example does not justify a new field; the existing rule ranks a legislative decree `ordinary` and the entity's own body explains that it is a code. Revisit if a second code (a French or German one) is added. **Closed earlier**: the German, French-ordinance and Portuguese gaps (2026-10-02), Portugal's reinforced-value category and the UK row (2026-10-07: the Data Protection Act 2018 is a "UK Public General Act", "Primary Legislation" on legislation.gov.uk; the UK has no written constitution, so no further check exists). **Unset on purpose**: five bills until enacted ([[ES-LCGC]], [[GB-CSRB]], [[IE-NCS-BILL]], [[NL-ARCHIEFWET-2026]], [[FR-NIS2-LOI]]), two EU proposals ([[EU-DIGITAL-OMNIBUS]], [[EU-FIDA]]), the EEA Joint Committee Decisions (no state hierarchy), [[GB-UK-GDPR]] (its UK rank is a question of UK law its file does not answer) and the seven agreements.

<a id="row-12"></a>
## Row 12 — Relationship vocabulary for "how data actually moves"

*Area: Ontology.*

**Narrowed 2026-09-20**: the authorised-use ("afnemer") and key-sharing identifier-coupling gaps are now closed — two new types, `uses-data-from` and `carries-identifier-of` (metadata/relationship-types.md §2.1), applied to all four named sourced connections ([[NL-BELASTINGDIENST]]→[[NL-WOZ]], [[NL-RDW]]→[[NL-BRP]], [[NL-BRK]]→[[NL-NHR]], [[NL-BRP]]→[[NL-BAG]]) plus the UN batch's two (already closed earlier via `cooperates-with` and the `publication` entity type). Only the `authentiek gegeven` question remains: a specific legal status — a datum government bodies are obliged to use and may not independently re-determine — that distinguishes a base registry field from an ordinary one, and that is a field/schema question rather than a relationship-type gap.

**Declined 2026-12-04 (owner's decision).** The `authentiek gegeven` status belongs to individual fields of a base registry; the Atlas models registries, not fields, so no schema field or relationship type is added. Where a source names a registry's authentic data, the registry's own file says so in its text, citing the law.

<a id="row-231"></a>
## Row 231 — `level: local`

*Area: Ontology.*

**No use found; kept in the vocabulary, unused.** Recounted 2026-10-03: 0 uses against 528 `national`, 102 `regional`, 85 `international` and 23 `subnational` (`sectoral` was retired the same day, `metadata/ontology.md` §4). `local` once seemed to block Flanders, the Comunidades Autónomas and the German Länder, because `regional` means *supra*-national here; `level: subnational` (added 2026-08-21) cleared that. What `local` could still gate is the Dutch municipalities, and that was **declined 2026-09-05**: there are hundreds of them, so no single "the municipalities" entity is right, and [[NL-VNG]] is their association, a different thing. Moved here from the candidates page on 2026-10-03.

<a id="row-232"></a>
## Row 232 — "Modelled on"

*Area: Ontology.*

**Deliberately not given a new type, 2026-09-05.** [[LI-DSG]]'s "modelled on the German BDSG" comes from a law-firm commentary describing legislative style, not a sourced statement that the legislature adapted a specific text: the kind of single, weakly sourced instance a new type should not be built around. Kept in prose, like StUF (searched for, never given an entity for want of a usable source). The `supplements` type, added the same day for [[LI-DSG]], is a different relationship. Moved here from the candidates page on 2026-10-03.

<a id="row-233"></a>
## Row 233 — `name_en`

*Area: Ontology.*

**Narrowed 2026-10-06.** First pass: 169 names taken from English names already listed in the files. Second pass: 23 more sourced from the body's own English page or an official translation, each cited in the file's `sources` (BfDI's English page for the German intelligence laws and bodies, the Dutch government and NCSC-NL pages, the Austrian RIS and Fedlex translations, and others). Tried without result: Belgium (KSZ's English path is a 404, the CCB site refuses automated requests, the IIS site has no English page we could find); Swiss EMBAG (Fedlex's English text is not readable without JavaScript); Dutch BAG/BGT/BRO/WOZ and the CBS act (no English page naming the act); `DE-DIGITALSTRATEGIE` (the only English page found is the 2018 strategy, a different document); IT.NRW, HZD and AKDB (no English pages); PDOK (only a pointer to an English factsheet); Red.es (no English rendering of the legal form); CSSF (the English site keeps the French name; one fetch timed out). Nothing was translated by a session. The count comes from a word-list heuristic, so some non-English names are missed and a few English ones were counted. **Third pass 2026-10-07 (roadmap #446): 26 more names**, each from the body's own English site or an official/Lovdata translation, cited in the file's `sources` (218 entities now have `name_en`; the 'about 38' above was not recomputed). Tried this pass without result: the fetch tool gets 503 from every gesetze-im-internet.de page (curl with `/index.html` and an identifying User-Agent reads them, and found English texts only for the BDSG, IFG and DNG; there is none for BVerfSchG, BStatG, GDNG, OZG or IWG); the Belgian BOSA and Statbel sites serve a verification challenge; PST and Digitaal Vlaanderen English pages are 404; Findata and the DFN describe themselves in English ('Finnish Social and Health Data Permit Authority', 'the German National Research and Education Network') but give no name, so both were left; the Italian AGID, Polish PKN and MC, Spanish Red.es and Dutch IPO pages give no English name, and the Forum Standaardisatie English page is 404; the Estonian Riigi Teataja pages need JavaScript; Lovdata has no English text for the 1998 preventive-security act, the intelligence-service acts or the geodata act. Kartverket's and the BND's pages use the English name only in running text or a logo label (said in the source title). **Fourth pass 2026-10-10 (roadmap #446): 5 more names** from the body's own English page, read on a GitHub-hosted runner (`fetch-pages.yml`) and cited in the file's `sources`: [[NL-NCSC]], [[AT-BRZ]], [[CH-SWISSTOPO]], [[DE-DFN]] and [[BE-STATBEL]] (229 entities now have `name_en`). Tried in the same read without result: Logius (the English path serves the Dutch menu), Rijkswaterstaat (its English page uses the Dutch name), ICTU, SIDN, SURF, DANS and Health-RI (no English rendering of a legal name beyond what the file has), Red.es and AgID (no English name for the legal form found), and 404 or 500 for Nictiz, Geonovum, Forum Standaardisatie, ProRail, gematik, Dataport and Digdir; LHC.lu is a JavaScript shell. **Fifth pass 2026-10-11 (roadmap #446): no new names.** Fourteen English pages tried on a runner: Kadaster's international site and PKN's English page read but give no English name for the body (Kadaster keeps "Kadaster"; PKN's page shows only the menu label "Polish Standards"), AgID's English page returns Italian news only and gov.pl/web/digital is Polish; UWV's English page is a JavaScript shell, SVB 403, llv.li and Riigi Teataja challenge pages, the Danish Sundhedsdatastyrelsen, IZFE and EJIE English paths 404, `e-tjenesten.no` has a certificate hostname mismatch and `aw.gov.pl` a challenge page. A one-off count the same day found 240 records outside GB, IE, EU and the UN with no `name_en`; most are brand or proper names (Altinn, DigiD, Logius, PESEL, Catena-X) that need none, and the rest are acts and agencies whose bodies publish no English name we can reach. **Rule from here:** add a `name_en` when a record is next re-verified and its own source gives one, not in bulk passes; further runner reads for this alone have stopped paying (this pass: 14 URLs, 0 names).
