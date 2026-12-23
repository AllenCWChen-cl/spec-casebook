# PowerDirector: filing eBugs

Read with `ebug-tr-filer` (`node scripts/profile.ts pdr ebug-tr-filer`).

## Products, templates and pools

- **ECL product:** `PowerDirector Mobile for iOS` (`ProductID` 261, `ProductCode` `DRI`) and `PowerDirector Mobile
  for Android` (`product.json` › `<platform>.ecl_product`). Dedupe searches only the tested OS's product (overlay
  rule 7). `ecl_if3.py preflight --product "PowerDirector"` lists both.
- **Prefix for the format check:** `--product PDR-I` on iOS, `PDR-A` on Android (`product.json` › `short_prefix`).
- **The eBug template is the TR's own (user, 2026-11-27).** E.g. 「Generic v16.9」 (23176) on TR261125-0064. Never
  「AIFound eBugs pool」 (23321) for a spec agent v2 batch unless the user names it: Video Enhance R4 went there by mistake
  (DRA262611P0335 – P0337, cancelled and refiled as P0338 – P0340).
- **Old ASP or IF3 (as of 2026-09-16; run `preflight` for today's answer):** the 「PowerDirector iOS 16.8」 template
  (23156) is on IF3 (TR260915-0007, bugs `DRI261890P0001`…); the AIFound pool (23323) is still old ASP, so it is
  filed through the web form.
- **Web form values** (`web-form.md`, *The form*): `ProductID` 261 = PowerDirector Mobile for iOS. `TemplateID`
  **23323 = AIFound eBug pool** (the form's default is the version project — change it when the batch goes to the
  pool).
- **First status:** a bug lands as **BugNeedReview**, not NewCreated, in the AIFound pool.
- **Template field Create cannot set:** on the PDR Mobile templates that is **OS Language** (`OSLanguage`, a required
  checkbox: Traditional Chinese / English / 9 Languages / 24 Languages / Japanese / Korean). Left
  empty on an API filing; when a ticket is edited, tick 「24 Languages」 (user, 2026-12-23; replaces asking each time,
  2026-11-06).

## Spec links

The user is signed in to Figma in the built-in browser pane, team project **PowerDirector App (PDRM)**
(`filing-run.md` › *Spec links*; e.g. the file *Launcher/Template Page (UGC)*).

## Command examples with this product's values

```bash
python3 scripts/check_ebug_format.py upload/bodies.json --product PDR-I --version 16.8.0 --upload-dir upload/
./ecl_query.py bugs --text "AI Music Generator" --product "PowerDirector Mobile for iOS" --open-only
./ecl_query.py dedupe upload/bodies.json --product "PowerDirector Mobile for iOS"
./ecl_query.py calibrate --product "PowerDirector Mobile for iOS" --since 2026-08-01
python3 scripts/ecl_if3.py create upload/bodies.json --dry-run \
    --tr TR260915-0007 --template-id 23156 --creator <ECL login> \
    --version 16.8.0 --build 189063 --due-date 2026-10-15
```
