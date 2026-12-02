# Changelog

What changed in each release of the Atlas. Entries are written by
`tools/release.py` into a release pull request (see
[`metadata/versioning.md`](metadata/versioning.md)); the newest is first. The
Atlas has two version numbers: a **schema version** (SemVer) for the data model
and a dated **data release** (`YYYY.MM.N`) for each snapshot.

<!-- releases:start -->

## Data release 2026.12.1 — 2026-12-01

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 1,446 entities (+151), 2,791 typed relationships (+251), 195 countries (+26).

### Schema

- KoSIT cooperates-with FITKO (#535); EU adequacy decisions dated from entry into force (#775) (#875)
- EU regulations carry their date of entry into force; the rule is written into the metadata schema (#775) (#863)

### Site and features

- Page title names the view and the focused entity (#497) (#951)
- Remove the world map layout and everything about it (roadmap #645) (#853)

### Data

- First sourced entity for Afghanistan: the telecommunications regulator, ATRA (#482) (#950)
- First sourced entity for the DR Congo: the 2023 Digital Code (#483); carries #947 and #948 (#949)
- Row #291: Malta narrowed (assent 28 May 2018; in operation on Gazette publication, date not reachable) (#946)
- Row #291: Zambia's Statistics Act 2018 in operation 13 September 2019 (SI 60 of 2019) (#945)
- Row #291: Slovenia's Information Commissioner Act in force 31 December 2005 (PISRS record) (#944)
- Row #291: Albania's Law 17/2018 dated from Official Journal No. 59 (26 April 2018) (#943)
- Row #291: North Macedonia's data protection law dated from its gazette issue (16 February 2020) (#942)
- Row #291: Uruguay's Ley 18.331 dated from Civil Code Article 1 (ten days after promulgation) (#941)
- Row #291: Monaco's Loi 1.565 dated from Constitution Article 69 (day after publication) (#940)
- Row #291: Argentina's Ley 25.326 dated from the Civil Code's eight-day rule; row restructured (#939)
- Cambodia: the 2015 Law on Statistics read and linked to the National Institute of Statistics (#938)
- Libya: Law 16 of 1963 on statistics and censuses read and linked to the Bureau of Statistics and Census (#937)
- Turkmenistan: the 2012 Law on Statistics read and linked to the State Committee on Statistics (#936)
- Djibouti: Law 124/AN/11 on statistical activity read and linked to INSTAD (medium) (#935)
- Azerbaijan: the 1994 Law on Official Statistics read and linked to the State Statistical Committee (#934)
- Cabo Verde: Law 48/IX/2019 on the National Statistical System read and linked to INE (#933)
- Zambia: the Statistics Act 2018 read and linked to the Zambia Statistics Agency (#932)
- Tunisia: Law 99-32 on the national statistical system read and linked to INS (#931)
- Bosnia and Herzegovina: the 2004 Law on Statistics read and linked to the Agency for Statistics (#930)
- Kosovo: Law 04/L-036 on Official Statistics read and linked to the Kosovo Agency of Statistics (#929)
- Albania: Law 17/2018 on Official Statistics read and linked to INSTAT (#928)
- Mexico: the 2008 statistics and geography law (LSNIEG) read and linked to INEGI (#927)
- Armenia: the 2018 Law on Official Statistics read and linked to the Statistical Committee (#926)
- Türkiye: Statistics Law No. 5429 read and linked to TÜİK (#925)
- Ukraine: the 2022 Law on Official Statistics read and linked to the State Statistics Service (#924)
- Georgia: the 2023 Law on Official Statistics read and linked to GeoStat (#923)
- Belarus: Law No. 99-Z of 2021 added from the National Personal Data Protection Center's own pages (#922)
- San Marino: Law No. 171/2018 read and linked to the Data Protection Authority (#921)
- Montenegro: the 2026 Law on Personal Data Protection read and linked to the Agency (#920)
- Moldova: Law No. 195/2024 read and linked to the National Centre for Personal Data Protection (#919)
- North Macedonia: the 2020 Law on Personal Data Protection read and linked to the Agency (#918)
- Andorra: Qualified Law 29/2021 read and linked to the Andorran Data Protection Agency (#917)
- Monaco: Law No. 1.565 of 2024 read and linked to the Personal Data Protection Authority (#916)
- Morocco: Law 09-08 read and linked to the CNDP (#915)
- Uruguay: Law 18.331 read and linked to the Regulatory and Control Unit for Personal Data (#914)
- Argentina: Laws 25.326 and 27.275 read and linked to the Agency for Access to Public Information (#913)
- Romania: Law No. 102/2005 read and linked to ANSPDCP (Lithuania skipped: its legal registers are blocked) (#912)
- Croatia: the Act implementing the GDPR (NN 42/2018) read and linked to the Personal Data Protection Agency (#911)
- Hungary: Act CXII of 2011 added from NAIH's own description and linked to the Authority (#910)
- Greece: Law 4624/2019 read in Greek and linked to the Hellenic Data Protection Authority (#909)
- Slovenia: the Information Commissioner Act read and linked to the Commissioner; ZVOP-2 added from the Commissioner's page (#908)
- Slovakia: Act No. 18/2018 read and linked to the Office for Personal Data Protection (#907)
- Malta: the Data Protection Act (Cap. 586) read and linked to the Information and Data Protection Commissioner (#906)
- Ukraine, Cambodia, Kosovo, Djibouti and Turkmenistan get their national statistics office as a first national entity (#905)
- Eleven countries get their national statistics office as a first national entity, from the UN Statistics Division's list (#904)
- North Macedonia and Moldova get their data protection authority as a first national entity (#903)
- Nine more countries get their data protection authority as a first national entity (#902)
- Nine EU member states get their first national entity: the data protection authority, from the EDPB's members page (#901)
- UAE data protection law read in its own text; Tonga's Privacy and CRDI Acts traced to their 2025 gazette (#900)
- Which body for Syria's and Laos' new laws; Australia's Privacy Act dated from commencement; Myanmar telecoms law read to its end; EU adequacy decision for Israel (#899)
- First sourced entities for Syria, the Lao PDR, Eritrea and Equatorial Guinea (#898)
- Marshall Islands: the 2025 digital Acts, the Statistics Act 1986, EPPSO's own Act and two new bodies (#897)
- The 25 country anchors created from Wikipedia verified against UN sources; all 1,350 entities primary-source again (#896)
- Marshall Islands Cybersecurity Act 2025 added from the Nitijela's site (#893)
- First sourced entities for the Marshall Islands: the Personal Data Protection Act 2025 and its competent authority (#892)
- First sourced entity for Palau: the Office of Planning and Statistics (#891)
- First sourced entities for the Comoros: the ICT regulator ANRTIC and the 2023 electronic-communications law (#890)
- First sourced entities for the Central African Republic and Myanmar: the CAR regulator and Myanmar's Telecommunications Law 2013 (#481) (#889)
- First sourced entities for Bhutan, Dominica and Tonga: regulators and their acts, read on official sites (#479, #473, #477) (#888)
- The last 25 UN member states get base country anchors from Wikipedia, marked unverified (#451) (#886)
- Early re-check for the Q1 2027 pass: Ireland's cyber security bill still not initiated, Swiss e-ID still undated (#502) (#885)
- South Sudan added: the National Communication Authority and the National Communication Act, 2012 (#482) (#884)
- Every edge that cites Wikipedia now says what it rests on; Wikipedia-only edges lowered (#767) (#883)
- The last summarised reads are re-read directly or say why they cannot be (#768) (#882)
- The six most-depended-on entities still at low coverage are read and move to medium (#774) (#881)
- Every national law now names its body or says why not: four new governed-by edges, 29 "Which body" sections (#770) (#880)
- Every adopted law with no date now records what was looked for; five active laws too (#775) (#879)
- Oman, Eswatini and Bahamas laws become active from their texts; Estonia's cybersecurity act dated (#775) (#878)
- Three adopted laws become active from their texts; eight more record what was looked for (#775) (#877)
- Iraq's e-signature law names its supervising body; Privacy Act 1988 Proclamation date logged as open (#770, #775) (#874)
- Australia's Data Availability and Transparency Act dated from commencement; Iraq's e-signature law confirmed (#775) (#873)
- IPA 2024 dated from its first substantive commencement; Uzbekistan's date confirmed; Gabon and Togo name no date (#775) (#872)
- RIPA and the Investigatory Powers Tribunal dated from commencement; five more laws' dates confirmed against their texts (#775) (#871)
- Nigeria's Act and Commission dated from commencement, Kyrgyzstan's law moves to its publication date, Cameroon's 2023 law read (#775, #770) (#870)
- Brazil's and Peru's laws dated to entry into force via the Câmara and Congress archives; Colombia's confirmed (#775) (#869)
- China's PIPL coordinator, three Ivorian laws read, Luxembourg's 2018 laws dated to entry into force (#770, #775) (#868)
- Standards bodies' CEN, CENELEC and ISO memberships checked against the members' lists; NBN's CENELEC edge removed, the Czech ISO seat is ČAS's (#501) (#867)
- Six bodies an act creates are governed-by it, not related-to (#774) (#866)
- Building Safety Regulator added (#770); two UK acts move from Royal Assent to commencement, Ireland's DPA date confirmed (#775) (#865)
- Housekeeping: merge duplicate EU source entries, move long rows #284 and #290 to their detail file, regenerate the allowlist (#864)
- Eight EU acts move from the act's own date to entry into force, from the Publications Office's metadata (#775) (#862)
- Six Spanish acts take the BOE's 'Entrada en vigor' dates; CNI, CIFAS and Cl@ve follow (#775) (#860)
- Seven Dutch acts move to their dates of entry into force; the CBS Act started on 3, not 1, January 2004 (#775) (#859)
- Four Polish acts and the five bodies they created move from signing to entry-into-force dates (#775) (#858)
- Six more German and Austrian acts dated from their own entry-into-force clauses (#775) (#857)
- RegMoG: the Gazette's Anlage has 51 registers, the 50 is a later amendment; row #226 closed (#535); Thai ETA re-checked (#775) (#856)
- Banco de España and OMB added (#770); German intelligence acts dated and corrected, new MAD Act 2026 (#775); three Wikipedia edges re-sourced (#767) (#855)
- Tests for the source-host report (#773), the bodies four Spanish laws name (#770), Malaysia's PDPA dated (#775) (#854)
- Mozambique's two telecom laws and Guinea's telecom law re-read directly; Guinea's L/2015/018 number confirmed from its own first page (#850)
- Seven more telecom laws and regulators re-read directly: Micronesia, Sudan, St Vincent, Suriname, Angola, Mauritania (#849)
- Ten regulators and telecom laws re-read directly: Chad, Algeria, Venezuela, Angola, Sudan, Micronesia, Lesotho (#848)
- Housekeeping: a duplicated clause removed from the EU-US adequacy evidence; Convention 108's link to the Council of Europe read in Council Decision 2019/682 (#847)
- Guinea's ARPT and St Vincent's NTRC re-read directly instead of through a summarising tool (#845)
- UN/CEFACT was established in February 1997, not 1996: its own revised mandate, read from the UN Digital Library (closes row #209) (#843)
- Three regulators' pages re-read directly: Lesotho's LCA, Mozambique's INCM (an earlier 2001 statute added), Suriname's TAS (#844)
- Three UN/CEFACT edges leave Wikipedia: its own mandate and 2006 session report, read from the UN Digital Library (#842)
- Ireland's Information Commissioner added as the appeal body under the environmental-information and re-use regulations; the Scottish drinking water regulator's founding section read (#841)
- France's NIS2 bill passed the Assemblée on 17 November 2026; re-checks of FIDA and the Gambian data protection act (#840)
- The Archiefwet 2026 enters into force on 1 January 2027 by royal decree (Stb. 2026, 375); re-checks of Ireland's cyber bill and the Swiss e-ID Act (#839)
- Chile's postponement is law: Ley 21.855 moves Ley 21.719 to 15 October 2027 and enlarges the Agency's council, read in the Diario Oficial of 23 November 2026 (#838)
- Four sources re-read directly instead of through a summarising tool: Spain's cybersecurity draft, the EDIB, the UK cyber bill from Parliament's APIs, the Council's Digital Omnibus mandate (#837)
- Three more laws get their body (Australia's DATA Act, the GovData agreement, Côte d'Ivoire's information-society law); Guinea's cybersecurity law is L/2016/037, not 2015 (#836)
- Four laws get the body that runs them: the UK re-use regulations, Norway's geodata act, the 2024 investigatory powers amendment, New Zealand's 2025 privacy amendment (#835)
- Establishment dates for the UK Statistics Authority, Ofcom, Ireland's NSAI and National Statistics Board, from their founding acts and orders (#834)
- Establishment dates for Ireland's DPC, the Dutch TIB and the UWV; the TIB's edge to the Wiv 2017 starts on 1 September 2017, not 2018 (#833)
- Estonia's RIHA and Public Information Act edges read from the Information System Authority's own page (#832)
- Mongolia's 2021 e-signature law replaces the 2011 one; KoSIT's place between the IT-Planungsrat and FITKO read from FITKO's own page (#831)
- Start dates for four more laws: Japan's APPI and My Number Act via e-Gov's API, Belgium's re-use law, Mongolia's personal-information law (#830)
- Start dates for five laws from their official records: the Finnish Secondary Use Act, three Dutch acts and the UK GDPR (#829)
- Russia's Council of Europe membership read from the EU's delegation, Belarus's status from its own foreign ministry (#828)
- Five edges move toward primary sources: the EDPB's member list, ukrat.de, the IWG bill, and Council Decision 2016/342 for Kosovo (#827)
- Seven edges leave Wikipedia: BSI and Destatis name their ministry, ISO's own member list and SC 27 page, e-resident.gov.ee (#826)
- TNO's governed-by edge starts 1 May 1986, read from wetten.overheid.nl, not 1932 (#825)
- GDNG in force 27 March 2024, not 26, read from the Federal Law Gazette; two Polish acts read from the Sejm's ELI service (#824)
- Seven edges leave Wikipedia: data.gov.uk's own About page, and five edges whose primary sources need no corroboration (#823)
- Six edges leave Wikipedia: Directive 2014/55 and Decision 2017/1870 for EN 16931, niis.org for X-Road, and the UN's own pages (#822)
- Seven edges leave Wikipedia: Directive 2003/4's own recital on Aarhus, and five primary sources that need no corroboration (#821)
- Convention 108 for Argentina and Uruguay: their own approval laws, read on InfoLEG and IMPO (#820)
- Council of Europe membership of 20 countries read from the Council's own 2024 member-state poster (#819)
- Seven edges drop or replace Wikipedia: Altinn's own page, niis.org, and five primary sources that need no corroboration (#818)
- Ten edges read from the Official Journal, the Irish Statute Book and the Czech statutes instead of Wikipedia (#817)
- Vanuatu's Digital Safety Authority, whose Deputy Commissioner enforces the data protection law, from the Authority's own Act (#816)
- Trinidad and Tobago's Information Commissioner and The Gambia's Information Commission, from their laws' texts; the Wbni lists the NCSC (#815)
- The Handelsregisterwet, the Wet BRP and the AWR get the bodies that keep them, read from the acts (#814)
- Nine German edges drop a Wikipedia corroboration their primary sources do not need (#813)
- Eleven Dutch and UK edges no longer rest on Wikipedia: the Wiv 2017, the DPA 2018, the IPA 2016 and the bodies' own pages (#812)
- Five Dutch edges read from the Wiv 2017 and the bodies' own sites instead of Wikipedia; RVO anchored to EZK (#806)
- DNG: transposition and the IWG repeal read from the government bill, Drucksache 19/27442 (#805)
- XRechnung read from KoSIT's own page; BundID's edges rest on the government page alone (#804)
- PESEL: governed-by read from the Act on population registration; SKW and SWW lose a redundant Wikipedia sentence (#803)
- PL-KSS: five edges read from the official Regulamin Sejmu and the ABW and AW Act, via the Sejm's ELI service (#802)
- EFTA, the EFTA Court and the Surveillance Authority: edges read from the EEA Agreement instead of Wikipedia (#801)
- Three related-to edges to the GDPR become references, read from the ePrivacy, Free Flow and Law Enforcement texts (#800)
- EU SDG indicators read from Eurostat: 102 indicators, around two-thirds aligned with the UN list, not "55 of 100" (#799)
- EuroGeographics membership of five national mapping authorities, read from their own member pages (#798)
- Seven EU institution edges read from the TEU, Regulations 2018/1725 and 223/2009 and the 2020 cybersecurity strategy (#797)
- Start dates for PIPEDA, the UK Data Protection Act 2018 and POPIA, from their official texts (#796)
- Guyana's Data Protection Commissioner from Part VII of the Act; the UAE Data Office governed by its data protection law (#795)
- Guatemala's access-to-information law gets its regulator, the Procurador de los Derechos Humanos (#794)
- 26 more edges read directly; corrections to the Omnibus's COM number and scope, the EUDI wallet deadline and a 1958 accession day (#793)
- 100 more applies-in edges on EU instruments read directly; their unread national details kept and labelled (#792)
- The Data (Use and Access) Act now amends UK GDPR and the DPA 2018, read from sections 70 and 117 (#791)
- Eleven edge dates that were a year padded to 1 January made empty; the warning covers edges too (#790)
- DESI read directly; 33 start dates that were a year padded to 1 January fixed, and a warning for new ones (#789)
- Four EU acts get a start date from their Official Journal texts (#788)
- Re-read directly: five EU adequacy decisions, the 2024 review and three regulators' founding laws (#787)

### Tooling

- Leaner decide job for the scheduled idea posts: sparse checkout, runner's Python (#773) (#952)
- Validation: Update pyyaml requirement from >=6.0.3 to >=6.0.4 in /validation in the validation-dependencies group (#895)
- Housekeeping: the README's sourcing line counts the unverified anchors; README tree, performance figures and state notes brought up to date (#894)
- CodeQL code scanning for the Python and the site's JavaScript (#773) (#876)
- Idea posts: a late scheduled run still posts the same evening, and an evening schedule adds chances (#852)
- Open the release pull request monthly, on the 1st, instead of every Monday (waits for the owner) (#807)
- LinkedIn idea posts: Saturday and one random weekday each week, between 16:00 and 20:00 (waits for the owner) (#810)

### Documentation

- Idea posts 46 to 66: the queue now runs to the end of May 2027 (#851)
- LinkedIn idea posts checked against the Atlas: four corrected, seven brought up to date (waits for the owner) (#811)

### Housekeeping

- 4 pull requests that only record progress in the repository's own files (#887, #861, #846, #777)

### Roadmap items completed

- Dates of entry into force: 73 adopted laws and many active entities have none (#775)
- Graph depth: turn vague edges into precise ones and thin entities into read ones (#774)
- National laws with no body attached: who supervises or keeps each one? (#770)
- Re-read directly the sources that were read through a summarising tool (64 entities) (#768)
- Replace Wikipedia citations with primary sources (184 entities) (#767)
- Decide what the world map is for, then make it usable (the owner's decision) (#645)
- Germany: three open questions (KOSIT and FITKO, the BundID rename, 50 or 51 registers in the RegMoG) (#535)
- Standards bodies: check the membership counts and the founding claims (#501)
- Next countries, group 14 of 14 (9): Cameroon, Colombia, Comoros, +6 (#483)
- Next countries, group 13 of 14 (9): Afghanistan, Brunei Darussalam, China, +6 (#482)
- Next countries, group 12 of 14 (9): Brazil, Central African Republic, Chad, +6 (#481)
- Next countries, group 11 of 14 (10): Bahrain, Côte d'Ivoire, Djibouti, +7 (#480)
- Next countries, group 10 of 14 (10): Angola, Australia, Bahamas, +7 (#479)
- Next countries, group 08 of 14 (10): Burkina Faso, Costa Rica, Guatemala, +7 (#477)
- English names for the records still without one (#446)

## Data release 2026.11.3 — 2026-11-16

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 1,295 entities (+10), 2,540 typed relationships (+26), 169 countries (+0).

### Site and features

- Site: a shared link now shows a title, a description and a picture (#782)

### Data

- Four laws get a start date, read directly from WIPO Lex (#785)
- Link ten national laws to the body the Atlas already connects them to (#784)
- Replace 208 "NOT READ" edges on fifteen EU instruments with direct reads (#781)
- EU core: the Cyber Resilience Act, DORA, the Data Innovation Board, the AI Office, data.europa.eu and the OOTS (#780)
- EU core: the Digital Services Act, the Digital Markets Act and the ePrivacy Directive (#779)
- Country index pages list every entity of the country, and validation checks it (#778)
- Re-check Ireland's cyber bill and the Swiss E-ID Act against primary pages (#761)
- Malabo Convention: what the treaty text provides, read from page images (#760)
- Burkina Faso: the two 2026 laws read from the decrees' scans; the ARCOD added (#759)

### Tooling

- Workflows: a time limit on every job (waits for the owner) (#783)
- A scheduled LinkedIn idea post: Tuesday and Thursday at a random time (#766)
- A second release LinkedIn pipeline: the same post on the Page (#764)

### Documentation

- Repository scan of 2026-11-13: findings recorded, leads queued, bookkeeping fixed (#776)
- LinkedIn: a bank of 45 idea posts in docs/linkedin-page-posts.md (#765)

### Housekeeping

- 1 pull request that only record progress in the repository's own files (#763)

### Roadmap items completed

- Link previews and discoverability of the site (Open Graph, structured data, sitemap) (#772)
- EU core instruments and bodies the Atlas does not hold yet (#771)
- Country index pages: list every entity of the country, and check it automatically (#769)

## Data release 2026.11.2 — 2026-11-09

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 1,285 entities (+79), 2,514 typed relationships (+105), 169 countries (+21).

### Data

- Countries (#477): Guinea-Bissau (#757)
- Countries (#477): Liberia and Tuvalu (#756)
- Housekeeping: reverification allowlist, roadmap closed items, run-history (#755)
- Countries (#477): Guatemala (#754)
- Countries (#475): El Salvador and Viet Nam (#753)
- Re-check: UK Cyber Security and Resilience Bill through the Lords (#752)
- Re-check pending instruments: Archiefwet 2026, the French NIS2 bill, Chile's postponement bill (#751)
- Re-check (#502): Spain's Cortes dissolved; the AI bill lapsed, the NIS2 draft was never in the Cortes (#750)
- Malabo Convention: ten more States with an anchor (#749)
- The Commission's 2024 review of the pre-GDPR adequacy decisions (COM(2024) 7) (#748)
- Adequacy decisions: Article 1 and the review clauses of the Japan, Korea and US decisions (#747)
- EU adequacy decisions beyond Europe: nine added next to the UK's and Switzerland's (#746)
- Countries (#479, #474): Congo and Micronesia (#744)
- Countries (#479): Angola, from INACOM's own site (#743)
- Countries (#472, #480): Belize, Nauru and São Tomé and Príncipe, finishing group 3 (#742)
- Countries (#476): Burundi, Guinea and Suriname, finishing group 7 (#741)
- Countries (#481, #472, #476): Chad, Mauritania and Saint Vincent and the Grenadines (#740)
- Countries (#481, #472): Lesotho, Venezuela and Algeria from their regulators (#739)
- Add Madagascar (roadmap #480); record Djibouti and Tajikistan (#737)

### Documentation

- Housekeeping: reverification allowlist, roadmap closed items, run-history (#736)

### Housekeeping

- 1 pull request that only record progress in the repository's own files (#745)

### Roadmap items completed

- Next countries, group 07 of 14 (10): Burundi, Grenada, Guinea, +7 (#476)
- Next countries, group 03 of 14 (10): Algeria, Belize, Canada, +7 (#472)

## Data release 2026.11.1 — 2026-11-02

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 1,206 entities (+174), 2,409 typed relationships (+242), 148 countries (+34).

### Schema

- Multilateral bodies (#511): a default scope rule and the World Bank Group's data programmes (#695)

### Data

- Add Jordan (roadmap #480); record Dominica search (#734)
- Add Saint Kitts and Nevis and Sudan, finishing group 9 (roadmap #478) (#733)
- Add Antigua and Barbuda and Mozambique (roadmap #478) (#732)
- Add Eswatini: ESCCOM, Data Protection Act 2022, SzCIRT (roadmap #478) (#731)
- Countries (#479): Saint Lucia, with the Data Protection Act from the Attorney General Chambers' Revised Laws (#730)
- Countries (#476): Grenada, with the Data Protection Bill 2023 read from the Parliament's site (#729)
- Countries (#477): Kiribati, with its Data Protection Act 2025 and Cybersecurity Act 2026 (#728)
- Countries (#475): Sierra Leone, from the National Communications Authority's own site (#727)
- Countries (#481): Niger, from the electronic communications and posts authority's page (#726)
- Countries (#475): Indonesia, from the ministry's legal documentation site (#725)
- Countries (#470): Thailand, from the Electronic Transactions Development Agency's English pages (#724)
- Countries (#476): the Maldives, from the Communications Authority's own site (#723)
- Countries (#472, #475, #481): Honduras, Nicaragua and Mali (#722)
- Countries (#473): Namibia, from the Communications Regulatory Authority's own site (#721)
- Countries (#479): the Bahamas, from the Utilities Regulation and Competition Authority's page (#720)
- Countries (#479): Bangladesh, from the ICT Division's list of laws (#719)
- Countries (#479): Rwanda, with the personal data law read from the Official Gazette (#718)
- Countries (#482): Brunei Darussalam, from AITI's own sites (#717)
- Countries (#477): Lebanon; the UAE's telecommunications regulator (#716)
- Countries (#473): Kazakhstan, from the Ministry of Artificial Intelligence and Digital Development's pages (#714)
- Countries (#483): Oman, from the Telecommunications Regulatory Authority's Arabic pages (#713)
- Countries (#473): Qatar, from the Communications Regulatory Authority's English site (#712)
- Countries (#476): Saudi Arabia, from the National Cybersecurity Authority's English site (#711)
- Countries (#482): Mongolia, from the Communications Regulatory Commission's English pages (#710)
- Countries (#480): Fiji, from the Government's DigitalFIJI page (#709)
- Countries (#480): Bahrain, from the National Portal and the National Cyber Security Centre (#708)
- Countries (#480): Papua New Guinea, from the Department of ICT's own site (#707)
- Countries (#474): the Dominican Republic, from INDOTEL's own site (#706)
- Regions (#553, #546, #547): the OIC, COMTELCA, SIECA and the Central American Digital Trade Platform (#703)
- Regions (#555): BIMSTEC and its Charter; SAARC unreadable (#702)
- Regions (#559, #560, #561): the Pacific Community and its statistics work (#701)
- Regions (#550, #551): IGAD, ECCAS and the East African Community (#700)
- Regions (#545): the Andean Community and its statistics programme (#699)
- Countries (#479): Kuwait, from the regulator's own site (#697)
- Coverage (#460): health-data bodies for Poland, Spain, the UK and Belgium (#696)
- Countries (#470): India, from the Press Information Bureau's explainer of the DPDP Rules (#694)

### Documentation

- Roadmap (#459): close the UK gaps; update the roadmap's closed items (#705)

### Housekeeping

- 3 pull requests that only record progress in the repository's own files (#715, #704, #698)

### Roadmap items completed

- Next regions: Polynesia (Oceania), regional bodies and instruments (#561)
- Next regions: Micronesia (Oceania), regional bodies and instruments (#560)
- Next regions: Melanesia (Oceania), regional bodies and instruments (#559)
- Next regions: Southern Asia (Asia), regional bodies and instruments (#555)
- Next regions: Western Asia (Asia), regional bodies and instruments (#553)
- Next regions: Middle Africa (Africa), regional bodies and instruments (#551)
- Next regions: Eastern Africa (Africa), regional bodies and instruments (#550)
- Next regions: Western Africa (Africa), regional bodies and instruments (#549)
- Next regions: Northern Africa (Africa), regional bodies and instruments (#548)
- Next regions: Caribbean (Americas), regional bodies and instruments (#547)
- Next regions: Central America (Americas), regional bodies and instruments (#546)
- Next regions: South America (Americas), regional bodies and instruments (#545)
- Next countries, group 09 of 14 (10): Antigua and Barbuda, Ecuador, Eswatini, +7 (#478)
- Next countries, group 01 of 14 (10): Haiti, India, Kenya, +7 (#470)
- Coverage gaps from earlier batches: France's Open Data transposition, UN statistics law, geospatial cluster, Poland, health (#460)
- United Kingdom: the entities and sources still missing (#459)

## Data release 2026.10.5 — 2026-10-26

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 1,032 entities (+56), 2,167 typed relationships (+223), 114 countries (+0).

### Data

- Housekeeping: two closed Horizon projects completed; closing rule and auto-merge fallback documented (#691)
- Housekeeping: warnings 26 to 13, docs current, run-history closed; regions #552, #554, #556, #557, #558 closed (#689)
- Regions (#558): the Pacific Islands Forum, its 2050 Strategy, the Lagatoi Declaration and its personal information policy (#688)
- Regions (#554): the SCO, its information security expert group and the 2009 agreement (#687)
- Regions (#551): CEMAC and its directive on the rights of users of electronic communications (#686)
- Regions (#550): COMESA, the EGEE-ICT programme and its draft data protection model law (#685)
- Regions (#553): the GCC and its 2023 personal information protection framework (#684)
- Regions (#545): the Pacific Alliance and its Regional Digital Market roadmap (#683)
- Regions (#547): HIPCAR and its privacy and data protection model legislation (#682)
- Regions (#556): APEC's Privacy Framework and Roadmap, and the Global CBPR Forum and its Declaration (#681)
- Regions (#552): SADC, its data protection model law and its 2001 ICT declaration (#680)
- Regions (#557): ASEAN's Framework on Personal Data Protection and Framework on Digital Data Governance (#679)
- Regions (#549): ECOWAS and its 2010 Supplementary Act on personal data protection (#678)
- Regions (#548): the African Union, the Malabo Convention, the Data Policy Framework and the Digital Transformation Strategy (#677)
- Regions (#547): the OECS, its Revised Treaty, the Regional Data Governance Council and the statistics strategy (#676)
- Regions (#547): CARICOM, its Secretariat's data protection rules, the CTU and the Single ICT Space (#675)
- Regions (#545): MERCOSUR, its electronic commerce subgroup and the 2021 e-commerce agreement (#673)
- Regions (#544): the USMCA, its digital trade chapter and the Free Trade Commission (#672)
- Regions (#543): the Black Sea Economic Cooperation organisation and its ICT work (#669)

### Tooling

- Housekeeping: #510 age rule and report for last_verified; run-history closed (#671)
- CI: run the browser suite as two parallel shards (#670)

### Documentation

- Housekeeping: performance re-measured at 1,032 entities, C9 re-measured, status lines current (#690)
- Regions (#540-#544): closed, with the gaps recorded in row #256 (#674)

### Housekeeping

- 1 pull request that only record progress in the repository's own files (#668)

### Roadmap items completed

- Next regions: Australia and New Zealand (Oceania), regional bodies and instruments (#558)
- Next regions: South-eastern Asia (Asia), regional bodies and instruments (#557)
- Next regions: Eastern Asia (Asia), regional bodies and instruments (#556)
- Next regions: Central Asia (Asia), regional bodies and instruments (#554)
- Next regions: Southern Africa (Africa), regional bodies and instruments (#552)
- Next regions: Northern America (Americas), regional bodies and instruments (#544)
- Next regions: Eastern Europe (Europe), regional bodies and instruments (#543)
- Next regions: Southern Europe (Europe), regional bodies and instruments (#542)
- Next regions: Northern Europe (Europe), regional bodies and instruments (#541)
- Next regions: Western Europe (Europe), regional bodies and instruments (#540)
- Annual re-verification: how old may `last_verified` get, and who checks (#510)
- Next countries, group 02 of 14 (10): Benin, Botswana, Egypt, +7 (#471)
- Thin domains: 13 of 20 domains appear in only one or two countries (#450)

## Data release 2026.10.4 — 2026-10-19

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 976 entities (+121), 1,944 typed relationships (+240), 114 countries (+25).

### Schema

- Close rows #5 and #19 of unresolved.md; keep the Lower Saxony question as row #243 (#635)
- Data spaces (#500): what country means for an initiative that operates across borders; row #8 closed (#633)
- EU Directorates-General and the adoption step (#509): rule, DG EMPL, rows #15 and #16 closed (#632)

### Site and features

- Site (#508): an overview as the first screen, and the force layout stored at build time (#655)
- Countries (#479): Australia and Panama; force-layout limit raised to 1,100 (#654)
- Site: hover card inside a landmark (axe), contrast checks for it, and a status-line hint (#648)
- Hover card: an entity's core information on hover and focus (#640) (#642)
- Scale check at 194 countries: a Find a country box and the findings (#508) (#628)

### Data

- Countries (#480): Côte d'Ivoire; re-check (#502): NL-BRO (#663)
- Regions (#541): the Nordic Council of Ministers and its 2025-2030 digitalisation programme (#665)
- Countries (#477): Costa Rica and Burkina Faso (#662)
- Countries (#478, #483): Zimbabwe and Cameroon (#661)
- Countries (#481, #483): Ghana and Colombia (#660)
- Countries (#482, #483): China and Tanzania (#659)
- Countries (#481, #482, #483): Brazil, Japan and Malaysia (#657)
- Countries (#478): New Zealand, Peru, Ecuador and Trinidad and Tobago (#656)
- Countries (#475, #476): Nigeria and Pakistan, from official sites (#653)
- Countries (#474, #476): Vanuatu, Barbados, Seychelles and Bolivia, each from an official page (#652)
- Housekeeping and #450: tag Poland's NIS2 act with its six added sectors; docs counts (#651)
- Re-check (#502): PL-KSC was signed with a Constitutional Tribunal referral; the Spanish AI bill's stage (#650)
- UK (#459): BS 10012, the British Standard for personal information management, withdrawn in April 2026 (#647)
- Regions (#541-#543): the Union for the Mediterranean's digital declaration and the CIS Assembly's model code (#638)
- Regions (#542, #543): CEFTA's digital decisions and the Eurasian Economic Union's e-signature rules (#636)

### Tooling

- Release review (#498): count from the previous preparation, not its tag; one line for housekeeping (#631)
- CI speed: one list of checks, shared builds in the tests, cancel superseded PR runs (#629)
- Load time: measure it, set a budget, guard the file sizes (#507) (#627)
- LinkedIn workflow: read the data release without PyYAML (#624)

### Documentation

- Housekeeping: run-history closed, roadmap and build-output docs current (#664)
- Roadmap: the world-map decision is #645 (2026.12); #508 waits on it (#646)
- Board token variables set: record it and close #496's plan (#644)
- Roadmap: add the hover card (#640) to the 2026.11 plan (#641)
- Housekeeping: close the open run-history entries; map row #246 (#639)
- Housekeeping: close the open run-history entries, correct the regions count, map rows #244 and #245 (#637)
- Housekeeping and a docs check: README tree, roadmap plan, workflows page, test commands and statuses brought up to date (#634)
- Housekeeping: close the #507, #508 and CI-speed entries; record the world-map decision (#630)
- Housekeeping: release 2026.10.3, the LinkedIn fix and the late schedule (#625)

### Housekeeping

- 3 pull requests that only record progress in the repository's own files (#649, #643, #626)

### Roadmap items completed

- Hover card: show an entity's core information when the pointer rests on it (#640)
- EU institutions: the Directorates-General and the legislative-adoption step (#509)
- Load time on slow networks: the size of graph.json and details.json (#507)
- Review the release cadence and the changelog after the first three data releases (#498)
- Plan for the PROJECT_TOKEN expiring: rotation steps and a visible failure (#496)

## Data release 2026.10.3 — 2026-10-12

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 855 entities (+110), 1,704 typed relationships (+128), 89 countries (+31).

### Highlights

- Coverage grows from 58 to 89 countries, each added from official sources; what could not be read is recorded openly.
- The site is more accessible: an accessibility statement, a barrier-report form, a working "Skip to content" link and contrast fixes.

### Schema

- Netherlands registers (#458, #536): decisions, NL-AWR, NL-DEFENSIE (#609)
- Germany (#535): RegMoG register count traced to the § 91a register; KoSIT and BundID decided (#608)
- Types (#499): one rule for records that fit two types, and a decision for each (#604)
- Scope edges (#461): marked in the graph, counted, and hideable on the site (#601)
- Owner decisions: decline a code field (#449), membership dates follow the Union's list (#533) (#594)
- Consistency decisions (#461): GDPR authority edge, own-country applies-in, unknown domains held by a test (#593)

### Site and features

- Country group 3 (#472): Canada, Sri Lanka, Gabon, São Tomé and Príncipe, The Gambia, Malawi (#615)
- Accessibility audit (#497): contrast and target-size fixes, the report, an updated statement (#590)
- Add ACCESSIBILITY.md and an accessibility-barrier form; make "Skip to content" skip to the visible main area (#532)
- Site: a mistyped or truncated address no longer reports "graph could not be loaded"; source links accept only http(s) (#523)

### Data

- Country group 7 (#476): Jamaica (#621)
- Statistics bodies (#459), third pass: Sweden's ROS and Germany's Statistischer Beirat (#620)
- Country group 6 (#475): United Arab Emirates and Singapore (#619)
- Country group 5 (#474): add Kyrgyzstan (#618)
- Country group 5 (#474): South Africa and Republic of Korea (#617)
- Country group 4 (#473): Chile, Togo, Ethiopia, Paraguay (#616)
- Country group 2 (#471): eight countries from their own government pages (#614)
- Statistics oversight (#459), second pass: Austria's Statistikrat and Ireland's NSB (#613)
- Statistics oversight bodies (#459): ESGAB, its Decision, and the French ASP (#612)
- Country group 1 (#470): Haiti and Timor-Leste (#611)
- UN and EU links (#537): the AI Act and INSPIRE read in full; the UN-GGIM Europe link found (#607)
- eIDAS (#534): the regulation's own text, and the Wdo answer from the Eerste Kamer dossier (#606)
- Re-check (#502): the Irish cyber bill, and the Spanish organic AI bill now sourced (#602)
- English names (#446): five more, from the bodies' own English pages read on a runner (#600)
- Regions (#540): the Benelux Union and its 2016 Digital Benelux declaration (#599)
- Thin domains (#450): social security, built environment and education (#598)
- Thin domains (#450): seven sectors tagged from the annexes of the German, Belgian and Luxembourg NIS2 acts (#597)
- Thin domains (#450): Austria's Umweltinformationsgesetz (#596)
- Thin domains (#450): environment and finance deepened with four national instruments (#595)
- Country group 1 (#470): anchors and a first sourced slice for Kenya, the Philippines, Uzbekistan, Nepal and Somalia (#591)
- English names for BOSA and data.gov.be, read on a runner (#446) (#587)
- UK: add the Office for Statistics Regulation and OS of Northern Ireland (#459); EU-EIDAS2 amends EU-EIDAS (#527) (#570)
- Roadmap 2026.11: Node 24 actions, one shared set of checks for PRs and deploys, succession links, data-correction form (#531)
- Validation: fix a crash on an impossible date and close seven gaps found by injecting defects (#524)

### Tooling

- Optimisations: count updater with a CI check, stale row-reference warning, page text in the reader's log, a split unresolved table (#605)
- Tests: parse the entity files once per run in test_build_graph.py (82 s to 42 s) (#592)
- Draft issue: remind the owner to post on the LinkedIn Page by hand (#589)
- Browser suite: repair tools/test_ui.mjs and run it in CI as a separate job (#526) (#584)
- Validators: an unknown country, successor or previous_version now fails run_all.py (#528) (#585)
- Board token watch: expiry warning, failure on a missing or expired token, one issue (#496) (#583)
- Read pages on a runner: a workflow and tool for hosts only a runner can read (#446, #495) (#582)
- Probe results (#495): which blocked hosts a runner can read; same-text shell detection (#581)
- Host probe: which hard-to-read sources can a GitHub runner read (#495) (#579)
- LinkedIn workflow: show the text on the run's summary page (#577)
- LinkedIn: the posting tool and the approval-gated workflow (#515) (#576)
- LinkedIn auth: paste mode for Codespaces (#515) (#575)
- LinkedIn: the authorisation script, tested, with run instructions (#515) (#574)
- Actions: Bump the actions group across 1 directory with 2 updates (#569)
- Validation: Update pyyaml requirement from >=6.0 to >=6.0.3 in /validation in the validation-dependencies group (#568)
- Add Dependabot for Actions and the validation dependency, and a pull request template (#567)
- Release PR: start the required validate check on the release branch (#566)
- Branching: remove the autonomous-agent workflow, move the per-PR log out of state.yaml, document the branch and merge rules (#564)
- Release changelog: file metadata/rank-basis.md under Data, not Schema (#521)
- LinkedIn draft: list Site, Data and Schema changes only, and use a Highlights section when there is one (#519)

### Documentation

- Drafts for the LinkedIn Page: an introduction post and the latest release (#588)
- LinkedIn: record the decision for the own developer app (#515) (#572)
- Plans for the PROJECT_TOKEN expiry (#496) and the LinkedIn developer app (#515) (#562)
- Housekeeping and the release plan: record #530 to #532, and a month-by-month table in docs/roadmap.md (#538)

### Housekeeping

- English names, fifth pass (#446): no new names; rule for the long tail (#610)
- Re-checks (#501, #502): what a runner read of twelve standards-body pages and a round of searches did and did not settle (#603)
- Operating model: turn on auto-merge on each pull request that does not need the owner's word (#586)
- Operating model: record the owner's standing permission to merge own PRs when CI is green (#580)
- Housekeeping: record #571 and #572 as merged (#573)
- Housekeeping: record #567, #568, #569 and #570 as merged (#571)
- Housekeeping: record #538 and #562 as merged (#563)
- Housekeeping: record #525 and the four roadmap issues from the checks audit (#526-#529) (#530)
- Housekeeping: record #522, #523 and #524 and the site QA and checks audit in state.yaml and run-history (#525)
- Housekeeping: record #520 and #521 in state.yaml and run-history (#522)
- Housekeeping: record #516, #517 and #519 and the 2026.10.2 release in state.yaml and run-history (#520)

### Roadmap items completed

- EU and UN links that have never been sourced: INSPIRE and UN-GGIM, the AI Act and the UNESCO recommendation (#537)
- Netherlands: the base registries' remaining edges (vehicle register and the GDPR, the Besluit/Regeling layer, Defence) (#536)
- The eIDAS cluster: the regulation's own text, and whether the Dutch Wdo transposes it (#534)
- Decide the date the six founding EU members are keyed on (1957 signature or 1958 entry into force) (#533)
- Make the deploy workflow run the same checks as the pull-request workflow (#529)
- Move the three generator-only checks into the validators so both say the same thing (#528)
- Two successors that do not link back: add the reverse link, or a check that notices (#527)
- Repair the browser test suite (tools/test_ui.mjs) and run a smoke version of it in CI (#526)
- Post new data releases to LinkedIn automatically, after the owner approves (needs a LinkedIn app) (#515)
- Decide the type of records that fit two types (Dutch frameworks and platforms, SEMIC, DSSC, UN-CES, JTC 1) (#499)
- Read the blocked sources: run re-verification on GitHub's own runners (#495)
- A "data correction" issue template for readers who find a wrong claim (#494)
- Move the GitHub Actions to versions that run on Node 24 (#493)
- Consistency checks: GDPR supervisory authorities, applies-in to one's own country, domain facets, anchor edges (#461)
- Netherlands: how to model authentic data, municipalities and registers (#458)
- Close the remaining gaps in the constitutional-rank designations (#449)

## Data release 2026.10.2 — 2026-10-08

**Schema 1.0.0** (unchanged)

In the Atlas at this release: 745 entities (+5), 1,576 typed relationships (+11), 58 countries (+0).

### Site and features

- List view: download the rows on screen as CSV (#456)
- Explorer: stop animating the rings out from the origin (no more invalid-endpoint warnings) (#455)

### Data

- Record what the fetch tool and curl can and cannot read (EUR-Lex, Légifrance and others) (#466)
- Rank basis: close the Portuguese and UK gaps, leave the IT-CAD form question for you (#465)
- UK: the Gas and Electricity Markets Authority, Civil Aviation Authority and Drinking Water Quality Regulator for Scotland as NIS competent authorities (roadmap #459) (#491)
- France: FR-LRN implements-requirement-from the Open Data Directive (EUR-Lex register); EuroGeographics related-to INSPIRE (roadmap #460) (#490)
- English names: 26 more name_en values from the bodies' own English sites and official translations (roadmap #446) (#486)
- Docs sweep: correct README, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY and countries/README (#484)
- UK: the Information Commission succeeds the ICO (30 Sep 2026); add the Re-use of PSI Regulations 2015; GOV.UK sources for DCMS and DSIT (#468)

### Tooling

- Releases: open an issue with a LinkedIn post draft when a release is published (#514)
- Roadmap board: a workflow that keeps the Project board in step with the roadmap issues (#488)

### Documentation

- Roadmap: link the public Project board; record #467 and #468 (#469)
- Roadmap docs: exact steps for setting up the Project board; record why the agent cannot (#464)

### Housekeeping

- Housekeeping: record #492 and #514, the longer-term roadmap and the LinkedIn draft in state.yaml and run-history (#516)
- Housekeeping: record #489, #490 and #491 in state.yaml and run-history (#492)
- Housekeeping: record #487 and #488 and the first board sync in state.yaml and run-history (#489)
- Housekeeping: record #485 and #486 in state.yaml and run-history (#487)
- Housekeeping: record #469 and #484 in state.yaml and run-history (#485)
- Housekeeping: record #463-466 in state.yaml and run-history (#467)
- Housekeeping: record #454, #455, #456 and #462 in state.yaml and run-history (#463)
- Reconcile progress/backlog.md: 39 items done or superseded, 30 open items pointed to roadmap issues #457-461 (#462)
- Housekeeping: record #441, #442 and the first release (#453) in state.yaml and run-history (#454)

### Roadmap items completed

- Reconcile progress/backlog.md with the current state of the Atlas (#448)
- Explorer logs "edge has invalid endpoints" warnings when the depth changes (#447)
- CSV export of the List view (#445)
- Set up the roadmap Project board (#444)
- Review and merge the first release pull request (#443)

## Data release 2026.10.1 — 2026-10-06

**Schema 1.0.0**

In the Atlas at this release: 740 entities, 1,565 typed relationships, 58 countries.

This is the first tagged release. The changes before it are not listed here: they are in the git history (`git log`) and, from 2026-09-26, in `.agent/run-history/`. Schema changes before versioning are listed in `metadata/versioning.md`.

<!-- releases:end -->
