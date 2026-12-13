# Registering the Atlas on data.europa.eu

The owner chose data.europa.eu, the official portal for European data, on 2026-12-13 (roadmap #1111). This page
records what the portal asks for and the Atlas's answers, read from the portal's data provider manual
(<https://dataeuropa.gitlab.io/data-provider-manual/>, "How to request harvesting" and "Manual
publication", read 2026-12-13).

## Two routes the portal offers

| Route | How it works | Fit for the Atlas |
|---|---|---|
| **Harvesting** (recommended) | The portal fetches a DCAT-AP endpoint, daily by default. Requested through the contact form, issue type "Get harvested by the European Data Portal", with the 13-point checklist below. DCAT-AP must be RDF/XML, N-Triples or Turtle; OAI-PMH is preferred, an RDF dump file is accepted. | The Atlas publishes `dcat-ap.ttl`, an RDF dump of one catalogue; every rebuild updates it, so the portal stays current with no manual step. |
| **Manual publication** | An EU Login account, then the Data Provider Interface; write access to a catalogue is granted by the portal's administrators on request (the manual gives the address to write to). Datasets are entered and updated by hand. | Works for one dataset, but each release would have to be updated by hand. |

**Eligibility.** The portal says it "collects public sector data" and harvests "national portals, public data
portals in the Member States, portals from international organisations etc.". The Atlas is an independent project,
not a public-sector body; its content describes public-sector laws and bodies. Whether the portal accepts it is
the portal's decision; the request should say plainly what the Atlas is.

## The harvesting checklist, answered

| # | The portal asks | Answer |
|---|---|---|
| 1 | Which country does your portal cover? | None in particular: international. The Atlas covers the United Nations, the European Union and 203 countries and territories. |
| 2 | Is your portal already being harvested by another portal? | No. |
| 3 | URL of the interface / endpoint | <https://dalust.github.io/Data-Initiatives-Atlas/dcat-ap.ttl> (the same description as JSON-LD: `dcat-ap.jsonld`) |
| 4 | Default language of the metadata | English |
| 5 | Metadata standard | DCAT-AP 3.0.1 |
| 6 | Representation | RDF (Turtle; also JSON-LD) |
| 7 | API / protocol | RDF dump file over HTTPS |
| 8 | Authentication required? | No |
| 9 | ISO 8601 dates? | Yes |
| 10 | How often to harvest | Weekly is enough: the data is rebuilt on each change and released monthly. |
| 11 | Times not to harvest | None |
| 12 | Publisher (name and email) | Data Initiatives Atlas, with the owner's contact email (given in the form, not stored in this repository) |
| 13 | Homepage | <https://dalust.github.io/Data-Initiatives-Atlas/> |

The description passes the DCAT-AP 3.0.1 checks of the EU's own validator with no violations on its own nodes
(`validation/dcat-ap/README.md`), and CI checks it on every pull request.
