#!/usr/bin/env python3
"""Pre-filing format check for eBug batches.

Run this on the finished batch BEFORE the first bug is submitted. Filing is
irreversible (every ticket emails Creator/PM/PL) and a malformed Short
Description has to be corrected by hand afterwards, one bug at a time.

Input is a bodies.json in the shape the filer already builds:

    { "F-A": { "sev": 2, "belong": "RD", "out": 2, "times": 2,
               "short": "PDR-I 16.8.0 - [EDF] Video Enhance: ...",
               "desc":  "Repro Steps:\\n1. Launch the APP\\n...",
               "files": ["16.8.0_FA_evidence.jpg"] }, ... }

Usage:
    python3 check_ebug_format.py bodies.json --product PDR-I --version 16.8.0 \
        [--upload-dir upload/] [--features features.txt] [--strict]

Exit code 0 = clean (warnings allowed), 1 = at least one ERROR.
--strict makes warnings fatal too.

Reviewer rules (user, 2026-10-21) are errors: one action per numbered Repro step on its own line
(no '>' / '›' / '→' chains), a Spec Link with a URL or PDF name on every entry, at least one image
per entry, and no video unless the user asked for one (--videos-requested).
A Spec Link's URL goes on the line after its label (user, 2026-11-11): 'Spec Link: <label> -' then the URL
alone on the next line; a URL on the Spec Link line itself is an error.

[AIAgent][UX] (user, 2026-11-11): a user-experience problem filed to PM for a decision carries [UX] (BugBelong PM);
spec-driven [UX] owned by anyone else is still an error.

Severity (user, 2026-12-23): an S4 is an error (AI never files one; --allow-s4 <keys> for one the user named), and an
S3 with a 'Spec string:' line is a warning (what the spec defines explicitly is S2).

UX basis rule (RD, 2026-10-21): [UX] marks a finding with no spec and no in-product reference —
it rests on another product's behaviour or on nothing, and PM decides. So a [UX] entry needs a
'Basis: External — …' or 'Basis: None — …' Note line; a finding referenced to another feature of
the same app ('Basis: In-product — <feature> (<document>)') is Functional or [UI], never [UX]; and
an [AIAgent] (spec-driven) entry never carries [UX]. --allow-agent-ux lifts only that last rule.

MUI entries (user, 2026-11-24; spec-agent-v2 references/mui.md): pass --mui <library/<product>/<feature>/mui.json>.
An entry with a 'MUI: <translation|truncation> — <tags|all>' Note line is tagged [AIAgent][MUI] when the translation
is missing in every implemented language, else [AIAgent][<LANG>][<LANG>]… with the tags mui.json gives (read from
the translation sheet or asked of the user, never invented); a truncation bug names exactly one language.
"""
import argparse, json, os, re, sys

SOURCE_TAGS = {"EDF", "AIFound", "AIAgent", "MXFound", "AMD", "OEM"}
TYPE_TAGS = {"UI", "UX", "MX", "MUI"}
TAG = r"[A-Za-z0-9_\-]+"
MUI_LANGS = []      # language tags in mui.json order (--mui); base language excluded
BELONGS_WEB = {"RD", "Setup Kit", "PC-Art", "PC-Doc", "PM", "Marketing", "RD-ECL"}
# Old "API spellings": the server stores them as sent, matching no web-form option.
BELONGS_OLD = {"RDSK": "Setup Kit", "PCArt": "PC-Art", "PCDoc": "PC-Doc"}
MAX_SHORT = 140
SOFT_SHORT = 120
MAX_FIRST_LINE = 120   # the one English sentence of Result / Expect Result
MAX_PROSE_LINES = 1    # TR260915-0007 style: one line each
MAX_FIELD = 140        # all English prose in the field (excl. 摘要 / {screenshots} / Spec string)
MAX_SUMMARY = 60       # the 摘要 zh-TW one-liner
MAX_NOTE_LINES = 7     # Device / MUI / Spec Link (≤2) / Basis / Related / <Claude Reviewed>
SUMMARY_RE = re.compile(r"^摘要\s*[:：]\s*")
SECTIONS = ["Repro Steps:", "Result:", "Expect Result:", "Note:"]
URL_LINE = re.compile(r"^\s*https?://\S+\s*$")
NOTE_LINE = re.compile(r"\s*(https?://\S+\s*$|Device:|MUI:|Spec Link:|Basis:|Related:|Comparison:|Design:|Jira:|<Claude Reviewed>|<GPT Reviewed>)")
BASIS_RE = re.compile(r"^\s*Basis:\s*(In-product|External|None)\b\s*[—–-]?\s*(.*)$", re.I | re.M)
IMAGE_EXT = re.compile(r"\.(jpe?g|png|gif|heic|webp)$", re.I)
LOG_EXT = re.compile(r"_log\.(txt|log|zip)$", re.I)
FAILURE_WORDS = re.compile(r"\b(fail(s|ed|ure)?|went wrong|couldn.t|error|refund(ed)?|charg(e|ed|es)|kept? (its )?credits|no reply|ends? (silently|with nothing))\b", re.I)
VIDEO_EXT = re.compile(r"\.(mp4|mov|m4v|webm|avi)$", re.I)
CHAIN = re.compile(r"\s(?:>|›|→|->)\s|\S(?:›|→)\S")
# text a step may legitimately carry with '>' in it: quoted labels and typed prompts
QUOTED = re.compile(r"「[^」]*」|“[^”]*”|\"[^\"]*\"|『[^』]*』")
PLACEHOLDERS = re.compile(r"\b(TBD|TODO|XXX|FIXME|\?\?\?|<[a-z ]+>)\b", re.I)
# tags, then a feature name, then a colon
SHORT_RE = re.compile(
    r"^(?P<product>[A-Z][A-Za-z\-]*)\s+(?P<version>\d+(?:\.\d+)+)\s+-\s+"
    r"(?P<tags>(?:\[[A-Za-z0-9_\-]+\])+)\s+"
    r"(?P<feature>[^:]{2,60}?):\s+(?P<symptom>\S.*)$"
)
# a feature segment that is really the start of a sentence
BAD_FEATURE_START = re.compile(
    r"^(the|a|an|when|after|if|no|not|cannot|can't|is|are|was|were|does|doesn't|do|"
    r"asks?|gives?|shows?|fails?|crashes?|produces?|returns?|happens?)\b", re.I)


class Report:
    def __init__(self):
        self.rows = []
    def add(self, level, key, msg, fix=None):
        self.rows.append((level, key, msg, fix))
    def err(self, key, msg, fix=None):
        self.add("ERROR", key, msg, fix)
    def warn(self, key, msg, fix=None):
        self.add("WARN", key, msg, fix)
    @property
    def errors(self):
        return [r for r in self.rows if r[0] == "ERROR"]
    @property
    def warnings(self):
        return [r for r in self.rows if r[0] == "WARN"]


def check_short(key, short, product, version, rep, features):
    if not short or not short.strip():
        rep.err(key, "Short Description is empty")
        return
    short = short.strip()
    if len(short) > MAX_SHORT:
        rep.err(key, f"Short Description is {len(short)} chars (hard cap {MAX_SHORT})",
                "restate; do not append a subordinate clause")
    elif len(short) > SOFT_SHORT:
        rep.warn(key, f"Short Description is {len(short)} chars (budget {SOFT_SHORT})")

    m = SHORT_RE.match(short)
    if not m:
        # work out which part is missing, so the message is actionable
        if not re.match(r"^[A-Z][A-Za-z\-]*\s+\d+(\.\d+)+\s+-\s+", short):
            rep.err(key, "Short Description is missing the '<PRODUCT> <VERSION> - ' prefix",
                    f"prepend '{product} {version} - '")
        if not re.search(r"\[[A-Za-z0-9_\-]+\]", short):
            rep.err(key, "Short Description carries no [source] tag",
                    "add [EDF] / [AIFound] / [MXFound]")
        if ":" not in short.split("]")[-1]:
            rep.err(key, "Short Description has NO FEATURE NAME "
                         "(nothing of the form '<Feature>: ' after the tags)",
                    "name the feature the user was in, then a colon")
        if not rep.rows or rep.rows[-1][1] != key:
            rep.err(key, "Short Description does not match "
                         "'<PRODUCT> <VERSION> - [tags] <Feature>: <symptom>'")
        return

    if m.group("product") != product:
        rep.err(key, f"product is {m.group('product')!r}, expected {product!r}")
    if m.group("version") != version:
        rep.err(key, f"version is {m.group('version')!r}, expected {version!r}")

    tags = re.findall(r"\[([A-Za-z0-9_\-]+)\]", m.group("tags"))
    if tags[0] not in SOURCE_TAGS:
        rep.warn(key, f"first tag [{tags[0]}] is not a known source tag {sorted(SOURCE_TAGS)}")
    langs = [t for t in tags[1:] if t not in TYPE_TAGS]
    for t in langs:
        if t not in MUI_LANGS:
            rep.err(key, f"[{t}] is not a valid type tag ({sorted(TYPE_TAGS)}) nor a language tag of mui.json "
                         f"({MUI_LANGS or 'no --mui given'})",
                    "MUI language tags come from the translation sheet or the user: ask, add it to mui.json, pass --mui")
    if len(tags) > 2 and not (langs and len(langs) == len(tags) - 1):
        rep.warn(key, f"{len(tags)} tags; the convention is [source] plus at most one [type]")

    feature = m.group("feature").strip()
    if BAD_FEATURE_START.match(feature):
        rep.err(key, f"feature segment {feature!r} reads as a sentence, not a feature name",
                "the token after the tags must begin a noun phrase ending in ':'")
    if feature != feature.strip() or "  " in feature:
        rep.warn(key, f"feature segment {feature!r} has odd whitespace")
    if features is not None and feature not in features:
        rep.warn(key, f"feature {feature!r} is not in the known-feature list",
                 "check it against the app's own on-screen name")
    if feature.islower():
        rep.warn(key, f"feature {feature!r} is all lower case; use the app's own capitalisation")

    symptom = m.group("symptom").strip()
    if symptom.endswith("."):
        rep.warn(key, "symptom ends with a full stop; house style has none")
    if PLACEHOLDERS.search(short):
        rep.err(key, "Short Description still contains a placeholder")
    return tags


def check_steps(key, steps, rep):
    """Reviewer rule (2026-10-21): each numbered step is one action on its own line."""
    for m in re.finditer(r"^\s*(\d+)\.\s*(.*)$", steps, re.M):
        n, text = m.group(1), QUOTED.sub("「」", m.group(2))
        if CHAIN.search(text):
            rep.err(key, f"Repro step {n} chains actions with '>' / '›' / '→': {m.group(2).strip()[:60]!r}",
                    "one action per step: 'Mine > Credits > Details' becomes Tap Mine / Tap Credits / Tap Details")
        if re.search(r"(?:[.;,]\s+|\s{2,})\d+\.\s+[A-Z]", text):
            rep.err(key, f"Repro step {n} holds several numbered steps on one line: {m.group(2).strip()[:60]!r}",
                    "put every step on its own line")
        elif re.search(r",\s*(?:and\s+)?then\s|;\s*then\s", text, re.I):
            rep.warn(key, f"Repro step {n} looks like two actions ('then'): {m.group(2).strip()[:60]!r}",
                     "split it into one numbered step per action")


def check_basis(key, tags, note, belong, rep, allow_agent_ux):
    """UX basis rule (RD, 2026-10-21): the type tag follows what the expectation rests on."""
    tags = tags or []
    ux = "UX" in tags[1:]
    basis = [(b.group(1).capitalize() if b.group(1).lower() != "in-product" else "In-product",
              b.group(2).strip()) for b in BASIS_RE.finditer(note)]
    kinds = {k for k, _ in basis}
    for l in re.findall(r"^\s*Basis:.*$", note, re.M):
        if not BASIS_RE.match(l):
            rep.err(key, f"Basis line must start 'In-product —', 'External —' or 'None —': {l.strip()[:60]!r}")
    for k, text in basis:
        if k != "None" and len(text) < 8:
            rep.err(key, f"Basis: {k} names no feature / product and document",
                    "e.g. 'Basis: In-product — Text to Image: Stop keeps the credits (Spec Link 8/E Stop)'")
    if tags and tags[0] == "AIAgent":
        # user, 2026-11-11: a user-experience problem that goes only to PM for a decision is [AIAgent][UX], owner PM
        if ux and belong != "PM" and not allow_agent_ux:
            rep.err(key, "[AIAgent][UX] is only for a PM decision: BugBelong must be PM (user, 2026-11-11)",
                    "a UX problem PM must decide → BugBelong PM; one RD fixes → [AIAgent][UI] or [AIAgent] (Functional), owner RD")
        if kinds & {"External", "None"} and not allow_agent_ux:
            rep.err(key, "[AIAgent] entry rests on another product or on nothing — not a spec-driven bug",
                    "hold it and raise it as an exploration (AIFound) UX finding or a PM question")
    if ux and tags[0] == "AIAgent":
        pass    # reported above; with --allow-agent-ux (revert) spec-driven UX rests on its Spec Link
    elif ux:
        if not kinds & {"External", "None"}:
            rep.err(key, "[UX] entry has no 'Basis: External — …' or 'Basis: None — …' Note line",
                    "say which other product it is compared to (with a link), or 'None — PM decision requested'; "
                    "if it rests on a spec or on another feature of this app it is Functional or [UI], not [UX]")
        if "In-product" in kinds:
            rep.err(key, "[UX] entry cites an in-product reference — that makes it Functional or [UI] (owner RD)",
                    "drop [UX], keep the 'Basis: In-product — …' line")
        if belong and belong != "PM":
            rep.warn(key, f"[UX] entry is owned by {belong}; UX findings go to PM for a decision")
    elif kinds & {"External", "None"} and tags[:1] != ["AIAgent"]:
        rep.err(key, "entry rests on another product or on nothing but is not tagged [UX]",
                 "an expectation with no spec / in-product basis is a UX call for PM: tag [UX], owner PM")


def check_mui(key, tags, note, rep):
    """MUI entries (user, 2026-11-24): [MUI] for every language, else one tag per language; truncation per language."""
    tags = tags or []
    langs = [t for t in tags[1:] if t not in TYPE_TAGS]
    has_mui = "MUI" in tags[1:]
    lines = re.findall(r"^\s*MUI:\s*(.*)$", note, re.M)
    if not lines:
        if has_mui or langs:
            rep.err(key, "MUI-tagged entry has no 'MUI:' Note line",
                    "add 'MUI: translation — JPN, DEU' / 'MUI: translation — all' / 'MUI: truncation — DEU' after Device:")
        return
    if len(lines) > 1:
        rep.err(key, "more than one 'MUI:' Note line; one kind per bug")
    m = re.match(r"(translation|truncation)\s*[—–-]\s*(.+)$", lines[0].strip(), re.I)
    if not m:
        rep.err(key, f"MUI line must read 'MUI: translation|truncation — <tags or all>': {lines[0].strip()[:60]!r}")
        return
    kind = m.group(1).lower()
    listed = [x for x in re.split(r"[,\s]+", m.group(2).strip()) if x]
    other = [t for t in tags[1:] if t in TYPE_TAGS and t != "MUI"]
    if other:
        rep.err(key, f"MUI entry carries {['[' + t + ']' for t in other]}; MUI bugs take [MUI] or language tags only")
    if not has_mui and not langs:
        rep.err(key, "entry has a 'MUI:' line but its Short Description has neither [MUI] nor language tags")
    if has_mui and langs:
        rep.err(key, "Short Description has both [MUI] and language tags; [MUI] means every language")
    if [x.lower() for x in listed] == ["all"]:
        if kind == "truncation":
            rep.err(key, "a truncation bug names one language (one bug per language), not 'all'")
        elif not has_mui:
            rep.err(key, "translation missing in every language is tagged [MUI]")
        return
    if has_mui:
        rep.err(key, "[MUI] is only for a translation missing in every implemented language",
                "tag the languages it misses instead: [AIAgent][JPN][DEU]")
    if set(listed) != set(langs):
        rep.err(key, f"MUI line names {listed} but the Short Description tags {langs}")
    if kind == "truncation" and len(listed) != 1:
        rep.err(key, f"truncation bug names {len(listed)} languages; file one bug per language")
    if kind == "translation" and MUI_LANGS and set(listed) >= set(MUI_LANGS):
        rep.err(key, "translation missing in every implemented language: tag it [MUI] and write 'MUI: translation — all'")
    if MUI_LANGS and [t for t in MUI_LANGS if t in langs] != [t for t in langs if t in MUI_LANGS]:
        rep.warn(key, f"language tags not in mui.json order {MUI_LANGS}")


ASK_ONLY_RE = re.compile(r"\b(PM|Design|RD)\s+(to|should|must|needs? to)\s+(decide|choose|rule|confirm)\b"
                         r"|\bdecide\s+whether\b", re.I)
PROPOSAL_RE = re.compile(r"^\s*Proposal\s*:", re.I)


def check_proposal(key, expect, tags, belong, rep):
    """PM decisions propose a solution (user, 2026-11-27): the Expect Result of an entry that asks for a decision
    states the behaviour QA proposes ('Proposal: …'), never only 'PM to decide whether …'."""
    body = expect.split("[AI Recommendation]", 1)[0]
    prose = [l.strip() for l in body.split("\n")
             if l.strip() and not SUMMARY_RE.match(l.strip()) and not re.fullmatch(r"(\{[^}]+\}\s*)+", l.strip())
             and not l.strip().startswith("Spec string")]
    has_proposal = any(PROPOSAL_RE.match(l) for l in prose)
    asks = [l for l in prose if ASK_ONLY_RE.search(l) and not PROPOSAL_RE.match(l)]
    fix = ("state the solution QA proposes as the expected behaviour, e.g. 'Proposal: Back from My Artwork returns "
           "to the Menu it was opened from (PM to confirm).' / 摘要：建議：…（請 PM 確認）; reasoning in the QA note")
    if asks and not has_proposal:
        rep.err(key, "Expect Result only asks for a decision — propose a solution (user, 2026-11-27)", fix)
    elif (tags or [])[:1] == ["AIAgent"] and "UX" in (tags or [])[1:] and belong == "PM" and not has_proposal:
        rep.err(key, "[AIAgent][UX] PM decision has no 'Proposal:' Expect Result (user, 2026-11-27)", fix)


def check_desc(key, desc, version, rep, files, upload_dir, tags=None, belong=None,
               allow_agent_ux=False, videos_requested=False, no_link_ok=False):
    if not desc or not desc.strip():
        rep.err(key, "Description is empty")
        return
    # sections present and in order
    pos = []
    for sec in SECTIONS:
        i = desc.find("\n" + sec) if not desc.startswith(sec) else 0
        if i < 0:
            rep.err(key, f"Description has no {sec!r} section")
            pos.append(None)
        else:
            pos.append(i)
    known = [p for p in pos if p is not None]
    if known != sorted(known):
        rep.err(key, "Description sections are out of order; "
                     "expected Repro Steps / Result / Expect Result / Note")

    def section(name, nxt):
        i = desc.find(name)
        if i < 0:
            return ""
        j = desc.find(nxt, i) if nxt else len(desc)
        return desc[i + len(name):j if j > 0 else len(desc)]

    steps = section("Repro Steps:", "\nResult:")
    result = section("\nResult:", "\nExpect Result:")
    expect = section("\nExpect Result:", "\nNote:")
    note = section("\nNote:", None)

    if not re.search(r"^\s*1\.\s*Launch", steps, re.M):
        rep.warn(key, "Repro Steps do not start with '1. Launch the APP'")
    nsteps = len(re.findall(r"^\s*\d+\.\s", steps, re.M))
    if nsteps < 2:
        rep.err(key, f"only {nsteps} numbered repro step(s)")
    check_steps(key, steps, rep)

    # the at-a-glance rule — calibrated 2026-09-16 on TR260915-0007, the batch managers and
    # RDs named as the format to copy: Result and Expect Result are each ONE short English
    # sentence ("The icon of an Error task is blurry" / "Should be clearly"), followed here by
    # one 正體中文 摘要 line. Anything longer is analysis, and analysis goes in the QA note.
    for label, body in (("Result", result), ("Expect Result", expect)):
        body = body.split("[AI Recommendation]", 1)[0]      # suggested strings are exempt
        nonblank = [l.strip() for l in body.split("\n") if l.strip()]
        if not nonblank:
            rep.err(key, f"{label} is empty")
            continue
        summaries = [l for l in nonblank if SUMMARY_RE.match(l)]
        prose = [l for l in nonblank
                 if not SUMMARY_RE.match(l)
                 and not re.fullmatch(r"(\{[^}]+\}\s*)+", l)
                 and not l.startswith("Spec string")]   # accepts both "Spec string:" and the richer "Spec string (<sheet>):" form verify_ebug_drafts.py checks against the transcript

        if not prose:
            rep.err(key, f"{label} has no English sentence")
        else:
            if SUMMARY_RE.match(nonblank[0]):
                rep.err(key, f"{label} opens with the 摘要 line — the English sentence comes first",
                        "English sentence, then 摘要：<正體中文>, then the {screenshot} line")
            if len(prose) > MAX_PROSE_LINES:
                rep.err(key, f"{label} has {len(prose)} English lines (cap {MAX_PROSE_LINES})",
                        "one flat sentence; move corroboration and reasoning to the QA note")
            first = prose[0]
            if len(first) > MAX_FIRST_LINE:
                rep.err(key, f"{label} sentence is {len(first)} chars (cap {MAX_FIRST_LINE}) — "
                             "it must read at a glance",
                        "cut to the defect itself, e.g. 'The icon of an Error task is blurry'")
            total = sum(len(l) for l in prose)
            if total > MAX_FIELD:
                rep.err(key, f"{label} English text is {total} chars (cap {MAX_FIELD})")
            if len(re.findall(r"[.!?](\s|$)", " ".join(prose))) > 2:
                rep.warn(key, f"{label} holds more than two sentences — TR260915-0007 style is one")

        if not summaries:
            rep.err(key, f"{label} has no 摘要 line",
                    "add one sentence of 正體中文（台灣用語）: '摘要：上滑後小捷徑未收合。'")
        elif len(summaries) > 1:
            rep.err(key, f"{label} has {len(summaries)} 摘要 lines — exactly one")
        else:
            zh = SUMMARY_RE.sub("", summaries[0]).strip()
            if not zh:
                rep.err(key, f"{label}'s 摘要 line is empty")
            elif len(zh) > MAX_SUMMARY:
                rep.err(key, f"{label}'s 摘要 is {len(zh)} chars (cap {MAX_SUMMARY})")
            elif not re.search(r"[\u4e00-\u9fff]", zh):
                rep.err(key, f"{label}'s 摘要 contains no Chinese; it must be 正體中文（台灣用語）")

    check_proposal(key, expect, tags, belong, rep)

    note_lines = [l for l in note.split("\n") if l.strip()]
    # a reviewer-requested comparison (user, 2026-11-25): 'Comparison: …' then one '- <item>: …' row per
    # line; the rows are data, not Note lines, and do not count against the cap
    kept, in_cmp = [], False
    for l in note_lines:
        if l.strip().startswith("Comparison:"):
            in_cmp = True
            kept.append(l)
        elif in_cmp and l.strip().startswith("- "):
            continue
        else:
            in_cmp = False
            kept.append(l)
    note_lines = kept
    # a Spec Link's URL sits on its own line (user, 2026-11-11); it does not count against the cap
    if len([l for l in note_lines if not URL_LINE.match(l)]) > MAX_NOTE_LINES:
        rep.err(key, f"Note has {len(note_lines)} lines (cap {MAX_NOTE_LINES}) — "
                     "only Device / Spec Link / <Claude Reviewed> belong here",
                "move the rest into the QA-note blockquote above the entry")
    for l in note_lines:
        if not NOTE_LINE.match(l):
            rep.err(key, f"Note line not allowed: {l.strip()[:60]!r}",
                    "Note holds Device / Spec Link / Basis / Related / <Claude Reviewed> only")
    if not re.search(r"^\s*Device:\s*\S", note, re.M):
        rep.err(key, "Note has no 'Device:' line")
    # reviewer rule (2026-10-21): every entry links the spec used as the reference
    # each Spec Link is its label line plus, for a URL, the URL alone on the next line
    links = [m.group(1) + (" " + m.group(2) if m.group(2) else "")
             for m in re.finditer(r"^\s*Spec Link:\s*(.*)$(?:\n\s*(https?://\S+)\s*$)?", note, re.M)]
    for m in re.finditer(r"^\s*Spec Link:\s*(.*)$", note, re.M):
        if re.search(r"https?://", m.group(1)):
            rep.err(key, f"Spec Link has its URL on the same line: {m.group(1).strip()[:60]!r}",
                    "end the label with ' -' and put the URL alone on the next line (user, 2026-11-11)")
    for i, l in enumerate(note_lines):
        if URL_LINE.match(l):
            prev = note_lines[i - 1] if i else ""
            if not prev.strip().startswith("Spec Link:"):
                rep.err(key, f"URL line in Note not under a Spec Link: {l.strip()[:60]!r}")
    if not links and not no_link_ok:
        rep.err(key, "Note has no 'Spec Link:' line — every bug carries its link",
                "Figma URL with node-id for the screen it is about (PDF name + board ID only when no URL exists)")
    for l in links:
        if not l.strip() or re.match(r"(none|n/?a|-|—)\b", l.strip(), re.I):
            if not no_link_ok:
                rep.err(key, f"Spec Link is empty or 'none': {l.strip()[:60]!r}",
                        "link the sheet for the screen concerned; ask the reviewer for one if none exists")
        elif not re.search(r"https?://|\.(pdf|xlsx|xls|csv)\b", l, re.I):
            rep.err(key, f"Spec Link has neither a URL nor a PDF (or translation sheet) name: {l.strip()[:60]!r}")
        elif "figma.com" in l and "node-id=" not in l:
            rep.warn(key, "Figma Spec Link has no node-id")
    check_basis(key, tags, note, belong, rep, allow_agent_ux)
    check_mui(key, tags, note, rep)
    if "<Claude Reviewed>" not in note and "<GPT Reviewed>" not in note:
        rep.err(key, "Note has no reviewer marker (<Claude Reviewed>)")
    for banned in ("not re-tested", "could not verify", "confidence:"):
        if banned in note.lower():
            rep.warn(key, f"Note contains QA-internal text ({banned!r}); "
                          "move it to the review page, not the ticket")
    # Spec Link lines quote real sheet names, some of which contain "(TBD)" — e.g.
    # "Template Page - Launcher supports banner (TBD) (8_E)". Don't flag those.
    if PLACEHOLDERS.search("\n".join(l for l in desc.split("\n")
                                      if not l.strip().startswith("Spec Link:"))):
        rep.err(key, "Description still contains a placeholder (TBD/TODO/<...>)")

    # inline references vs actual attachments
    refs = set(re.findall(r"\{([^}]+)\}", desc))
    files = set(files or [])
    for r in refs:
        if r not in files:
            rep.err(key, f"inline reference {{{r}}} is not in this bug's attachment list",
                    "attach it, or remove the reference before filing")
        if not r.startswith(version + "_"):
            rep.warn(key, f"attachment {r!r} is not prefixed with the version {version!r}")
        if upload_dir and not os.path.exists(os.path.join(upload_dir, r)):
            rep.err(key, f"attachment {r!r} does not exist in {upload_dir}")
    for f in files - refs:
        rep.warn(key, f"attachment {f!r} is attached but never referenced in the body")
    # reviewer rule (2026-10-21): an image on every bug; logs when they show the cause; no video
    # unless the user asked for one
    if not any(IMAGE_EXT.search(r) for r in refs):
        rep.err(key, "no image in the body — every bug cites at least one {<ver>_<slug>.jpg}",
                "attach a red-boxed frame and cite it under Result")
    # user rule (2026-10-27): every failure-related entry carries the log excerpt of that failure
    result = desc.split("Expect Result:")[0]
    if FAILURE_WORDS.search(result) and not any(LOG_EXT.search(r) for r in refs):
        rep.err(key, "failure-related entry without a log excerpt — cite {<ver>_<slug>_log.txt} under Result",
                "slice the failure's time window from the pulled log (log-slice.ts), scrub it, attach and cite it")
    for r in refs | files:
        if VIDEO_EXT.search(r) and not videos_requested:
            rep.err(key, f"video attachment {r!r} — videos are attached only when the user asks for them",
                    "drop it (keep the recording locally), or re-run with --videos-requested once the user asked")


def check_meta(key, e, rep, allow_s4=False):
    sev = e.get("sev")
    if sev not in (1, 2, 3, 4, 5):
        rep.err(key, f"Severity {sev!r} is not 1-5")
    elif sev == 1:
        rep.warn(key, "Severity 1 is crash / data loss / flow-blocking only — confirm it clears that bar")
    elif sev == 4 and not allow_s4:
        rep.err(key, "Severity 4 is never filed by AI (user, 2026-12-23)",
                "move it to the Not raised table; S2 if the spec states it; --allow-s4 only for one the user named")
    elif sev == 3 and re.search(r"^Spec string:", e.get("desc") or "", re.M):
        rep.warn(key, "Severity 3 with a 'Spec string:' — what the spec defines explicitly is Severity 2 (user, 2026-12-23)")
    belong = e.get("belong")
    if belong in BELONGS_OLD:
        rep.err(key, f"BugBelong {belong!r} matches no web-form option; use {BELONGS_OLD[belong]!r}")
    elif belong not in BELONGS_WEB:
        rep.err(key, f"BugBelong {belong!r} is not a valid value")
    out, times = e.get("out"), e.get("times")
    for name, v in (("ReproduceOut", out), ("ReproduceTimes", times)):
        if not isinstance(v, int) or v < 0:
            rep.err(key, f"{name} {v!r} is not a non-negative integer")
    if isinstance(out, int) and isinstance(times, int):
        if times == 0:
            rep.err(key, "ReproduceTimes is 0 — the finding was never exercised")
        elif out > times:
            rep.err(key, f"reproduce probability is {out}/{times}, which is impossible")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("bodies")
    ap.add_argument("--product", required=True, help="PDR-I / PDR-A / PHD")
    ap.add_argument("--version", required=True, help="16.8.0")
    ap.add_argument("--upload-dir", default=None,
                    help="folder the attachments live in; existence is checked when given")
    ap.add_argument("--features", default=None,
                    help="optional newline-separated list of valid on-screen feature names")
    ap.add_argument("--strict", action="store_true", help="treat warnings as failures")
    ap.add_argument("--videos-requested", action="store_true",
                    help="the user explicitly asked for video attachments on this batch")
    ap.add_argument("--allow-agent-ux", action="store_true",
                    help="permit [AIAgent][UX] (revert switch for the 2026-10-21 RD rule)")
    ap.add_argument("--mui", default=None,
                    help="the feature's mui.json: language tags MUI entries may carry (spec-agent-v2 references/mui.md)")
    ap.add_argument("--no-link-ok", default="", type=lambda v: {k for k in v.split(",") if k},
                    help="comma-separated keys the reviewer approved without a Spec Link (record it in decisions.md)")
    ap.add_argument("--allow-s4", default="", type=lambda v: {k for k in v.split(",") if k},
                    help="comma-separated keys of S4 findings the user named to be filed (record it in decisions.md)")
    a = ap.parse_args()

    if a.mui:
        cfg = json.load(open(a.mui, encoding="utf-8"))
        if cfg.get("languages") == "product":   # the product's list (library/<product>/product.json › mui)
            prod = json.load(open(os.path.join(os.path.dirname(os.path.abspath(a.mui)), "..", "product.json"), encoding="utf-8"))
            cfg = {**prod.get("mui", {}), **{k: v for k, v in cfg.items() if k != "languages"}, "languages": prod.get("mui", {}).get("languages", [])}
        base = cfg.get("base", "en")
        MUI_LANGS[:] = [l["tag"] for l in cfg.get("languages", []) if l.get("tag") and l.get("code") != base]
    data = json.load(open(a.bodies, encoding="utf-8"))
    if isinstance(data, list):
        data = {str(i + 1): e for i, e in enumerate(data)}
    rep = Report()

    features = None
    if a.features:
        features = {l.strip() for l in open(a.features, encoding="utf-8") if l.strip()}

    seen = {}
    for key, e in data.items():
        short = (e.get("short") or "").strip()
        tags = check_short(key, short, a.product, a.version, rep, features)
        check_desc(key, e.get("desc", ""), a.version, rep, e.get("files"), a.upload_dir,
                   tags=tags, belong=e.get("belong"), allow_agent_ux=a.allow_agent_ux,
                   videos_requested=a.videos_requested, no_link_ok=key in a.no_link_ok)
        check_meta(key, e, rep, allow_s4=key in a.allow_s4)
        norm = re.sub(r"\s+", " ", short.lower())
        if norm and norm in seen:
            rep.err(key, f"Short Description is identical to {seen[norm]}")
        seen[norm] = key

    width = max((len(k) for k in data), default=4)
    for level, key, msg, fix in rep.rows:
        mark = "✖" if level == "ERROR" else "⚠"
        print(f"{mark} {level:5} {key:<{width}}  {msg}")
        if fix:
            print(f"{'':>{width + 10}}  → {fix}")

    n = len(data)
    print(f"\n{n} bug(s) checked — {len(rep.errors)} error(s), {len(rep.warnings)} warning(s)")
    if rep.errors:
        print("DO NOT FILE. Fix the errors and re-run.")
        return 1
    if rep.warnings and a.strict:
        print("DO NOT FILE (--strict). Resolve the warnings and re-run.")
        return 1
    print("Format OK — clear to file.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
