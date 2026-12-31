# The LinkedIn key

This repository needs no credential of its own. The roadmap board and its `PROJECT_TOKEN`
were dropped on 2026-12-31, and since 2026-12-29 nothing is posted from here. What is left is
the script that makes the key with which [dalust.me](https://github.com/DaLuSt/DaLuSt) posts on
LinkedIn. That key lasts **60 days** (LinkedIn's authorization-code flow).

The key lives only in GitHub (*Settings → Environments* of DaLuSt/DaLuSt), never in a
repository, an issue, a workflow log or the Claude environment. Its **expiry date is not a
secret** and is kept in a variable beside it, so that a workflow can read it.

---

## 1. The LinkedIn key for dalust.me

All LinkedIn posts go out through [DaLuSt/DaLuSt](https://github.com/DaLuSt/DaLuSt); its `docs/linkedin.md` describes the
posting, the switch and the log. This repository keeps only `tools/linkedin_auth.py`, which makes the key. The posting
workflows and tools that were here until 2026-12-29 are in the Git history.

### Setting up the LinkedIn app (once; done in October 2026)

0. **Create a LinkedIn Page first if you have none** (an individual developer
   needs one; a registered company is not required). LinkedIn: *For Business →
   Create a Company Page*, type **Company**, free, desktop or iOS (not Android).
   Name it after the project ("Data Initiatives Atlas"), website
   `https://dalust.github.io/Data-Initiatives-Atlas/`, an industry such as
   "Technology, Information and Internet", and the Atlas logo. The box that
   confirms you may act on behalf of the organisation is true here: you own the
   project. You become the Page's super admin, so approving the app's link to it
   (which has 30 days) is yours. **The link is permanent**: an app cannot be moved
   to another Page, so pick a name you can live with. The Page is only formal
   here; posts still go to your own profile (`w_member_social`).
1. Go to <https://developer.linkedin.com/>, *My apps → Create app*. Name it
   after the Atlas; select that Page as the app's Page; upload the logo; accept
   the terms. If the portal asks you to verify the app with the Page, do it as the
   Page's admin (follow what the portal shows).
2. On the app's *Products* tab, add **Share on LinkedIn** (gives
   `w_member_social`) and **Sign In with LinkedIn using OpenID Connect** (gives
   the member's ID).
3. On the *Auth* tab, add one redirect URL. For a one-off local script,
   `http://localhost:8080/callback` is enough. Note the Client ID and Client
   Secret; the secret is a credential.
4. Run the authorisation once, on your own computer (`tools/linkedin_auth.py`,
   built 2026-10-09; see "Running the authorisation script" below). LinkedIn shows
   a consent screen asking for `openid profile w_member_social`; approve it.
5. In **DaLuSt/DaLuSt**, *Settings → Environments → linkedin* (its `docs/linkedin.md`
   says how to create it), add the secrets `LINKEDIN_ACCESS_TOKEN` and `LINKEDIN_AUTHOR_URN`
   (`urn:li:person:<id>`), and a variable `LINKEDIN_TOKEN_EXPIRES` (`YYYY-MM-DD`,
   today plus 60 days).

Do not put the Client Secret in GitHub; the access token alone is enough to post.

### Running the authorisation script

`tools/linkedin_auth.py` is built (standard library only; tests in
`tools/test_linkedin_auth.py`). It opens the consent URL with a random `state`,
receives the redirect on `127.0.0.1` only, exchanges the code for the token, reads
the member ID from the OpenID *userinfo* endpoint, and prints the token, the
`urn:li:person:…` value and the expiry date for you to paste into GitHub. It
writes nothing to disk and never prints the Client Secret.

```
export LINKEDIN_CLIENT_ID=<the Client ID from the Auth tab>
python3 tools/linkedin_auth.py        # asks for the Client Secret (hidden)
```

**In a GitHub Codespace** (or anywhere your browser cannot reach the program's
`localhost`) the script switches to paste mode by itself: it prints the LinkedIn
address, you open it in your own browser and approve, the browser then says the page
cannot be reached, and you copy that address (it starts with
`http://localhost:8080/callback?code=`) from the address bar and paste it into the
terminal. The code in it is single-use and useless without the Client Secret. Force
it with `--manual`, or force the normal receiver with `--listen`. Set the Client ID
with `export LINKEDIN_CLIENT_ID=...` in the Codespace terminal; the Client Secret
is typed at the hidden prompt. Close the Codespace afterwards (the terminal
history holds the token) and delete it if you will not use it again.

Use `--port N` if 8080 is busy (and add that redirect URL in the app). If it
reports that the token lacks `w_member_social` or that no member ID came back,
the matching product has not been added to the app (step 2).

### Renewing the key

LinkedIn's access tokens last 60 days, so about every two months: run the script again and replace the three values in
the environment `linkedin` of DaLuSt/DaLuSt. `LINKEDIN_TOKEN_EXPIRES` is set a day before the real expiry, and the log of
the posts on dalust.me warns in the last 14 days. LinkedIn's documentation says refresh tokens, which would make this
automatic, are available only to some products and partners.

### Sources

LinkedIn, *Share on LinkedIn*, *Authorization code flow* (60-day access-token
life; the consent and `state` parameters) and *Posts API* (endpoint, required
headers, `201` with `x-restli-id`, `w_member_social` and `w_organization_social`),
on Microsoft Learn, read 2026-10-08. LinkedIn changes versions and products;
re-read them when building.

---

## 2. A key for the LinkedIn Page (not used)

`tools/linkedin_auth.py --page --organization-id <number>` makes a key for posting as the Data Initiatives Atlas Page.
Nothing uses it today: neither repository posts to the Page. It needs its own LinkedIn app with the *Community
Management API*, which LinkedIn reviews and allows only on an app without other products (LinkedIn's partner support
guide, read through search on 2026-11-09). The person who approves the consent screen must be an administrator of the
Page, and the Page's number is in its admin address (`linkedin.com/company/<number>/admin/`).
