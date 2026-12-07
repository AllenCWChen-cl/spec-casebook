# Why the rules exist

Provenance for the rules in this skill: who asked, which feature, board or run showed the problem, and what was
measured. Not needed to read Figma or run a design check; read it when a rule looks arbitrary or someone proposes
dropping one. Add a line here, not in the instructions, when a rule changes. `scripts/skill-lint.ts` does not check
this file, so it may name products, features, tickets and requests.

## Design check (`references/conformance*.md`)

| Date | Rule | What showed it |
|---|---|---|
| 2026-11-03 | Scope review before the first capture | User |
| 2026-11-04 | The source read comes first: a source gap stops `status` (REQ-080 / REQ-081) | AI Mini Drama: board 1016_Chat navigation was walked unread and its captures landed on main flow frames |
| 2026-11-04 | A capture's screenshot and page source are of one moment | User; a capture taken while a chat was still scrolling put every app box on the wrong thing |
| 2026-11-04 | Only this feature's part of a shared screen (REQ-082) | User; PowerDirector's Launcher: other features' shortcut tiles, the 「What's Trending」 section, the header buttons |
| 2026-11-04 | Exact data first (REQ-084); texts quoted from the data, never read off an image | User; a reviewer read 「26/08/19」 off a sheet where a number tag covered 「20」 of 「2026/08/19」 |
| 2026-11-04 | Android: the app's own view data (REQ-085 / REQ-086) | User. `android-viewdump.ts` tried on the SM-A5360 with PowerDirector 16.8.0 (2611021): the GDPR screen read 「Welcome to⏎PowerDirector」 #FFFFFFFF 40.08 sp weight 800, 2 lines |
| 2026-11-06 | Letters, not OCR boxes, for padding and centring | User; OCR boxes put the AI Mini Drama language chips 3–5 pt short of padding in all where their letters sit 12–13 pt in from each edge, as in Figma; both review passes measured the pixels and called them OK |
| 2026-11-06 | Padding, border and spacing items | Tried on the AI Mini Drama Android design run (36 screens): 49 padding, 6 border, 2 spacing items, most of them one difference repeated (the credit pill's number 6 pt nearer its left edge) |
| 2026-11-06 | Android weights held to the Roboto equivalents | User; PDRM guideline, KP-066 (`library/pdr/profile/figma.md`) |
| 2026-11-06 | Notes Design and RD can read | User; the example sentence was 「「AI Mini Drama」 的字重：Design 為 Medium (510)，App 為 Regular (400)。」, the note 「Launcher 上所有圖塊標籤都一樣」 |
| 2026-11-06 / 11-19 | Standard check (2026-11-06), then the full check as the default with standard on request (2026-11-19) | User |
| 2026-11-11 | All or again (video-enhance REQ-013) | User; a Video Enhance run left Design screens uncaptured or in the wrong state |
| 2026-11-11 | Secure screens are not captured black; cut Figma replies refused; `unspecced`; icon buttons measured by the icon they paint | Ported from rdqe-spec-contract-agent `feat/figma-android-ui-conformance`. PhotoDirector's editor sets FLAG_SECURE for free accounts. COVER-02: two misplaced Replace buttons passed every Figma-first item |
| 2026-11-19 | What counts as a screen: partial screens (video-enhance REQ-030) | Both rules took only full-height frames until 2026-11-19, so the two Video Enhance tooltip states (3479:106886, 3494:106998) were in both reads but never planned; the Figma Agent checked them |
| 2026-11-19 | A row quoting the screen's own text reaches a state drawn open over shared controls (REQ-030) | The same two Video Enhance tooltip close-ups |
| 2026-11-19 | Dialogs beside the phones are partial screens | AI Mini Drama's 270 pt iOS alerts |
| 2026-11-19 | The watch takes a screen whose short texts another also holds only when a line it alone draws is on the phone | Video Enhance: the plain panel was saved as both tooltip screens |
| 2026-11-30 | One problem, one eBug; a question must be a problem to decide | User |
| — | Sizes compared in sp, before the phone's font scale | The SM-A5360 is at font scale 1.1 and wraps differently |
| — | Run rules for a design pass: no reinstall | The QA iPhone's PowerDirector cannot be reinstalled (`library/pdr/profile/preferences.md`) |

## Source read (`references/source.md`)

| Date | Rule | What showed it |
|---|---|---|
| 2026-10-30 | Full data by script, never per-frame or per-instance MCP reads | AI Mini Drama: the per-tool route queued 4,595 instance reads and still had no styling (`get_design_context` on 8 of the 10 boards fell back to plain layout). Board 1005_Chat (3946:68005): 5 calls (1 plan, 3 chunks, 1 screenshot; about 10 s of Figma time) against 41 (38 `get_metadata`, 1 each of `get_design_context`, `get_variable_defs`, `get_screenshot`), with every node's styling (423 nodes against 243), the same sizes on every shared node, every colour and all 39 variable and style names |
| 2026-10-30 | Chunk size estimate (130 bytes per node plus id, name and text) | Calibrated on board 3946:68005 |
| 2026-11-02 | Always shrink (repeated instances sent once), run without asking | User. Board main flow (2778:127318, 8,205 nodes): 34 calls (1 plan, 31 chunks, 1 fix, 1 screenshot), 408 repeated instances sent once (4,531 nodes sent); the per-tool route spent 4 calls there without styling and still had 959 instance reads queued |
| 2026-11-02 | Hidden layers inside instances get their own calls | Found against the Figma Agent's per-node reads, which had 387 such layers the walk lacked. AI Mini Drama took 18 hidden calls for 8,654 layers |
| 2026-11-02 | A chunk that keeps dropping is read in pieces | Board 2811:89056: one 513-node chunk dropped every time; its pieces took 62 s, 66 s and 16 s |
| 2026-11-04 | A REST render lacks the arrows and notes drawn over a board (REQ-078) | User: what is drawn over a board is part of it |
| 2026-11-05 | Fewer calls: batch chunks, no hidden call without instances, covered shots | phd/scrollable-collage: a page of loose frames and labels asked for 302 calls |
| 2026-11-11 | REST + one `use_figma` call is the default route | User. The 11 AI Mini Drama boards: 2 REST + 1 `use_figma` against 196 `use_figma` + 11 `get_screenshot`; all 11 fingerprints equal, `screens.json`, `arrows.json` and the design check's `compare.json` identical (`library/pdr/ai-mini-drama/comparisons/2026-11-11_figma-rest-prototype.md`, local) |
| 2026-11-11 | A return cut by the host is refused on save | Ported from rdqe-spec-contract-agent (`lib/figma-returns.ts` cutByHost) |
| 2026-11-12 | A changed board is rendered again even when the spec agent v2 keeps an image | batch-editing: the image predated the redraw |
| 2026-11-12 | No render ever takes the name of an image with marks drawn over it | video-enhance: two boards lost their notes and arrows |
| 2026-11-12 | Vectors whose join REST leaves out are sent by id | Walk positions drifted where the plugin and REST count hidden layers inside instances differently |
| 2026-11-12 | A board Figma renders smaller goes to `get_screenshot` | AI Mini Drama `main flow`, 9909 pt, came back 8388 px |
| 2026-11-13 | `fetch` lists the page first on a re-read | batch-editing: board 231:4616, drawn since the last read, was missed without it |
