# Changelog

What changed in each release of the Atlas. Entries are written by
`tools/release.py` into a release pull request (see
[`metadata/versioning.md`](metadata/versioning.md)); the newest is first. The
Atlas has two version numbers: a **schema version** (SemVer) for the data model
and a dated **data release** (`YYYY.MM.N`) for each snapshot.

<!-- releases:start -->

## Data release 2027.01.1 — 2027-01-01

**Schema 1.3.0** (changed from 1.0.0)

In the Atlas at this release: 2,187 entities (+741), 4,760 typed relationships (+1,969), 204 countries (+9).

### Schema

- Start dates: an unknown entry into force is left empty; rules aligned (#775) (#1242)
- Taiwan anchor under the owner's own-law rule (#1091) (#1172)
- Domains as a SKOS scheme with EuroVoc matches; DCAT and PROV decisions (#1113) (#1159)
- Official identifiers: CELEX and ELI for 66 EU acts, ISO 3166 for countries (schema 1.3.0, part of #1112) (#1142)
- Vocabulary: close matches to ELI, ORG and DCMI Terms (#1113) (#1137)
- AIIB and its Policy on Personal Data Privacy; scope rule widened (row 168, #511) (#1036)
- EBRD and its Life in Transition Survey (row 168, #511) (#1035)
- European Investment Bank and EIB open data (#511) (#1011)
- Asian Development Bank and its Key Indicators series (#511) (#1009)
- Catena-X: applies in China, from its own release (#500) (#1007)
- Vocabulary decisions: subject-to (schema 1.2.0), rules for succession, statuses and names; no 2.0 (#457, #506, #513) (#1003)
- Council of Europe: all 46 member States as member-of (#539) (#996)
- EU and UN memberships use member-of too (#539) (#988)
- New anchor XS: the Sahrawi Arab Democratic Republic, member of the African Union (#539) (#987)
- New relationship type member-of: 239 bloc memberships moved to the countries (schema 1.1.0, #539) (#986)
- Ontology: regional layer is blocs only; UN regional commissions under #511 (owner decisions) (#967)

### Site and features

- Make the small text of the interactive Atlas larger (#1290) (#1292)
- Site: first view from a small opening file, and room for more entities (#1280)
- Site: load details.json only when it is needed (#1207) (#1278)
- Google Search Console verification file (#1173)
- Strict Content Security Policy for the site and static pages (#1157)
- Timeline in the detail panel; completes the time view (#1105) (#1151)
- In force on a date: filter the Atlas by date (part of #1105) (#1150)
- Countries view: up to four country profiles side by side (#1104) (#1141)
- Retired IDs keep answering: register, check, notices (#1110) (#1136)
- What's new: added dates, date columns, an Atom feed, data-as-of (#1101) (#1134)
- Citable, downloadable releases: CITATION.cff, CSV exports, release files (#1102) (#1133)
- A static page per entity, sitemap.xml and robots.txt (#1103) (#1132)
- Publish the atlas: vocabulary at its namespace (#1109) (#1131)
- Per-entity files: research notes in the panel, details.json 836 → 239 KB (#1100) (#1129)
- Phone layout: fold the footer to one line (#1099) (#1121)
- Search: every word, no accents, beyond the name (#1098) (#1120)
- Licence, build commit and source dates in every published file (#1107) (#1119)
- data.europa.eu: Turtle copy of the DCAT-AP description and the harvesting request prepared (#1117)
- DCAT-AP 3.0.1 description of the Atlas, validated in CI (#1111) (#1115)
- New entity: the Digital Europe Programme Regulation (#1074)
- Accessibility: emulated manual pass, eight fixes, 11 new browser checks (#497) (#1047)
- Publish the Atlas as JSON-LD (site/atlas.jsonld) (#512) (#1006)
- Accessibility audit, second pass: label fix, faint lines at 3:1 when shown alone (#497) (#1004)
- Open a country's entities in place from the overview (#508) (#958)
- Group countries by UN region in the Country filter and the Compare view (#508) (#957)

### Data

- Access to information: law texts read in a desktop session, and the Bahamas' start notices (#1093) (#1297)
- Access to information: Greece and the Faroe Islands, and open points settled (#1093) (#1296)
- Access to information: the Philippines, Namibia and Qatar's supervisor (#1093) (#1295)
- Access-to-information laws of fourteen more countries, and a list of those without one (#1093) (#1294)
- Access-to-information laws of twelve more countries (#1093) (#1293)
- Data laws of eleven more countries (#1263) (#1287)
- Housekeeping: December's new laws, wrong statuses and old figures (#1285)
- UN-WHO: quote WHO in its own words (#1284)
- Viet Nam and Belarus: data laws read in the official texts (#1095, #1263) (#1283)
- Statistics laws of twelve more countries and eight statistics offices (#1094) (#1282)
- Access-to-information laws of twelve more countries (#1093) (#1281)
- Germany's intelligence reform recorded on its two oversight bodies (#1096) (#1279)
- Re-verification, fourth pass: Denmark's merged data agency and 12 more entries (#1096) (#1277)
- Re-verification, third pass: 14 entries, and the checker reads older encodings (#1096) (#1276)
- Re-verification: Belgium's KSZ gets Data Governance Act roles, and the checker reads EU acts (#1096) (#1275)
- Re-verification: quotes in the pages' own words, and corrections to DMARC, DCAT-AP-NL, the AI Act and Chile (#1096) (#1274)
- Data governance laws of Africa, the Middle East, Armenia and Vanuatu (#1263) (#1271)
- Data governance laws of the Baltics, the Balkans, Latin America and others (#1263) (#1270)
- Data governance laws outside the EU: China, Latin America, Albania, Rwanda and others (#1263) (#1269)
- Data governance laws of Denmark, Hungary, Italy, Luxembourg, Malta and Spain (#1263) (#1268)
- Eleven national data governance and Data Act laws (#1263) (#1267)
- Monthly legal status check covers national laws in 13 countries (#1266)
- Viet Nam's Law on Data and Malaysia's Data Sharing Act; roadmap #1263 (#1265)
- National laws checked for replacements: Oman and Spain updated, Indonesia's One Data law added (#1262)
- Kazakhstan's law on artificial intelligence; two notes corrected (#1261)
- New digital and cybersecurity laws: Kazakhstan, Senegal, Armenia (#1260)
- Kyrgyzstan's Digital Code replaces its 2008 data law; Slovakia, Israel and Viet Nam read further (#1259)
- Data protection: Tajikistan's law, DR Congo's Digital Code, Papua New Guinea's draft bill (#1258)
- Zambia's data protection office, and Kenya, New Zealand and Canada read further (#1095) (#1257)
- Data protection laws of Zambia, Nicaragua and the Bahamas (#1095) (#1256)
- Four more data protection texts read, and where today's laws are published (#1095) (#1255)
- Madagascar's data protection commission, and five more laws read in full text (#1095) (#1254)
- Eleven more data protection laws read in full text (#1095) (#1253)
- Twenty-three data protection laws read in full text (#1095) (#1252)
- Statistics laws and offices of eight more countries (#1094) (#1251)
- Statistics laws of 32 countries and 34 statistics offices (#1094) (#1250)
- Eight information commissions and ombudsmen confirmed as active (#1093) (#1249)
- Access-to-information laws of Albania, Chile and Fiji (#1093) (#1248)
- Access-to-information laws of five more countries (#1093) (#1247)
- Access-to-information laws of 17 more countries (#1093) (#1246)
- Access-to-information laws of 40 countries (#1093) (#1245)
- Start dates: the 47 flagged laws checked, 20 corrected from official sources (#775) (#1243)
- Moldova, North Macedonia and Rwanda read further; Morocco's start date restored (#1095) (#1241)
- Georgia's data protection authority corrected; six laws read further; two start dates fixed (#1095) (#1240)
- Data protection laws of Egypt, Malawi, Lebanon and Niger, from official pages (#1095) (#1239)
- Start dates corrected to entry into force for 20 laws; Poland and Portugal on official texts (#1095) (#1238)
- Thirteen data protection laws read in an official text; dates and statuses corrected (#1095) (#1237)
- Data protection authorities of Bangladesh, Viet Nam, Mongolia, Congo, China and Uzbekistan (#1095) (#1236)
- Liberia's data protection act, five authorities, and authorities missing from the country profiles (#1095) (#1235)
- Data protection laws for eight more countries; EU and EEA layer done except Lithuania (#1095) (#1234)
- Data protection laws for six more countries; four EU and EEA authorities linked to their law (#1095) (#1233)
- Data protection laws for 15 more countries (#1095) (#1232)
- Data protection laws for nine more countries and territories; open-question counts fixed (#1095) (#1231)
- Legal status check: report newer consolidated texts of EU acts (#1230)
- Laws read as first published: compared with the text in force and corrected (#1229)
- Finnish acts re-read in their current text; Finlex version note corrected (#1228)
- Norwegian health registry, patient records and population register acts (#1227)
- Core data laws: Swedish Open Data Act, Finnish Information Management Act, three Spanish acts (#1226)
- UK and Irish data acts: Digital Economy Act 2017, Automated Vehicles Act 2024, Data Sharing and Governance Act 2019, Health Information Act 2026 (#1225)
- Thin domains: machinery, medical devices, university, ethical review and client data acts (#1224)
- Thin domains: water, food, postal and research acts (ES, FI, SE, EU) (#1223)
- Thin domains: Finnish transport and chemicals acts, Swedish chemical products ordinance (#1222)
- Thin domains (C9): Korea's social security information system act and Finland's space register act (#1221)
- Thin domains (C9): Korea's education information disclosure act and Argentina's patients' rights law (#1220)
- Thin domains (C9): Japan's medical information act (Act No. 28 of 2017) (#1219)
- Thin domains (C9): Electricity Directive data provisions in Croatia (NN 111/2021) and Ireland (S.I. 37/2022) (#1218)
- Thin domains (C9): UK consistent identifiers (2015 Act) and Poland's central energy market information system (2021) (#1217)
- Thin domains (C9): Ireland's Health Identifiers Act 2014 and England's pupil information regulations 2013 (#1216)
- Thin domains (C9): Spain's clinical-record law and building energy register decree; Austria's Health Telematics Act (ELGA) (#1215)
- Thin domains (C9): five Finnish and Swedish data laws (incomes register, education records, built environment, energy declarations, patient data) (#1214)
- Thin domains (C9), batch 2: cross-border healthcare, FSDN, AMLR, AMLA and CBAM (#1213)
- Thin domains (C9): nine EU data instruments in energy, buildings, space, social security, mobility, environment and water (#1212)
- Uzbekistan's statistics law; readable legal databases noted (#1094) (#1195)
- Statistics laws and offices for Taiwan, Argentina and Bangladesh (#1094) (#1194)
- Statistics laws and offices for Uruguay, Colombia and Japan (#1094) (#1193)
- Statistics laws and offices for Latvia and Croatia (#1094) (#1191)
- Replace the country anchors' blocked sources with official readable ones; re-date 36 (part of #1096) (#1188)
- Seventh re-verification batch: 12 entities (part of #1096) (#1187)
- Re-verify DE-BSI (part of #1096) (#1186)
- Sixth re-verification batch: 16 entities without quotes (part of #1096) (#1185)
- Fifth re-verification batch: 59 September entities (part of #1096) (#1183)
- Fourth re-verification batch; Danish Health Data Authority to Digital Sundhed Danmark (part of #1096) (#1182)
- Third re-verification batch; quote check no longer trips on script captcha settings (part of #1096) (#1181)
- Second re-verification batch: 12 entities (part of #1096) (#1178)
- First re-verification batch (part of #1096) (#1177)
- Age rule: exempt source-less domain nodes; re-check DOMAIN-NATIONAL-SECURITY (part of #1096) (#1176)
- Algeria's data protection law and authority; Romania's GDPR law; Countries view counts a DPA's governing law (#1175)
- Kosovo's and Oman's data protection laws (part of #1095) (#1174)
- Japan's access-to-information law (part of #1093) (#1171)
- Latvia's cybersecurity law and NCSC; Japan's statistics and cybersecurity acts (#1170)
- Brazil's IBGE law and IBGE; Croatia's Cybersecurity Act and SOA (#1169)
- Cyber layer for Canada, Australia, Korea and Denmark (#1168)
- Malta's NIS 2 order and CIP Department; Mexico's data protection authority (#1167)
- Sweden's Cybersecurity Ordinance and FRA; Italy's statistics decree (#1166)
- Austria's NISG 2026 and US CISA, with their authorities (#1165)
- Cybersecurity laws of seven countries, with the NIS links their texts state (#1164)
- Greece's statistics law and ELSTAT; session notes (part of #1094) (#1163)
- Access-to-information laws of Malta and Slovakia (part of #1093) (#1162)
- Ukraine's Law on Access to Public Information; re-check of blocked legal sites (part of #1093) (#1161)
- Data protection laws of Georgia, Ukraine and Mauritius (part of #1095) (#1160)
- National ELIs for 42 laws in eight countries (part of #1112) (#1158)
- Indonesia's statistics law and BPS; session notes (part of #1094) (#1156)
- Statistics acts and offices of Malta and Slovakia (part of #1094) (#1155)
- Italy's transparency and civic access decree (part of #1093) (#1154)
- Korea's Ministry of Data and Statistics; session notes (part of #1094) (#1153)
- US Census Bureau and Title 13 (part of #1094) (#1152)
- Statistics laws of Luxembourg and Denmark (part of #1094) (#1149)
- Statistics laws of eight European countries, linked to their offices (part of #1094) (#1148)
- Access-to-information laws of Switzerland and Luxembourg (part of #1093) (#1147)
- Norway's Freedom of Information Act (part of #1093) (#1146)
- Austria's Freedom of Information Act; session notes (part of #1093) (#1145)
- Access-to-information acts of Finland, Sweden and Denmark (part of #1093) (#1144)
- Access-to-information laws of the UK, Ireland, Spain and Poland (part of #1093) (#1143)
- Saudi Arabia's Personal Data Protection Law (#1089) (#1125)
- Indonesia's personal data protection law (#1089) (#1124)
- Türkiye's data protection law and authority (#1089); BfDI linked to the BDSG (#1088) (#1123)
- Six EU data protection authorities linked to the laws that designate them (#1088) (#1122)
- National GDPR laws: Finland, Denmark, Sweden, Austria, Italy (#1086)
- United States: FOIA, Privacy Act, Paperwork Reduction Act, FISMA (#1085)
- Brazil: LAI, Marco Civil, Digital Government Act and the new Data Governance Policy decree (#1084)
- Mexico: 2025 data protection and transparency laws, 2012 e-signature law (#1083)
- Australia: eight Commonwealth data laws and the ABS (#1082)
- EU large-scale IT systems: six founding Regulations linked to eu-LISA (#1081)
- India: RTI Act and CIC, IT Act, Collection of Statistics Act, Aadhaar Act and UIDAI (#1080)
- South Africa: PAIA, Statistics Act and Statistics South Africa (#1079)
- Canada: Access to Information Act, Information Commissioner, Statistics Act, Statistics Canada (#1078)
- Three EU instruments: cybersecurity at EU institutions, Ecodesign (digital product passport), Batteries (battery passport) (#1077)
- Korea: six more data laws (network, location, cloud, spatial data, records, resident registration) (#1076)
- New entity: eu-LISA; candidates C15 (Taiwan) and C16 (Singapore PDPA) (#1073)
- Three EU instruments: e-Evidence Regulation, interoperability of EU information systems, Platform Work Directive (#1072)
- Three EU instruments: Cyber Solidarity Act, PNR Directive, Political Advertising Regulation (#1071)
- Latvia: Personal Data Processing Law and Data State Inspectorate (#1070)
- Korea: Credit Information Act, critical information infrastructure act, Intelligent Informatization Act (#1069)
- Korea: AI Basic Act, Data Industry Act, E-Government Act and Statistics Act (#1068)
- Korea: PIPA to its 2026 text; new entity for the Public Data Act (#1067)
- New entity: Korea's Personal Information Protection Act (#1066)
- New entity: the EU KIDS Act proposal (candidate C11) (#1065)
- Côte d'Ivoire's 2013 data laws read by OCR: no own entry-into-force date (row 291) (#1063)
- Mauritania's telecom law read by OCR; OCR and script-bundle tips in the research policy (#1062)
- Somalia's Data Protection Act read in full from the Authority's English text (#1061)
- The Malabo Convention read in full by OCR (row 259) (#1060)
- New entity: the UAE's electronic transactions and trust services law (row 281) (#1059)
- English names for five bodies from their own English pages (row 233) (#1058)
- APEC's AIDER dated by the 2017 Leaders' Declaration; GCC re-check (rows 263, 266) (#1057)
- New entity: Spain's Digital Health Strategy of the SNS (row 272) (#1056)
- New entities: the UK's National Data Guardian and its 2018 Act (row 272) (#1055)
- New entity: Italy's statistics-quality commission COGIS (research queue Q1) (#1054)
- New entity: the FAIR Guiding Principles, with eight sourced edges; unresolved.md long cells moved (#1053)
- Re-checks: PL-KSC Tribunal case K 19/26, CH-BGEID, DPRK (#502, #473) (#1042)
- ITU Data Protection and Privacy Policy (2023), implementing the UN Principles (#1040)
- UN Personal Data Protection and Privacy Principles (2018); EU institutions' data protection regulation 2018/1725 (#1038)
- World Bank Group Policy on Personal Data Privacy (row 168, #511) (#1037)
- Lower Saxony: Dataport (tax administration) and IT.Niedersachsen (row 243 closed); EAEU portal re-check (#1034)
- 2026 APEC Digital and AI Ministerial Statement (row 263) (#1030)
- Pacific Digital and AI Technology Principles endorsed by Forum Leaders 2026 (row 270); CEFTA re-check (row 244) (#1029)
- MERCOSUR e-commerce agreement in force for Brazil (row 255); USMCA joint review outcome and 2036 term (row 254) (#1028)
- Ireland's AI Act 2026 and Oifig IS na hÉireann; NIS2 bill still not introduced (row 117) (#1026)
- Anchors for the Faroe Islands, Guernsey, Isle of Man and Jersey, with their adequacy decisions (row 282 closed) (#1025)
- IGAD regional health data sharing and protection framework (row 274); COMESA model law re-checked (row 267) (#1024)
- Korea adequacy review (row 282); ECOWAS revised data protection Act adopted 19 July 2026 (row 260) (#1023)
- Nordic Council membership edges; UK CES participation on UKSA only (row 280 closed) (#1022)
- Nordic Council and its 2023 International Strategy (row 230 closed); row 12 declined (#1021)
- Malta DPA's Gazette date (row 291); HIPCAR adoption not stated in two acts (row 264) (#1020)
- DAT Act sunset as end_date; country-group rows brought up to date (#1019)
- India's DPDP Act, Rules and Board in force from 13 November 2025 (row 236); UK CES seat narrowed (row 280) (#1018)
- Ley 40/2015 references the ENI and ENS (row 92 closed); row 273 declined (#1017)
- Health-data legal bases: Spain's Oficina del Dato in RD 718/2024; Poland's 2011 health information system act (row 272) (#1016)
- First review reports for the Japan and EU-US adequacy decisions (row 282) (#1015)
- Adequacy decision for the European Patent Organisation; Brazil decision's OJ date (row 282) (#1014)
- Unresolved rows: BOE confirms no DCAT-AP-ES resolution yet; BRO's English name (#1013)
- Unresolved rows: GEMA is Ofgem's board; two rows declined, two narrowed (#1012)
- ADB: opening date and 66 members (#511) (#1010)
- Swiss e-ID: re-checked, still planned (#502) (#1008)
- New anchors: Cook Islands and Niue, members of the PIF and the SPC (#539) (#1002)
- Holy See: UN observer State (participates-in UN) (#1001)
- EAC: all eight Partner States (#539) (#1000)
- APEC: 19 member economies; Timor-Leste in ASEAN (#539) (#999)
- Pacific Alliance: four members as member-of, from its own page (#539) (#998)
- EFTA: its four Member States (#539) (#997)
- New anchor PS: the State of Palestine, member of the OIC and the UfM (#539) (#995)
- OIC: 56 of 57 Member States (#539) (#994)
- Union for the Mediterranean: 42 of 43 Member States (#539) (#993)
- ECCAS: eleven Member States (#539) (#992)
- First entities for Cuba and Iran: their statistics offices, from the UNSD list (#451) (#991)
- UN regional commissions: ESCAP (with its data governance framework) and ECA (#511) (#990)
- UN membership for all 193 Member States (member-of UN with admission dates) (#989)
- EAEU and EEC: Kazakhstan linked, all five Member States (#539) (#984)
- Pacific Islands Forum and Pacific Community: nine more members each (#539) (#983)
- African Union (54 of 55) and CEMAC (6) Member States linked (#539) (#982)
- IGAD, OECS and BIMSTEC: Member States linked (#539) (#981)
- CARICOM: fourteen of fifteen Member States linked (row #257, #539) (#980)
- Andean Community Decisions 897 (telecom users' data rights) and 969 (statistics programme) (row #265, #539) (#979)
- ASEAN: founding date and all ten Member States linked (row #261, #539) (#978)
- ECOWAS: Burkina Faso, Mali and Niger as former members (to 29 January 2025) (#539) (#977)
- SADC and ECOWAS: Member States linked from their own pages (#539) (#976)
- COMESA: 21 Member States linked (row #267, #539) (#975)
- OECS Revised Treaty: in force 21 January 2011, six Member States linked (row #258, #539) (#974)
- Malabo Convention: DR Congo and Zambia linked; all twenty depositing States (row #259, #539) (#973)
- ASEAN Model Contractual Clauses and Data Management Framework (row #261, #539) (#972)
- Global CBPR Framework (2023) and the 2027 requirements update (row #263, #539) (#970)
- SCO: ten members linked and the 2026 data-centres and AI concept (row #269, #539) (#969)
- MERCOSUR e-commerce agreement: Brazil's Legislative Decree 265/2025 (row #255, #539) (#968)
- Pacific Community Strategic Plan 2022-2031 read (row #275, #539) (#966)
- OIC Charter read: Dakar 2008, no data provision (row #277, #539) (#965)
- BIMSTEC Charter in force 20 May 2024 per the Sixth Summit Declaration (row #276, #539) (#964)
- IGAD: 2023 Treaty in force per the Secretariat's notice (row #274, #539) (#963)
- Pacific Islands Forum: 2050 Strategy PDF and the Lagatoi Declaration read (row #270, #539) (#962)
- SADC data protection model law: revision tendered 2021-22, no result yet (row #262, #539) (#961)
- CEMAC users' rights directive: number and date from the signed copy (row #268, #539) (#959)
- First sourced entities for Yemen: the Central Bank and the Central Bank Law of 2000 (#451) (#954)

### Tooling

- Drop the roadmap board and its token (#1264) (#1298)
- Make the generated pages accessible and add a page for unknown addresses (#1290) (#1291)
- Remove LinkedIn posting: dalust.me is the only repository that posts (#1288)
- Switch off the scheduled LinkedIn idea posts (#1286)
- LinkedIn: posts about the data world, release posts at most every three months, a content agent (#1273)
- Headline counts change only in the release pull request (#1206) (#1272)
- Actions: Bump the actions group across 1 directory with 3 updates (#1211)
- Validation: Update pyyaml requirement from >=6.0.4 to >=6.0.5 in /validation in the validation-dependencies group (#1210)
- Browser tests: stop waiting 30 s per axe view for a card that isn't there (#1204) (#1209)
- CI: browser-test halves on separate runners; no repeat on main, nightly full run (#1204, #1205) (#1208)
- LinkedIn idea posts skip Dutch public holidays (#1190)
- Fix CodeQL alert: parse page text with HTMLParser in the quote check (#1180)
- Add the quote check for re-verification (part of #1096) (#1179)
- Actions: Bump the actions group across 1 directory with 2 updates (#1140)
- Validation: Update pyshacl requirement from >=0.40 to >=0.40.2 in /validation in the validation-dependencies group (#1139)
- Monthly check of official legal status against the Atlas (#1092) (#1135)
- Automated FAIR assessment, baseline 18/24, monthly check (#1108) (#1126)
- DCAT-AP: fix the one violation the EU validator found; record its results (#1116)
- Run axe-core in the browser CI job (#497) (#1005)
- Browser tests: stop serialising the graph in tapNode (fixes 'Target crashed') (#971)
- Pin every action by commit with its version (#773) (#956)

### Documentation

- Move the LinkedIn post ideas out of the Atlas and update the session instructions (#1289)
- Roadmap: MCP server plan as issues #1196-#1202 (not started) (#1203)
- Close roadmap #1088, #1089, #1111 and #1112 (owner's decisions) (#1192)
- LinkedIn posts 7-10 to December figures; held Christmas Eve post 67 (#1189)
- Re-verification worklist for what is left (part of #1096) (#1184)
- Roadmap and agent notes after the second session of 2026-12-13 (#1138)
- Housekeeping: allowlist, unresolved rows #296-#297, roadmap and notes (#1130)
- Load budget at 1,585 entities: details.json limit at ~1,830; next step chosen (#1090) (#1127)
- FAIR scan: docs/fair-scan-2026-12.md and seven roadmap items (#1107–#1113) (#1114)
- Roadmap: eight platform improvements (#1098–#1105) (#1106)
- Roadmap: nine new items (#1088–#1096) (#1097)
- End-of-session state and current-task notes (#1064)
- Close the real-visitors item (#452); accessibility docs updated (#1050)
- Close the country groups (#451); the DPRK waits on a readable source (row 239) (#1049)
- Fold the 2027 re-check passes into unresolved rows; close #500, #502-#505, #511, #539, #473 (#1046)
- Candidate C13: EHDS data quality and utility label (Article 78; draft implementing act open for feedback) (#1041)
- Roadmap: record #457, #512 and #513 as done; update the discovery-row map (#1033)

### Housekeeping

- 15 pull requests that only record progress in the repository's own files (#1244, #1128, #1087, #1075, #1052, #1051, #1048, #1045, #1044, #1043, #1039, #1032, #1031, #1027, #985)

### Roadmap items completed

- Site: don't download details.json on every visit (#1207)
- Repo: stop rewriting headline counts in tracked files on every pull request (#1206)
- CI: browser-test each change once (not again on main), plus a nightly full run (#1205)
- CI: run the two browser-test halves on separate runners (#1204)
- FAIR I2/R1.3: map the Atlas vocabulary to ELI, ORG, DCAT, SKOS and PROV (#1113)
- FAIR I3: official external identifiers (CELEX, ELI, ISO 3166) on entities (#1112)
- FAIR F4: DCAT-AP description and registration in dataset catalogues (#1111)
- FAIR I1/I2: publish the atlas: vocabulary at its namespace (now 404) (#1109)
- FAIR: measure with an automated assessment at each release (#1108)
- FAIR R1.1/R1.2: licence, build commit and source dates in every published file (#1107)
- A time view: the Atlas as of a date, and timelines (#1105)
- Country profiles: the standard questions per country, side by side (#1104)
- Indexable entity pages, sitemap.xml and robots.txt (#1103)
- Citable, downloadable data releases: CITATION.cff, release files and a DOI (#1102)
- What's new: recent additions, date columns in the List view, a feed, and how current the data is (#1101)
- Show each entity's research notes and source dates in the detail panel (#1100)
- Phone layout: give the graph and the entity panel the screen (#1099)
- Search: match every word, ignore accents, look beyond the name (#1098)
- Report repeals and replacements from official legal databases (#1092)
- Decide which non-UN places get a country anchor, starting with Taiwan (#1091)
- Load budget at 1,600 entities: re-measure and choose the next step before 2,000 (#1090)
- G20 data protection laws: Indonesia, Saudi Arabia, Türkiye and Russia (#1089)
- EU and EEA data protection layer: the last four national GDPR laws and every authority linked to its law (#1088)
- Workflow hardening: timeouts, pinned actions, shared LinkedIn steps, code scanning (#773)
- Renew the LinkedIn token before it expires on 2026-12-06 (#578)
- Plan the regional layer: 22 UN sub-regions, regional bodies and instruments (#539)
- Review whether a schema 2.0 is needed after the vocabulary decisions (#513)
- Publish the graph in a standard linked-data format with stable identifiers (proposal) (#512)
- UN system and development banks: which bodies belong in the Atlas (#511)
- The site at 200 countries: layout, filters and the Compare view (#508)
- Multilingual names: should `name` carry more than one language? (#506)
- Re-check the instruments that were waiting on events: Q4 2027 (#505)
- Re-check the instruments that were waiting on events: Q3 2027 (#504)
- Re-check the instruments that were waiting on events: Q2 2027 (#503)
- Re-check the instruments that were waiting on events: Q1 2027 (#502)
- European data spaces: how the national initiatives and the EU spaces relate (#500)
- Accessibility audit of the site: keyboard, screen reader, contrast, zoom (#497)
- Next countries, group 06 of 14 (10): Cuba, El Salvador, Indonesia, +7 (#475)
- Next countries, group 05 of 14 (10): Barbados, Bolivia (Plurinational State of), Cambodia, +7 (#474)
- Next countries, group 04 of 14 (10): Chile, Democratic People's Republic of Korea, Dominica, +7 (#473)
- Vocabulary decisions the data keeps running into (partial implementation, unmet obligations, status gaps, succession) (#457)
- Test the site with real visitors and on real devices (#452)
- Plan the next countries: every UN member state has a verified anchor; 1 (the DPRK) still needs a first sourced entity (#451)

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
