# DCAT-AP 3.0.1 validation shapes

`tools/validate_dcat_ap.py` and `tools/test_dcat_ap.py` check `site/dcat-ap.jsonld` (the Atlas's own
DCAT-AP description, written by `tools/build_dcat_ap.py`, roadmap #1111) against these shapes:

| File | What it checks | Source |
|---|---|---|
| `dcat-ap-3.0.1-SHACL.ttl` | The SHACL template of DCAT-AP 3.0.1: mandatory properties, cardinalities and ranges | <https://semiceu.github.io/DCAT-AP/releases/3.0.1/shacl/dcat-ap-SHACL.ttl> |
| `dcat-ap-3.0.1-shapes_recommended.ttl` | That the recommended properties are present | <https://semiceu.github.io/DCAT-AP/releases/3.0.1/html/shacl/shapes_recommended.ttl> |

Both were downloaded unchanged on 2026-12-13 from SEMIC's DCAT-AP repository (Interoperable Europe,
European Commission). Copyright © European Union; published under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), as the repository states. They are kept
here so the check runs without the network; replace them when the Atlas moves to a newer DCAT-AP
release.

The shapes check classes (for example that a theme is a `skos:Concept`) that a portal knows from the
EU Vocabularies; `build_dcat_ap.py` states those classes and the English labels in the file itself,
so it validates on its own. The code-list terms it uses (data themes GOVE, JUST and TECH; file types
JSON and JSON_LD; language ENG; licence CC0; access right PUBLIC) were each checked against
<https://publications.europa.eu/resource/authority/> on 2026-12-13. The EU's own validator for the
same profile is at <https://www.itb.ec.europa.eu/shacl/dcat-ap/upload>.

## The six warnings left on purpose (2026-12-13)

The mandatory shapes pass with no warnings. The recommended shapes pass with six warnings, each a
recommended property left out because no honest value was found:

| Where | Property | Why it is left out |
|---|---|---|
| catalogue, dataset | `dct:spatial` | The Atlas covers the UN, the EU and 203 countries and territories. The EU Continents list has no "world" term (its `continent/WORLD` returns an empty record), and listing 203 country terms would describe the anchors, not a coverage. |
| dataset | `dct:temporal` | The Atlas records instruments from 1905 to today; it has no single period of coverage. |
| publisher, creator, CC0 licence | `dct:type` | These take terms from the ADMS publisher-type and licence-type lists, whose published file answered 403 on 2026-12-13, so no term could be checked. |
