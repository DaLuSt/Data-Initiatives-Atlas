---
id: MT-IDPC
type: organisation
name: "Office of the Information and Data Protection Commissioner (Malta)"
alternative_names:
  - "IDPC"
description: >
  Malta's national supervisory authority for data protection, established by article 11 of the Data Protection Act
  (Cap. 586) to perform the duties of supervisory authority under the GDPR. The Commissioner is appointed by the Prime
  Minister on the advice of the Cabinet after consulting the Leader of the Opposition, acts with complete independence
  and has separate legal personality. Listed as Malta's member of the European Data Protection Board, based in Sliema.

level: national
country: MT
region: EU

status: active
organisation_role: regulatory
confidence: medium
coverage: medium
verification: primary-source
start_date: null
end_date: null
last_verified: "2026-11-30"
previous_version: null
successor: null

domains:
  - DOMAIN-GOVERNMENT
organisations: []
related_entities:
  - MT
  - EU-EDPB
  - MT-DATA-PROTECTION-ACT-2018
  - MT-CAP-496
relationships:
  - type: applies-to
    target: MT-CAP-496
    source: fact
    evidence: "Freedom of Information Act (Chapter 496, consolidated), read 2026-12-19 on legislation.mt: article 2 defines 'Commissioner' as 'the Information and Data Protection Commissioner appointed in terms of article 11 of the Data Protection Act'; article 21(1), 'In addition to his duties under the Data Protection Act it shall be the duty of the Commissioner to promote the observance by relevant public authorities of (a) the requirements of this Act; and (b) the provisions of the code of practice issued under article 41.'"
    confidence: high
    valid_from: null
    valid_until: null
  - type: part-of
    target: MT
    source: fact
    evidence: "Scope anchor under metadata/relationship-types.md §2.3. The European Data Protection Board members page (edpb.europa.eu, read directly 2026-11-30) lists, for Malta, 'Office of the Information and Data Protection Commissioner', in Sliema, with the website http://www.idpc.org.mt/."
    confidence: high
    valid_from: null
    valid_until: null
  - type: participates-in
    target: EU-EDPB
    source: fact
    evidence: "The EDPB members page (read directly 2026-11-30) lists this authority as Malta's member of the Board, which is composed of the head of one supervisory authority of each member state and the European Data Protection Supervisor. Article 68 GDPR was not itself read here, as for the other authorities linked to the Board."
    confidence: medium
    valid_from: null
    valid_until: null

  - type: governed-by
    target: MT-DATA-PROTECTION-ACT-2018
    source: fact
    evidence: "Data Protection Act (Cap. 586), read directly 2026-11-30 on legislation.mt: article 11(1), 'There shall be an Information and Data Protection Commissioner, who shall be appointed by the Prime Minister acting on the advice of the Cabinet of Ministers after consulting the Leader of the Opposition, to perform the duties of supervisory authority for the purposes of Chapter VI of the Regulation'; article 12(1), 'the Commissioner shall act with complete independence'; article 13(1), 'a separate and distinct legal personality'."
    confidence: high
    valid_from: 2018-05-28
    valid_until: null
  - type: governed-by
    target: MT-DP-DATA-ACCESS-REGS-2025
    source: fact
    evidence: "Read 2026-12-24. Legal Notice 223 of 2025, regulation 3(1): the Commissioner is 'the competent authority responsible for monitoring the application of Regulation (EU) 2023/2854 insofar as the protection of personal data is concerned'."
    confidence: high
    valid_from: null
    valid_until: null

sources:
  - title: "European Data Protection Board - Members"
    url: "https://www.edpb.europa.eu/about-edpb/about-edpb/members_en"
    publisher: "European Data Protection Board"
    accessed: "2026-11-30"
    note: "Read directly: the entry for Malta, with the authority's name, address, website and head."
  - title: "Office of the Information and Data Protection Commissioner (Malta)"
    url: "http://www.idpc.org.mt/"
    publisher: "Office of the Information and Data Protection Commissioner (Malta)"
    accessed: "2026-11-30"
    note: "The Office's own site (idpc.org.mt), read 2026-11-30, is titled 'Home - IDPC'."
  - title: "Data Protection Act, Chapter 586 (consolidated PDF)"
    url: "https://legislation.mt/getpdf/651a79f58a3ed60ca89ae68f"
    publisher: "Legislation Malta (Government of Malta)"
    accessed: "2026-11-30"
    note: "Read directly: articles 3 and 11 to 13."
  - title: "Data Protection (Fair Access to and Use of Data) Regulations, 2025 (L.N. 223 of 2025), PDF"
    url: "https://legislation.mt/eli/ln/2025/223/eng/pdf"
    publisher: "Government of Malta, Legislation Malta"
    accessed: "2026-12-24"
---

# Office of the Information and Data Protection Commissioner (Malta)

> **Created 2026-11-30** (coverage: EU member states with no national entity). From the European Data Protection
> Board's members page and the authority's own home page, read directly. Its founding law, the [[MT-DATA-PROTECTION-ACT-2018]], was read the same day (articles 11 to 13).

## Relationships

Part of [[MT]]; `governed-by` [[MT-DATA-PROTECTION-ACT-2018]]; `participates-in` [[EU-EDPB]].
