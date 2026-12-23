# Filing over the IF3 REST API

Part of the `ebug-tr-filer` skill (read `SKILL.md` and `references/spec-agent-v2-overlay.md` first). Endpoint details are in `if3_api.md`.

## The IF3 REST API — when it can replace the web form, and when it cannot

RD published a REST API (`ECL_MCP_RD_QA_Guide`, behaviour verified 2026-09-09) that can create an
eBug in one POST instead of ~40 browser calls. **It only works on IF3 tickets**, and most of the
pool this skill files into is still old ASP. Decide which path you are on *before* you start.

Full field tables, error shapes and the query DSL live in `references/if3_api.md`. The decisions:

### Is this ticket old or new? — check before anything else

| | IF3 (API works) | old ASP (web form only) |
|---|---|---|
| TR code | **4-digit** serial — `TR<yymmdd>-0005` | **3-digit** — `TR<yymmdd>-007` |
| eBug code | separator **`P`** — `PDP260906P0001` | separator **`-`** — `PDP260902-0020` |
| TR URL | `/IF3/tr/BPM/FormView/<code>` | `/TR/TRHandle/HandleMainTR.asp?TRCode=<code>` |

Confirm the eBug *template* too: `TSR.ProjectTemplate` with `TemplateType:"Ebug"` and
`IsIF3Project:true`. If it does not come back, that pool has not migrated and the API cannot open a
bug on it, whatever the TR code looks like.

**The pools migrate one template at a time, under you.** A product's version template can be on IF3 (4-digit
TRs, bugs with the `P` separator) while a shared pool of the same product is still old ASP and takes the web
form only. So the two paths run side by side on the same product; **check the template, not the product.**
Which of a product's templates were on which system when last checked is in its profile
(`library/<product>/profile/ebug-tr-filer.md`); `preflight` gives today's answer.

Never decide this from memory — run `scripts/ecl_if3.py preflight` and read the answer:

```bash
export ECL_TOKEN="$(cat ~/.ecl_token)"
python3 scripts/ecl_if3.py preflight --product "<product name>"
```

`<product name>` is the app's name as ECL writes it, a word of `product.json` › `<platform>.ecl_product`.

It lists every IF3 eBug template you can file on, with the `ProductID` / `ProductName` /
`ProductCode` / `TemplateID` the create payload needs. **A template that does not appear cannot be
filed on over the API** — and a wrong `TemplateID` is *not* rejected by the server, it opens a
broken ticket.

### What the API can and cannot do

| | |
|---|---|
| ✅ Create eBug, Assign, Resolve, Code Review, Build Resolve | the forward flow only |
| ✅ **Search TRs and eBugs, old and new** — common fields only | this is what makes it useful even on old projects |
| ❌ Reject, reopen, close, cancel, NAB, postpone, won't-fix, QA verify | all 404; web only |
| ❌ **Create a TR** | no endpoint exists at all |
| ❌ Template custom fields on old ASP tickets | they return **empty, not an error** — the easiest way to draw a wrong conclusion |
| ❌ Attachments on create | the create payload has no file field |
| ✅ Attachments after create | `ecl_if3.py upload` → public code endpoint with `formDataPath=$.UploadFiles` |

**The API can push a ticket forward but cannot pull it back.** Anything filed wrong is fixed by hand:
the user can **cancel** a bug from its ECL page (confirmed 2026-10-08 on an API test ticket);
the API has no cancel or delete call.

### Auth

`Authorization: Bearer <token>`, one token for every endpoint, obtained by the user from
`https://ecl.cyberlink.com/sso/mgm/tokenPage`. Ask them to fetch it; never handle their password.

Two things to hold onto:

- **Query-class tokens have no permission filtering.** Any valid token sees every in-scope ticket.
  Treat query results as confidential.
- **Action-class endpoints are bound to whoever's turn it is on the ticket**, not to the token's role.
  The assignee's own token gets `400 You don't have permission` on `codeReview` after they resolved
  the bug, because the handler has moved on. A chain of actions needs a token per stage — so don't
  design an unattended pipeline that assumes one token can walk a ticket through.
- The guide's Client ID / Secret are **shared application credentials**. Do not post them to Slack,
  Teams or U Messenger, commit them, or put them in an externally-shared doc. Colleagues request
  their own from Jeffy Chuang.

### Creating a bug

`POST /api/TSR/Ebug/Create` — note the prefix differs from both other classes
(queries are `/IF3/tsr/api/public/Query/…`, other actions `/api/TSRPublic/…`).

```json
{ "Creator": "<ECL_LOGIN>", "ProductID": 123, "ProductName": "<ecl_product>",
  "ProductCode": "<code>", "TemplateID": 45678, "TemplateName": "<the TR's template>", "Version": "16.8.0",
  "BuildNo": "188981", "IsOEM": false, "BugSource": "QA", "ParentTRCode": "<TRCode>",
  "BugBelong": "RD", "ReproduceOut": 2, "ReproduceTimes": 2, "IsHappened": "Unknown",
  "DueDate": "2026-09-30", "IssueReproducer": "QA", "Priority": 5, "Severity": 2,
  "ShortDescription": "<PREFIX> 16.8.0 - [EDF] <Feature>: produced video is 100% black …",
  "DescribeIssue": "Repro Steps:\n1. Launch the APP\n…" }
```

`ProductID` / `ProductName` / `ProductCode` / `TemplateID` / `TemplateName` are copied from `preflight`'s line for
the TR's template (the numbers above are made up).

Returns **200** (not 204) with `FormCode` — the new BugCode — and `Href`. Record `FormCode`.

**Five traps, all verified by RD's own testing:**

1. **`Version` sometimes does not persist.** A create with `"Version":"1.0"` read back as `null`
   while `BuildNo` wrote fine. **Re-query every bug after creating it** and check the key fields.
   `Status: OK` is not proof. (This is the same read-back step the web-form path already requires —
   it is not optional on the API either.)
2. **There is no idempotency.** The same payload sent twice opens two bugs. Guard the caller side:
   keep the `FormCode` per finding, and never retry a create on a timeout without searching first.
3. **`ParentTRCode` is not validated across products.** A Website TR will attach to an ECL-Systems
   bug without complaint. Check the pairing yourself.
4. **Omitted numeric fields do not always fail validation** — they can land as `false` / `0` /
   `0001-01-01`. Send `IsOEM`, `Priority`, `Severity`, `ReproduceOut`, `ReproduceTimes` and `DueDate`
   explicitly, every time.
5. **Send `BugBelong` with the web form's spelling** — `RD` / `Setup Kit` / `PC-Art` / `PC-Doc` / `PM` /
   `Marketing` / `RD-ECL`. The API stores whatever string it gets and validates nothing. The API doc (section 7) lists `RDSK` / `PCArt` / `PCDoc`, but Create stores the
   string unconverted (only Assign normalizes it), and those values match no dropdown option, and tickets filed with them
   reached the Doc team with BugBelong missing (2026-11-03). Every human-filed ticket stores
   `PC-Doc` / `PC-Art` / `Setup Kit`.
6. **Create cannot set template fields.** A required one outside its field list stays empty —
   on the mobile app templates seen so far that is **OS Language** (a product's own: its profile). `create` and
   `readback` list it for information. **Leave OS Language empty on an API filing (user, 2026-12-23):** no ticket is
   opened just to fill it, and it is no question or To do for the user. Only when a ticket is edited on the web form
   for another reason, which cannot save without it, tick 「24 Languages」 (`web-form.md` › *Correcting a filed IF3
   ticket*).

Also: `BugBelong: "RD"` silently sets `NeedCodeReview: true`, and Assign **overwrites** `BugBelong`
and `Priority` on the ticket — it is not just "add an assignee".

### So which path do I use?

1. **Old-ASP TR, or a template not on IF3** → the web form. Everything in *The form* and
   *Attaching screenshots* (`web-form.md`).
2. **IF3 TR and an IF3 eBug template** → create over the API, then **upload the screenshots over the
   API too** (`ecl_if3.py upload`, see *IF3 attachments over the API*), since create
   takes no files. No browser at all — far less to go wrong than passes through the native Open dialog.
3. **Either way** → dedupe with `TSR.EbugSearch` first (*Deduping and calibrating*) and read every
   bug back from the server afterwards.


### Filing over the API — the actual commands

Only on an IF3 template (run `preflight` first). The token comes from the user, out of
`https://ecl.cyberlink.com/sso/mgm/tokenPage` — **never pass it on argv**, where it leaks into `ps`:

```bash
export ECL_TOKEN="$(cat ~/.ecl_token)"

# 1. always dry-run first: prints the exact payload per finding, sends nothing
python3 scripts/ecl_if3.py create upload/bodies.json --dry-run \
    --tr <TRCode> --template-id <TemplateID> --creator <ECL_LOGIN> \
    --version 16.8.0 --build 189063 --due-date 2026-10-15

# 2. then for real — same command without --dry-run
```

**`--template-id` is the TR's own template (2026-11-27).** Read it from the TR header (`ecl_query.py tr <TR>` prints
`Product … · <TemplateName>`) and take that name's ID from `preflight --product …`; check it
against the template of a bug already on the TR (`ecl_query.py bug <code>`). Never pick a shared pool (an
AI-found or review pool; a product's pool names and IDs are in its profile) for a spec agent v2 batch: a batch filed
into one by mistake is cancelled and refiled, ticket by ticket. `create` enforces
it: it reads the TR and refuses, sending nothing, when the template's name or product differs from the TR's (printing
the right ID) or the TR's build is not `--version.--build`. `--other-template "<reason>"` overrides only when the
user named another pool for that batch. A **cancelled** ticket with the same Short Description is not a duplicate,
so a withdrawn bug can be refiled without `--allow-duplicate`.

`create` reads the **same `bodies.json` that `check_ebug_format.py` validates**, so run the format
check first and get it to zero errors. Extra format-check flags go through `--format-arg` (repeatable: `--format-arg=--videos-requested`,
`--format-arg=--no-link-ok=<key>`); `--mui <mui.json>` is passed for an MUI batch. Per finding it sends BugBelong in the web-form spelling (old
`RDSK` / `PCArt` / `PCDoc` values are mapped back to `Setup Kit` / `PC-Art` / `PC-Doc`), sends every value-typed field
explicitly, and then **reads the bug back and checks Version / Build / ParentTRCode** — `Status: OK`
is not proof, and `Version` has been observed not to persist.

**Three guards against the API's missing idempotency**, because the same payload sent twice opens
two bugs, and the API cannot remove either (only the user can cancel one by hand on its ECL page):

1. a `filed_formcodes.json` ledger written next to `bodies.json` after **every** create, so a
   re-run skips what already filed;
2. a live `TSR.EbugSearch` on the exact Short Description before each create;
3. a create that errors is **never retried automatically** — a timed-out create may have succeeded.
   Search first, by hand.

**`create` takes no attachments.** Upload them afterwards with `ecl_if3.py upload <BugCode> <files…>`, using the
`FormCode` that `create` writes to `filed_formcodes.json`, and confirm with `ecl_if3.py files` — see
*IF3 attachments over the API* (`web-form.md`).

The four forward actions are there too (`assign`, `resolve`, `codereview`, `buildresolve`), but
remember that **permission follows the ticket's current handler, not the token's role** — one token
cannot walk a ticket through several stages. QA filing normally stops after `create`.
