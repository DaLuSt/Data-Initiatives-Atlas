# Research Policy (non-negotiable)

These rules apply to every entity, relationship, and claim added to the
Atlas, by a person or a Claude Code session alike. `CONTRIBUTING.md` has
the mechanics of adding an entity; this file is about what makes a claim
fit to add at all.

- **No hallucinated knowledge.** Never invent an organisation, law,
  standard, relationship, date, URL, or identifier. If it can't be
  established, say `unknown` or leave the row in `discovery/unresolved.md`
  with what was checked and what would resolve it.
- **Primary sources first.** Government sites, official legislation,
  official international-organisation pages, standards bodies, official
  programme sites — in that rough order. A search-engine summary is a
  lead, not evidence; open and read the actual page before citing it.
- **Every relationship needs a reason to exist as a typed edge, not just
  plausibility.** See `metadata/relationship-types.md` §2.3 for the
  "every entity reaches its scope anchor" rule and the "record the edge
  once, on one side" convention — do not duplicate an edge on both
  entities it connects.
- **Check for duplicates before creating an entity**: search by name,
  known abbreviations, alternate spellings, and check whether it might
  already exist filed under a different folder/type.
- **A smaller, accurate graph beats a larger, invented one.**
- **A discrepancy between sources is data, not noise.** Record it (which
  source says what) rather than silently picking one side — see
  `discovery/unresolved.md` for many examples, and
  `.agent/operating-model.md`'s `.agent/needs-human/` section for when a
  discrepancy can't be resolved safely from the evidence at all.
- **Never let a blocked source become an excuse to guess.** A domain
  returning 403/503/an empty JS shell is an egress problem, logged in
  `discovery/unresolved.md`'s "Known source-access blocks" table (with
  any workaround subdomain/URL form found) — it is never a reason to
  assert something unverified instead.
- **A refusal for want of a source is not the same as a fact being
  unknowable.** Before declining, look for the instrument that created the
  thing and for its statement of the rule; the source is often there. It held
  four times: the national data protection authorities' seat at the
  [[EU-EDPB]] was in [[EU-GDPR]] Article 68(3) (a member state with more than
  one authority appoints a joint representative), which unblocked
  [[DE-BFDI]]; [[IE-NSAI]]'s CEN membership followed from CEN-CENELEC's own
  statement of the rule (its national members are the standardisation bodies of
  the 27 EU countries) without reading a member list the Atlas cannot retrieve;
  the 2030 Agenda was "nothing found" until the search was for the resolution,
  A/RES/70/1 ([[UN-2030-AGENDA]]); and the EEA supervisory authorities' seat at
  the Board is stated in [[INTL-EEA-JCD-154-2018]] for [[IS-PERSONUVERND]] and
  [[LI-DATENSCHUTZSTELLE]]. (Moved here from `discovery/candidates.md` on
  2026-10-03.)
- **"Blocked" depends on the tool, the URL form and the day; test before
  you write a source off.** Tested on 2026-10-07: from the sandbox, `curl` cannot
  connect to EUR-Lex (the NIM page), gets 403 from Légifrance and `efta.int`, and
  reads `legislation.gov.uk` and `bfdi.bund.de` normally. The fetch tool
  (`WebFetch`) read the EUR-Lex national-measures page for a directive
  (`legal-content/EN/NIM/?uri=CELEX:32019L1024`), a Légifrance law
  (`legifrance.gouv.fr/loda/id/...`), a legislation.gov.uk Act page and the
  `efta.int` homepage. The fetch tool still gets 403 from `unece.org`,
  `unctad.org`, `iso.org` and `coe.int`, cannot fetch `web.archive.org` at all, and
  returns only a JavaScript notice for Fedlex (whose English PDFs, by their
  filestore URL, curl can download). The full text of an EU act, where EUR-Lex's
  own `TXT/HTML` page is empty, is served by the Publications Office resolver:
  `curl -H 'Accept: application/xhtml+xml' -H 'Accept-Language: eng'
  https://publications.europa.eu/resource/celex/<CELEX>` (tested 2026-10-10 on
  32014R0910). Pages over about 100,000 characters are cut
  off: read on with the tool's `offset`. The per-host rows are
  `discovery/unresolved.md` #220, #222, #223 and #225. A failure on one form of a
  URL is not proof of a block, and a success on one page does not make the whole
  host reachable.
- **A scan is not a block: read it with OCR (2026-12-09).** In the cloud sandbox,
  `apt-get install -y tesseract-ocr tesseract-ocr-fra` works (add `-spa`, `-por`,
  `-ara` etc. as needed); then `pdftoppm -r 200 -gray file.pdf p` and
  `tesseract p-01.pgm out -l eng` (or `fra`) per page. This read the Malabo
  Convention's 37-page English scan and Mauritania's 42-page telecom law in full.
  Say in the entity that the text was read by OCR, quote sparingly (an OCR word
  can be wrong), and check any claim you rely on against the page image if the
  OCR text is unclear. Also look inside a script-built site's JavaScript bundle
  for document links: `dpa.gov.so`'s English text of Somalia's Data Protection
  Act was found that way, linked from the app's code but not from any HTML page.
- **Official legal databases with machine-readable access (checked 2026-12-10).**
  Each was read directly; prefer them over secondary copies:
  - **Australia:** Federal Register of Legislation API,
    `api.prod.legislation.gov.au/v1/titles?$filter=name eq '<Act name>'` gives the title id;
    the page `legislation.gov.au/<id>/latest/text` embeds the compilation's HTML in an
    `epubFrame` iframe whose `src` serves the full text.
  - **Brazil:** the Senate's open data, `legis.senado.leg.br/dadosabertos/legislacao/lista?tipo=LEI&numero=N&ano=Y`
    (also `tipo=DEC`), gives the norma id; `legis.senado.leg.br/norma/<id>` lists the
    publications, revocations and amendments, and `.../norma/<id>/publicacao/<pubid>` serves
    the original text. `planalto.gov.br` timed out; `normas.leg.br` is JavaScript-only.
  - **Mexico:** consolidated federal laws as PDFs at `diputados.gob.mx/LeyesBiblio/pdf/<ABBR>.pdf`.
  - **United States:** the US Code on govinfo.gov,
    `govinfo.gov/content/pkg/USCODE-2023-title<T>/html/USCODE-2023-title<T>-<part/chapter path>-sec<N>.htm`,
    with statutory notes (enactment dates, short titles). uscode.house.gov URLs tried gave 404.
  - **Finland:** Finlex open data, Akoma Ntoso XML,
    `opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/<year>/<number>/fin@<version>`
    (the finlex.fi pages are JavaScript-only). **`<version>` is the latest amending act, year plus four-digit number
    (Act 530/2026 is `fin@20260530`). With nothing after `fin@` you get the act as first issued, or a 404, even on this
    path** (corrected 2026-12-22). Amendments and their dates are listed at the top of the file. The text also carries
    sections not yet in force, followed by "Aiempi sanamuoto kuuluu" (the wording that still applies): read that one.
  - **Armenia:** `arlis.am/hy/acts/<id>/latest` serves the version in force and lists the amendments. **Azerbaijan:**
    `e-qanun.az/framework/<id>` needs a browser; `api.e-qanun.az/framework/<id>` gives the record. **Jersey:**
    `jerseylaw.je/laws/current/l_<n>_<yyyy>`, with commencement dates at the end. **Faroe Islands:**
    `logir.fo/Logtingslog/<n>-fra-<dd-mm-yyyy>-<title>`; when the title is unknown, use the search form (number and
    year) in the headless browser. **Greece:** the Government Gazette is at `api.et.gr/apiFEK/<series>/<year>/<issue>/pdf`
    (series 1 is A, 2 is B; the 1999 issue tried is a scan), and `mitos.gov.gr` lists the law articles behind each procedure. **Ghana:** the Data Protection Commission hosts acts 843, 989
    and 1038 at `dpc.gov.gh/regulation/?type=act`. **Vatican City:** `vaticanstate.va/en/norm-general.html`.
  - **French-speaking Africa, official gazettes as PDFs with a text layer:** Mali, `sgg-mali.ml/JO/<yyyy>/mali-jo-<yyyy>-<nn>.pdf`;
    Mauritania, `msgg.gov.mr/JO/<yyyy>/mauritanie-jo-<yyyy>-<nnnn>.pdf`. **Cabo Verde:** `boe.incv.cv/Bulletins/Download/<id>`.
    **Cameroon:** `prc.cm/fr/actualites/actes/lois?start=<n>` lists the laws (the addresses can name the wrong law; read
    the page's title). **Madagascar:** `cnlegis.gov.mg` answers only the runner. **Laws hosted by other state bodies**
    are often the only readable copy: statistics offices, courts, regulators and ministries of justice. A web search for
    the law's title finds them where the legislation portal is blocked.
  - **"Built by script" is not a block: try the headless browser first (2026-12-22).** Playwright's Chromium reads
    `pravno-informacioni-sistem.rs` (Serbia), `riigiteataja.ee` (Estonia; `/en/eli/ee/<id>/consolide/current` for the text
    in force), `gesetze.li/konso/<id>` (Liechtenstein), `cdp.sn`, `pdpo.go.ug`, `ncsa.gov.qa` and Paraguay's
    `silpy.congreso.gov.py/web/leyes` (search by number; the PDF is at `/web/descarga/ley-<id>`), all recorded earlier as
    unreadable. A 403, a "page blocked" notice or a bot check is a block: stop there.
  - **Intergovernmental collections** hold laws whose own portals are blocked: WIPO Lex
    (`wipo.int/wipolex/en/legislation/details/<id>`, the PDF link is signed and expires, so cite the page) and WHO's Health
    Legislation Repository (`extranet.who.int/cpcd/health-legislation/`). Hungary's laws moved to `njt.jog.gov.hu`.
  - **More official copies (2026-12-22):** Russia's federal laws, consolidated, are in the acts bank at
    `kremlin.ru/acts/bank/<id>` (one page per part: `/page/<n>`); Kazakhstan's at `old.adilet.zan.kz/rus/docs/<id>`, while
    the new site is script-built; Ethiopia's proclamations on `mint.gov.et` and `justice.gov.et`; Jordan's on the Central
    Bank's laws page (`cbj.gov.jo`; garbled text layer, use Arabic OCR); Belize's on `egov.gov.bz`; Liberia's
    handbills on `emansion.gov.lr` (scans, use OCR); Bangladesh's on `bdlaws.minlaw.gov.bd` (allow several minutes per page,
    `act-print-<id>.html`); Viet Nam's Official Gazette on `congbaocdn.chinhphu.vn` and laws as printed in it on `datafiles.chinhphu.vn/cpp/files/vbpq/<year>/<month>/`; Congo's journal on `sgg.cg/JO/<year>/`;
    Mongolia's laws, some in English, on `legalinfo.mn`.
  - **Access-to-information laws (2026-12-23):** FAOLEX (`faolex.fao.org/docs/pdf/<id>.pdf`, the UN's Food and Agriculture
    Organization) and WIPO Lex hold copies of many of them. Find the FAOLEX number by web search or on the law's page at
    `leap.unep.org/en/countries/<cc>/national-legislation/`. Information commissions often host the act they apply
    (Sri Lanka, Maldives, Slovenia), and so do ministries and courts. Check that the copy is the version in force, and say in
    the entry when it is not. Laws not read are in `discovery/unresolved.md`, row 302.
  - **Data governance laws (2026-12-24):** the European Commission's country factsheets sum up each country's digital laws, also for
    the Western Balkans, Ukraine and the EEA: `joinup.ec.europa.eu/sites/default/files/inline-files/NIFO_2024%20Supporting%20Document_<Country>_vFinal.pdf`
    (or `_vFINAL.pdf`). ESCAP has data governance profiles for Asia (row 305), and the Ibero-American secretariat (`segib.org`) a
    study of digital governance. Use them when the law itself is blocked, with medium confidence, and say so. Texts: Peru's gazette at
    `busquedas.elperuano.pe/api/visor_html/<id>`, Dominican decrees at `presidencia.gob.do//sites/default/files/decree/<yyyy-mm>/`,
    Liechtenstein at `gesetze.li/konso/pdf/<lgbl>?version=<n>`, Serbia's e-government law at `ite.gov.rs`.
  - **More data protection laws (2026-12-24):** Madagascar's decrees are at `cnlegis.gov.mg/uploads/D<year>-<number>-VF.pdf` and
    answer only the page-reading workflow; Hungary's official English translations at `njt.jog.gov.hu/jogszabaly/en/<year>-<number>-00-00`;
    Benin's laws at `sgg.gouv.bj/doc/loi-<year>-<number>/download` (scans, use OCR); Chile's gazette at
    `diariooficial.interior.gob.cl/publicaciones/<yyyy>/<mm>/<dd>/<issue>/01/<cve>.pdf`; Peru's decrees as PDFs on `cdn.www.gob.pe`, linked
    from the issuing body's `normas-legales` page. The AFAPDP lists its member authorities at `afapdp.org/membres`.
    The Cyber Policy Portal database of UNIDIR, a UN institute (`database.cyberpolicyportal.org`, public search), holds copies of cyber
    and data protection laws whose national sites are blocked, for example Zambia's and Nicaragua's. Tajikistan's laws in Russian: `ncz.tj/legislation?title=<word>`. Slovakia's consolidated laws: `static.slov-lex.sk/pdf/SK/ZZ/<year>/<number>/ZZ_<year>_<number>_<yyyymmdd>.pdf`, where the date is the first day of the version. Armenia's laws in
    English with their effective dates: `arlis.am/en/acts/<id>`. FAOLEX also carries general laws of 2025 and 2026, for example Kyrgyzstan's
    Digital Code and the issue of Senegal's gazette with its cybersecurity law.
    Jamaica's Parliament serves the bill of the Data Protection Act, not the Act, under the Act's name.
  - **Is a law still in force? (2026-12-24):** official services with a status per law, and how to query them, are listed in
    `discovery/unresolved/other.md`, row 304. Oman's decrees in full: `qanoon.om/p/<year>/rd<year><number>/`. Indonesia's laws: a ministry's
    legal site such as `jdih.kemenkoinfra.go.id`. Germany's new laws: the gazette feed `www.recht.bund.de/rss/feeds/rss_bgbl-1-2.xml`.
  - **Statistics laws (2026-12-23):** a statistics office usually hosts its own law, often under "About" or "Legal basis".
    AFRISTAT, the intergovernmental statistics body of 22 African states, publishes its members' laws and decrees at
    `afristat.org/lois-statistiques-des-etats-membres/` (many are scans, use OCR) and their offices' names at
    `afristat.org/ins-etats-membres-2/`. FAOLEX holds others. Laws not read are in `discovery/unresolved.md`, row 303.
  - **Computing an entry into force (2026-12-22):** `start_date` is the day the law takes effect, never the day it was signed;
    when no source read gives that day it is `null` and the date of the law goes in the text (`metadata/metadata-schema.md`, owner's
    decision of 2026-12-23). Australia's consolidated acts give each act's commencement in Endnote 3, "Legislation history".
    Other default rules read (France, Belgium, Portugal, United States) are in `discovery/unresolved/other.md` under row 291. Where the law says "N months after promulgation", compute it with the country's own counting
    rule, say so in the text and give the `applies-in` edge medium confidence. Korea: the first day is not counted (Civil Act,
    Articles 157 and 160), so six months after 29 March is 30 September. Brazil: the day of publication and the last day are both
    counted, and the law starts the day after (Lei Complementar 95/1998, art. 8, § 1).
  - **Poland:** `api.sejm.gov.pl/eli/acts/DU/<year>/<position>/text.html`; **Portugal:** the gazette's PDFs at
    `files.dre.pt/1s/<year>/<month>/<issue>00/<pages>.pdf`; **Costa Rica:** `pgrweb.go.cr` (headless browser).
  - **Denmark:** `retsinformation.dk/eli/lta/<year>/<number>/xml`.
  - **Sweden:** Riksdag open data, `data.riksdagen.se/dokumentlista/?sok=<SFS no>&doktyp=sfs&utformat=json`,
    then `data.riksdagen.se/dokument/sfs-<year>-<number>.text`.
  - **Norway:** Lovdata's whole-law page shows only the table of contents; each section is
    readable at `lovdata.no/lov/<date>-<number>/§<n>`.
  - **Austria:** RIS, `ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=<n>`.
  - **Germany:** each act in the gazette since 2023 as a PDF, `recht.bund.de/bgbl/1/<year>/<number>/regelungstext.pdf?__blob=publicationFile&v=1`.
  - **Netherlands:** search `zoekservice.overheid.nl` (SRU, `x-connection=BWB`) by title; each result links the full text as XML on
    `repository.officiele-overheidspublicaties.nl/bwb/`. `zoek.officielebekendmakingen.nl` answers 403.
  - **Uruguay:** IMPO, `impo.com.uy/bases/decretos/<number>-<year>` and `/bases/leyes/<number>-<year>/<article>`, updated text with notes (Latin-1).
  - **China:** State Council regulations on `gov.cn/zhengce/content/` and in its gazette `gov.cn/gongbao/`; the Cybersecurity Law on `cac.gov.cn`.
  - **Colombia:** `normograma.dian.gov.co/dian/compilacion/docs/decreto_<number>_<year>.htm`.
  - **Hungary:** `njt.jog.gov.hu/jogszabaly/<year>-<number>-00-00`, the text in force with a footnote on publication.
  - **Italy:** Normattiva `N2Ls?urn:nir:stato:decreto.legislativo:<date>;<number>!vig=` gives article 1 and the start date; the page's own links `caricaArticolo` give the other articles, with the page's cookie.
  - **Luxembourg:** the SPARQL endpoint lists the acts of a day (`jolux:dateDocument`) with `dateEntryInForce`; texts are under `data.legilux.public.lu/filestore/eli/`.
  - **Malta:** legal notices as `legislation.mt/eli/ln/<year>/<number>/eng/pdf`.
  - **Croatia:** `narodne-novine.nn.hr/clanci/sluzbeni/<year>_<month>_<issue>_<number>.html`.
  - **Sweden:** `data.riksdagen.se/dokument/sfs-<year>-<number>.html`; for an act never amended it leaves out the date of entry into force.
  - **Italy:** Normattiva shows one article per page; add `~art<n>` (e.g. `~art2bis`) to the
    `uri-res/N2Ls?urn:nir:...` URL.
  - Not usable: legislation.govt.nz (empty 202, a bot check), gesetze-im-internet.de (no
    answer), legifrance.gouv.fr (403).
  - **Added 2026-12-20 (#1094):** Latvia, `likumi.lv/ta/id/<n>` (find `<n>` by web search; the
    site's own search is script-built); Croatia, Narodne novine
    `narodne-novine.nn.hr/clanci/sluzbeni/<yyyy>_<mm>_<issue>_<n>.html`; Uruguay, IMPO
    `impo.com.uy/bases/leyes/<n>-<yyyy>` (labelled UTF-8 but served as Latin-1); Colombia, the
    Senate's `secretariasenado.gov.co/senado/basedoc/ley_<nnnn>_<yyyy>.html`, long laws continue on
    `..._pr001.html`; Argentina, InfoLEG `servicios.infoleg.gob.ar/infolegInternet/anexos/.../texact.htm`
    with dates on `verNorma.do?id=<n>` (Latin-1); Taiwan, `law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=<code>`
    and `LawHistory.aspx` for promulgation and enforcement dates; Bangladesh,
    `bdlaws.minlaw.gov.bd/act-print-<n>.html` (gzip; Bengali uses the precomposed য় U+09DF);
    Uzbekistan, `lex.uz/ru/docs/<n>` (the page interleaves button labels with the text).
  - **Added 2026-12-21 (C9):** Ireland, `irishstatutebook.ie/eli/<yyyy>/act/<n>/enacted/en/print`, with
    commencement dates section by section on `irishstatutebook.ie/eli/isbc/<yyyy>_<n>.html` (find act numbers with
    `api.oireachtas.ie/v1/legislation`); United Kingdom, `legislation.gov.uk/ukpga/<yyyy>/<n>/enacted/data.xml` for a
    whole act in one file.
  - **Read the text in force, not the text as first published (2026-12-22).** Many portals serve the original by
    default. Where the current version is: **EU**, `publications.europa.eu/resource/celex/0<celex without the leading
    3>-<yyyymmdd>` (`02017R0745-20261109`), with the available dates from SPARQL (`cdm:act_consolidated_date` via
    `cdm:act_consolidated_consolidates_resource_legal`; the newest date can answer 404, then take the one before), and
    dates in the file marked C1 come from a corrigendum; **UK**, drop `/enacted` or `/made` (`.../data.xml` has the
    "in force at" notes for each section); **Ireland**, `revisedacts.lawreform.ie/eli/<yyyy>/act/<n>/section/<s>/revised/en/html`
    (not every act has one); **Denmark**, the latest *lovbekendtgørelse* (LBK), not the act's own number;
    **Luxembourg**, `.../consolide/<yyyymmdd>/fr/html/...` in Legilux's filestore, dates by SPARQL (`jolux:isMemberOf`);
    **Finland**, see above; **Brazil**, no amended text is readable, but the Senate's page for a law lists the articles
    changed since: compare those with the articles cited.
  - Not usable (2026-12-20): althingi.is (bot check), legis.md, officialgazette.gov.ph,
    kenyalaw.org and gov.il (403), bcn.cl LeyChile (script-built, its data service answers
    "Not Allowed"), pravno-informacioni-sistem.rs and riigiteataja.ee (script-built).
