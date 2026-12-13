# FAIR scan, December 2026

A reading of the Data Initiatives Atlas against the 15 FAIR Guiding Principles, made on 2026-12-13 at the
owner's request. The principles are quoted from Box 2 of Wilkinson et al., "The FAIR Guiding Principles for
scientific data management and stewardship", *Scientific Data* 3, 160018 (2016), the source of the Atlas's own
entity `INTL-FAIR-PRINCIPLES`. The authors say the principles "are not, themselves, a standard or a
specification", so this is a self-assessment, not a certification.

What was looked at: the repository (`LICENSE`, `README.md`, `CONTRIBUTING.md`, `metadata/`), the generated files
(`site/graph.json`, `site/details.json`, `site/atlas.jsonld`, the List view's CSV) and the live site
(`https://dalust.github.io/Data-Initiatives-Atlas/`, its `/vocab`, `/sitemap.xml` and `/robots.txt`).

**Met** means the scan found nothing missing; **partly** means part of the principle is in place; **not met**
means the scan found no implementation.

## Findable

| Principle | State | What the scan found | Roadmap |
|---|---|---|---|
| F1. (meta)data are assigned a globally unique and persistent identifier | partly | Every entity has a unique ID that is never reused (`CONTRIBUTING.md`) and a URI, `https://dalust.github.io/Data-Initiatives-Atlas/#<ID>`. The URI depends on the owner's GitHub account and repository name, and the dataset has no DOI. | #1110, #1102 |
| F2. data are described with rich metadata | met, mostly | Description, dates, status, sources, confidence, research depth and typed, sourced relationships for every entity. The research notes in each file's body are not in the exports (#1100). | #1100 |
| F3. metadata clearly and explicitly include the identifier of the data it describes | met | `identifier` and `@id` on every node in `atlas.jsonld`; `id` in every file. | — |
| F4. (meta)data are registered or indexed in a searchable resource | partly | A schema.org `Dataset` with licence and distributions on the home page; **since #1103 a `sitemap.xml` lists the home page, the vocabulary and a static page for each of the 1,585 entities** (a `robots.txt` is published too, but crawlers read it only at the domain root, which this project site does not own); not registered in a catalogue the scan could find. **Update 2026-12-13:** a DCAT-AP 3.0.1 description, `site/dcat-ap.jsonld`, now validates against SEMIC's shapes (#1111); registration in a portal remains. | #1103, #1111 |

## Accessible

| Principle | State | What the scan found | Roadmap |
|---|---|---|---|
| A1. (meta)data are retrievable by their identifier using a standardized communications protocol | partly | HTTPS, but an entity's identifier is a fragment of one page: the server never sees it, so every identifier returns the whole site and a machine cannot fetch one entity. | #1110 |
| A1.1 the protocol is open, free, and universally implementable | met | HTTPS on GitHub Pages; Git for the repository. | — |
| A1.2 the protocol allows for an authentication and authorization procedure, where necessary | not needed | Everything is public under CC0. | — |
| A2. metadata are accessible, even when the data are no longer available | not met | No archived copy outside GitHub (releases have no files attached), and no record type for an ID that stops being used. | #1102, #1110 |

## Interoperable

| Principle | State | What the scan found | Roadmap |
|---|---|---|---|
| I1. (meta)data use a formal, accessible, shared, and broadly applicable language for knowledge representation | met, mostly | JSON-LD with schema.org (`atlas.jsonld`, #512). | #1109 |
| I2. (meta)data use vocabularies that follow FAIR principles | partly (updated 2026-12-13) | **Since #1109 the `atlas:` namespace resolves** to a page, `vocab.jsonld` and `vocab.ttl` generated from the repository's definitions. Still missing: a mapping to ELI, the W3C Organization Ontology, DCAT, SKOS or PROV-O. | #1109, #1113 |
| I3. (meta)data include qualified references to other (meta)data | partly | Links between entities are qualified (type, provenance, confidence, evidence, dates). Links outward are only source URLs: no CELEX, ELI, ISO 3166 or Wikidata identifiers as data. | #1112 |

## Reusable

| Principle | State | What the scan found | Roadmap |
|---|---|---|---|
| R1. meta(data) are richly described with a plurality of accurate and relevant attributes | met, mostly | Every entity is read from primary sources (`verification: primary-source` for all 1,580); 993 have research depth `low`. | the data items |
| R1.1. (meta)data are released with a clear and accessible data usage license | partly | CC0 in `LICENSE` and on the home page, but not in `atlas.jsonld`, `graph.json`, `details.json` or the CSV. | #1107 |
| R1.2. (meta)data are associated with detailed provenance | met, mostly | Sources per entity; evidence, provenance (fact or interpretation) and confidence per relationship, kept in the JSON-LD. Missing: the sources' `accessed` dates in the exports, and the commit each build came from. | #1107, #1100 |
| R1.3. (meta)data meet domain-relevant community standards | partly | schema.org; no ELI for legislation or DCAT-AP for the dataset. | #1113, #1111 |

## Measuring it again

#1108 adds an automated assessment, so that the state above becomes a measured baseline. The first run (FAIR-Checker,
2026-12-13) scored **18 of 24**: persistent IDs (F1) and external links (I3) at 0, structured metadata (F2) and
machine-readable format (I1) at 1, the other eight tests at 2. The record and its monthly check are in
[`fair-assessment.md`](fair-assessment.md).
