# Class, Severity and Owner

The entry header carries all three; the reviewer can change each on the review page. A product's own routing
decisions and past examples are in its profile (`node scripts/profile.ts <product> ebug-draft-generator`).

## Class and tag

| Class | Tag after `[AIAgent]` | When |
|---|---|---|
| Functional | none | Behaviour differs from the spec: a missing or broken function, a wrong value, a wait, a charge |
| UI | `[UI]` | A visible string, layout or appearance differs: overlap, a missing label, wrong text, spacing, colour |
| UI | `[MUI]` or language tags | A finding of the table's MUI section (overlay rule 8) |
| UX | `[UX]` | Only a user-experience problem filed to PM for a decision (below) |

Spec Agent v2 findings rest on the spec, so an interaction or flow problem is Functional or `[UI]`, owner RD, never
`[UX]` (overlay rule 5); RD forwards one to PM when it wants a ruling. Put the Class call in the header and its
reasoning in the QA note.

## The basis of an expectation

Tag and owner follow what the expected result rests on:

| Basis | Class · Owner | Note line |
|---|---|---|
| A spec (PM, Design or MX) | Functional or UI · RD (text: see *Owner*) | `Spec Link:` |
| Another feature of the same app | Functional or UI · RD | `Spec Link:` for the screen, plus `Basis: In-product — <feature>: <behaviour> (<document>)` |
| Another product, or nothing | UX · **PM**, `[AIAgent][UX]`, Expect Result a `Proposal:` | `Basis: External — <product>: <behaviour> - <url>` or `Basis: None — PM decision requested` |

A `[UX]` entry is filed only after the reviewer confirms it on the review page
(`../../ebug-tr-filer/references/review-page.md`, *UX entries*).

## Severity

S1–S3, not High / Medium / Low. An S4 is a judgement that the finding is not filed (below).

- **S1** critical and blocking only: a crash, data loss, a flow the user cannot complete. The bar is high; a batch
  with wrong billing and missing buttons can hold no S1. Do not inflate.
- **S2** important, and **every departure from something the spec defines explicitly (user, 2026-12-23)**: the spec
  states the value, limit, text, state or behaviour and the app does something else. The entry can quote or point at
  the line that says it. Small or visual makes no difference once the spec states it.
- **S3** a confirmed defect whose correct behaviour no spec states outright: it is inferred, or rests on another
  screen or feature of the same app, or the spec gives no number for it.
- **S4** minor: no spec states it, the function works and nothing misleads the user; only the look or a small
  convenience is off. **AI never files an S4 (user, 2026-12-23): RD hardly read them.** It gets no entry and no card;
  it goes in the Not raised table as 「S4, not filed」 with its case IDs and screenshot. Never call it S3 to get it
  filed. Only an S4 the user names in chat is filed (`--allow-s4 <key>` on the format check, noted in `decisions.md`).

Decide in this order: the S1 bar, then 「does the spec state it?」 (yes → S2), then S3 or S4.

A word-scale severity from elsewhere (High / Medium / Low, major / minor / cosmetic) is only a hint: decide each
finding by the order above.

## Owner

RD, PM or PC-Doc, decided by **what the fix is**, not by who noticed it.

- **RD:** the build differs from a spec that is itself correct. Quote the spec string; if you cannot, it is probably
  not RD. Also a finding whose basis is another feature of the same app: that feature already answers what correct
  is.
- **PM:** a decision is needed on what the correct behaviour or spec is: the spec contradicts itself, two sources
  disagree, none states it, or the thing does not exist yet and someone must choose whether to build it. When a
  finding needs a PM ruling before anyone can act, the owner is PM even if the fix will land with RD.
- **Text that differs from the spec (user, 2026-11-11).** On-screen copy, labels, names, dialog wording,
  capitalisation: **RD** when the spec states the text and the app shows something else. **PM** when the spec's own
  text has to change: it is wrong or unclear, two sources disagree, or none states it.
- **A translation problem is PC-Doc, never PM (user, 2026-11-26).** Whenever the fix is the wording of a translated
  string: a wrong, unnatural or inconsistent translation, a string missing or left in English, a half-translated
  screen, capitalisation or punctuation of a translated string (also where the app and the translation sheet differ
  on it). **RD** keeps what the app does with a translation that is itself right: truncation, a break inside a word,
  a translation the build has but does not show. The English source text keeps the text rule above.
- **A visible defect is filed, not held:** a plainly wrong screen is an entry even when its exact expected wording
  is only a proposal or an open question (spec-agent-v2 `references/ebugs.md` step 1).
