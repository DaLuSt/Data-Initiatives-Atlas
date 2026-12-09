---
id: INTL-FAIR-PRINCIPLES
type: framework
name: "The FAIR Guiding Principles for scientific data management and stewardship"
alternative_names:
  - "FAIR principles"
  - "FAIR Guiding Principles"
  - "FAIR data principles"
description: >
  Fifteen principles, published on 15 March 2016 in Scientific Data (Wilkinson et al., 160018), for making data and
  metadata Findable (F1-F4), Accessible (A1, A1.1, A1.2, A2), Interoperable (I1-I3) and Reusable (R1, R1.1-R1.3), by
  machines as well as people. They came out of the workshop "Jointly Designing a Data FAIRport" (Lorentz Center,
  Leiden, 2014) and were refined by a FORCE11 working group. The authors say they "precede implementation" and "are
  not, themselves, a standard or a specification". Directive (EU) 2019/1024 requires national open-access policies for
  research data to be compatible with them.

level: international
country: null
region: null

status: active
confidence: high
coverage: medium
verification: primary-source
start_date: 2016-03-15
end_date: null
last_verified: "2026-12-09"
previous_version: null
successor: null

domains:
  - DOMAIN-RESEARCH
organisations: []
related_entities:
  - EU-OPEN-DATA-DIRECTIVE
  - EU-EOSC
  - DE-NFDI
  - NL-DSGO
  - EU-GREEN-DEAL-DATA-SPACE
  - NL-HEALTH-RI
  - NL-ODISSEI
  - INTL-NORDIC-BALTIC-DIGITAL-PROGRAMME-2025
relationships: []

sources:
  - title: "The FAIR Guiding Principles for scientific data management and stewardship (Scientific Data 3, 160018, 2016)"
    url: "https://www.nature.com/articles/sdata201618"
    publisher: "Scientific Data (Springer Nature), open access under CC BY 4.0"
    accessed: "2026-12-09"
  - title: "Directive (EU) 2019/1024 on open data and the re-use of public sector information, Article 10(1) and recital 27"
    url: "https://eur-lex.europa.eu/eli/dir/2019/1024/oj"
    publisher: "Official Journal of the European Union (read through the Publications Office's CELEX resource, 32019L1024)"
    accessed: "2026-12-09"
---

# The FAIR Guiding Principles

## Description

The FAIR Guiding Principles were published on **15 March 2016** in *Scientific Data* as "The FAIR Guiding Principles
for scientific data management and stewardship" (Mark D. Wilkinson and some fifty co-authors; doi:10.1038/sdata.2016.18;
open access under CC BY 4.0), read in full on nature.com. They are the article's Box 2:

- **Findable:** F1 (meta)data are assigned a globally unique and persistent identifier; F2 data are described with rich
  metadata; F3 metadata clearly and explicitly include the identifier of the data they describe; F4 (meta)data are
  registered or indexed in a searchable resource.
- **Accessible:** A1 (meta)data are retrievable by their identifier using a standardised communications protocol; A1.1
  the protocol is open, free and universally implementable; A1.2 it allows for authentication and authorisation where
  necessary; A2 metadata are accessible even when the data are no longer available.
- **Interoperable:** I1 a formal, accessible, shared and broadly applicable language for knowledge representation; I2
  vocabularies that follow FAIR principles; I3 qualified references to other (meta)data.
- **Reusable:** R1 richly described with a plurality of accurate and relevant attributes; R1.1 a clear and accessible
  data usage licence; R1.2 detailed provenance; R1.3 domain-relevant community standards.

The article stresses machine-actionability ("steps along a path") and says the principles "precede implementation
choices, and do not suggest any specific technology, standard, or implementation-solution; moreover, the Principles are
not, themselves, a standard or a specification."

## Origin

A workshop held in Leiden in 2014, "Jointly Designing a Data FAIRport", organised by Barend Mons with the Lorentz
Center, the Dutch Techcenter for the Life Sciences and the Netherlands eScience Center, brought academic and private
stakeholders together; a FORCE11 working group then refined the draft. The article names no intergovernmental body as
author or adopter.

## Why `framework`

Not `soft-law`: the Atlas's `soft-law` is an instrument adopted by an international or supranational body in a formal
act (`metadata/ontology.md`), and no such body adopted these principles. Not `standard`: the authors say they are not
one. They organise how data are described and published, which is what the Atlas's `framework` type covers. No issuing
organisation is linked: FORCE11 and the GO FAIR initiative are not in the Atlas.

## Uptake recorded in the Atlas

- [[EU-OPEN-DATA-DIRECTIVE]] `references` them: Article 10(1) makes Member States adopt open-access policies for
  publicly funded research data, "compatible with the FAIR principles" (also recital 27).
- [[EU-EOSC]] and [[DE-NFDI]] `implement` them, on the Commission's and the NFDI's own pages.
- [[NL-DSGO]] is `based-on` them: its design report states its data principles in the four FAIR terms.
- [[EU-GREEN-DEAL-DATA-SPACE]], [[NL-HEALTH-RI]], [[NL-ODISSEI]] and [[INTL-NORDIC-BALTIC-DIGITAL-PROGRAMME-2025]]
  `reference` them (medium confidence: a project page, a named expertise area or service, a strategy's sub-goal).

## Not researched

The GO FAIR initiative's pages (`go-fair.org` answers but was not read); the G20 Hangzhou communiqué (2016) and other
government endorsements; the national transpositions of Article 10 of the Open Data Directive; [[INTL-OECD]]'s text
speaks of "FAIR-aligned standards", which is not an adoption, and no edge is drawn.
