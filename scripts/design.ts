// Design check (figma skill, references/conformance.md): one command for every step after the Figma read.
// Usage: node scripts/design.ts <product>/<feature> <ios|android|pc|mac> <command> …
//   plan [--skip <board or screen ids> --skip-reason "<why>"]
//                     build design/plan.json (lib/design-plan.ts): each Design screen with the row that reaches it.
//                     Every other command builds it again first when the table, the traces or the Figma read changed.
//   scope [file]      apply a Plan-view scope block (sent by its Save, or pasted from a file or stdin): screens or boards
//                     excluded with a reason or included again, and the scope marked reviewed; `both` in its header
//                     applies it to every platform of the feature with a design plan
//   screens [TC-… | --left <run dir>]
//                     the screens a row reaches, to capture while it runs (id, name, fit); without a row, every
//                     routed screen in journey order with its row or Design path (what a design pass walks); --left:
//                     only those the run has not captured (a design pass after a spec agent v2 run walks just these).
//                     In a spec agent v2 run the device scripts capture a row's screens on their own (`case ID` arms
//                     lib/design-watch.ts); this list is for the ones they could not match.
//   check <run dir> [--screen <id,…>] [--recheck <earlier run>] [--build <version (build)>] [--standard | --full]
//                     measure every new capture (below) and draw its sheet. The full check is the default (user,
//                     2026-11-19): the words (`copy`) and each text's place on the screen (`position`) are items,
//                     beside layout, size, weight and colour. --standard: the standard check (user, 2026-11-06),
//                     only when asked for: words and a text's own place are not items. The run keeps the rule set it
//                     was last checked with (compare.json `rules`) until the other flag; a run checked before
//                     2026-11-19 with no `rules` in its compare.json was checked standard and stays so
//   settle <run dir>  merge the two review passes into design/findings.json
//   decide [file]     apply a Design-tab decisions block (sent by its Save, or pasted from a file or stdin) to the runs' findings
//   ebugs <run dir>   write design/ebug-findings.md: the settled bugs ticked for filing (all bugs with --all), each with
//                     its row's steps, Figma vs app, the Figma link and the sheet, for spec-agent-v2 references/ebugs.md
//   status [run dir]  where the design check stands and the next step (default: the newest run with captures)
// Run dirs may be given as a folder name under <table>/runs/.
//
// check: for every screen in <run dir>/design/captures.jsonl (device.ts design; the newest whole-screen capture per
// screen and the scrolled parts taken after it), compares the Figma screen (figma-source out/<board>.json, every
// visible node inside it) with the app's page source and screenshot, and writes <run dir>/design/compare.json
// (committed) with one candidate per difference. Exact data first (user, 2026-11-04): Figma's texts, fonts, colours
// and glyph bounds come from the source read; the app's texts, bounds and, on Android, layers (drawing order) and
// keyboard (its window) from the page source; on Android with the debuggable build, each text's colour, size (sp),
// weight and lines and each fill's colour and corner radius from the app's own view data taken with the capture
// (lib/android-views.ts, `src: app` on the candidate; REQ-086); otherwise the screenshot gives colours as drawn and, by OCR (macOS Vision,
// scripts/ocr-images.swift, cached in committed files), only what no dump holds: glyph bounds for lines, size and
// position, and a cross-check of the layers (details at measure() and ocrPass()). Every colour compared is also
// sampled as drawn on both images and listed beside the value set (`drawn`; user, 2026-11-05).
//   state     under 40 % of the frame's short texts were found (another state), the keyboard is up where the frame has
//             it down (or the other way), or the screen kept moving while it was captured                  major
//   appearance the frame is dark and the capture light (or the other way)                                     major
//   (the full check, the default again since 2026-11-19; with --standard, as from 2026-11-06 to 2026-11-19, there is
//   no `copy` and no `position`: a text's words and its own place are not checked, and a text is paired by its words,
//   else by its place: the app text on the same line where Figma draws it):
//   copy      a Figma text paired with app text of other words (most similar, or on its line), or one holding the
//             other, or a number in another format (a date's digit counts)                         major (minor: part, format)
//   position  an exactly matched text more than 4 pt from where Figma puts it, after the projection     minor)
//   missing   a Figma text with no app text with its words nor on its line; long sample text (> 60 characters) is
//             `sample`, info                                                                                major
//   truncated the app text ends in an ellipsis Figma does not have, or runs past the screen edge           major
//   lines     the app text takes more (or fewer) lines than Figma: wrapping (lines read on the screenshot)  minor
//   size      the app's size in sp 6 % (and 0.5 sp) off Figma's points (view data), else a text wider or narrower
//             (same characters), or taller or shorter, than this platform draws Figma's font (sizeCands)      minor
//   weight    the app's font weight 100 or more from Figma's (view data)                                   minor
//   radius    a fill's corner radius over 2 dp from Figma's (view data)                                     minor
//   padding   a text's letters' inset to the edge of its box (button, chip, card, tag) off Figma's (layoutJudge) minor
//   align     a text Figma centres in its box off centre (layoutJudge)                                    minor
//   border    the box's border drawn differently (borderCands)                                            minor
//   spacing   the gap between neighbouring buttons off Figma's (layoutCands)                              minor
//   colour    a filled shape (button, chip, card, badge) ΔE > 12 from its Figma fill, or a text ΔE > 18   minor
//   control   an unlabelled control of the inventory (icon) with no tappable app element where it is drawn major
//   unspecced a tappable app control (Android: clickable, enabled, not under a later layer) where Figma draws nothing
//             of about its size: not in the Design, or drawn elsewhere (ported from rdqe-spec-contract-agent)  minor
//   extra     short app text (≤ 40 characters) Figma does not draw on the screen                            info
// Scrolled parts (device.ts design <id> --part 2…) add their texts to copy / missing / extra only.
// Projection: Figma's frame width maps to the phone's window width (one scale for x and y); texts in the upper half
// are measured from the top and those in the lower half from the bottom, each half shifted by the median offset of its
// exactly matched texts (safe areas and status bars differ by phone), and across by the median offset of the
// left-aligned ones; the fit places shapes and icons (a text's own residual is kept on the pair, never an item). A half with under 2 anchors, or anchors spread over 6 pt, has no fit (shapes there take the nearest text's offset). System chrome (status bar,
// home indicator, keyboard instances) is left out. Candidate ids are `<kind>:<node>` (`extra:<text>`), so they stay
// the same when the check runs again and on the next build.
// Not measured (the reviewers look at the sheet): icons' drawing, images, font family, shadow; without view data, font
// weight and radius (only `size` hints at them).
// Each screen also gets screenshots/design/<id>-sheet.png (local): the Figma crop and the app screenshot side by side at
// the same width with every candidate numbered on both, the one image a reviewer reads per screen.
// --recheck <earlier run>: each bug settled there on a screen measured now is `fixed` (its candidate is gone), `still`
// or `check` (a visual item: the reviewers look again); kept in compare.json per screen, shown on the Design tab.
// The build comes from the run's run-state.md (or --build).
// settle: the same verdict on both passes stands; any disagreement, or an item one pass skipped, becomes `question`;
// a user decision already in findings.json is kept.
import { spawnSync } from 'node:child_process';
import { PYTHON } from './lib/python.ts';
import { createHash } from 'node:crypto';
import { appendFileSync, copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { normLabel } from './lib/coverage.ts';
import { appElements, figmaScreen, keyboardInSource, type Box } from './lib/design-match.ts';
import type { ViewFill, ViewText, Views } from './lib/android-views.ts';
import { capturedScreens, darkFill, darkShot } from './lib/design-watch.ts';
import { planFresh, buildPlan, gapLine, kept, planPath, summary } from './lib/design-plan.ts';
import { designSource } from './lib/design-home.ts';
import { ROOT, arg, assertIds, featureDir, twinPlatform, readTable, tableDir, writeJson, writeJsonRows } from './lib/library.ts';

const [feature, platform, cmd, target] = process.argv.slice(2);
assertIds(feature, platform);
// a feature whose Design file a design home checks for it (user, 2026-12-08, lib/design-home.ts) has no check of its own
{ const src = designSource(feature, platform); if (src.home) { console.error(`${feature}'s design check is kept in the design home ${src.feature} (its feature.json › design_for): run design.ts ${src.feature} ${platform} ${process.argv.slice(4).join(' ')}`.trim()); process.exit(2); } }
const table = tableDir(feature, platform), runsDir = join(table, 'runs');
const shown = (p: string) => p.startsWith(ROOT) ? p.slice(ROOT.length + 1) : p;
const read = (p: string): any => JSON.parse(readFileSync(p, 'utf8'));
const runOf = (r: string) => existsSync(r) ? r : join(runsDir, r);
const OTHER = /^n\/a:\s*other feature\b/i;
const KINDS = ['state', 'appearance', 'copy', 'missing', 'truncated', 'lines', 'size', 'weight', 'radius', 'padding', 'align', 'border', 'spacing', 'colour', 'control', 'unspecced', 'extra', 'sample', 'position'];
const USAGE = 'Usage: node scripts/design.ts <product>/<feature> <ios|android|pc|mac> plan | screens <TC-…> | check <run dir> | settle <run dir> | decide [file] | scope [file] | ebugs <run dir> | status [run dir]';
// the newest run folder holding design captures
const newestRun = () => existsSync(runsDir) ? readdirSync(runsDir).filter(d => existsSync(join(runsDir, d, 'design', 'captures.jsonl'))).sort().at(-1) : undefined;
const needsRun = ['check', 'settle', 'ebugs'].includes(cmd);
if (needsRun && !target) { console.error(USAGE); process.exit(2); }
// status with no run and none with captures has no run dir (runOf('') would be runs/ itself, and the activity log
// below would make a stray runs/design/ folder)
const statusRun = cmd === 'status' ? target ?? newestRun() : undefined;
const runDir = needsRun ? runOf(target) : statusRun ? runOf(statusRun) : '';
const designDir = join(runDir, 'design');
// design work on a run, for the Design tab's token use (design-page.ts): one line per command in design/activity.log
if (runDir && existsSync(runDir)) { mkdirSync(designDir, { recursive: true }); appendFileSync(join(designDir, 'activity.log'), `${new Date().toISOString()} ${cmd} ${process.argv.slice(5).join(' ').slice(0, 80)}\n`); }
// Shared captures (user, 2026-11-03): the full screenshot and page source stay local (screenshots/design/), and check
// commits a compact copy beside the results (design/captures/<id>.webp, 750 px wide, and <id>.xml), so a computer that
// pulls the run can check again, draw the sheets, review and show the Design tab without the phone's files.
const sharedOf = (local: string, ext: string) => join(designDir, 'captures', basename(local).replace(/\.(png|xml)$/, ext));
const imageOf = (rel: string) => existsSync(join(runDir, rel)) ? join(runDir, rel) : sharedOf(rel, '.webp');
const sourceOf = (rel: string) => existsSync(join(runDir, rel)) ? join(runDir, rel) : sharedOf(rel, '.xml');

if (cmd === 'plan') {
  // --skip <ids> replaces the skip list; --also-skip <ids> adds to it (a frame not taken as a screen, REQ-030)
  const old = existsSync(join(table, 'design', 'plan.json')) ? read(join(table, 'design', 'plan.json')) : null;
  const also = arg('also-skip')?.split(',').filter(Boolean);
  const skip = also ? [...new Set([...(old?.skip ?? []), ...also])] : arg('skip')?.split(',').filter(Boolean);
  const reason = arg('skip-reason'), reasons = { ...(old?.skip_reasons ?? {}), ...((also ?? skip) && reason ? Object.fromEntries((also ?? skip)!.map(id => [id, reason])) : {}) };
  // --as-screen <ids>: frames listed under not_screens that are screens after all (a close-up drawn as its own board,
  // a GROUP): planned as partial screens, no Figma call (2026-11-19)
  const asScreen = arg('as-screen')?.split(',').filter(Boolean);
  // --route <screen id>=<TC-…>[,…]: the row that reaches a screen the plan found no route for (kept on every rebuild)
  const route = Object.fromEntries((arg('route') ?? '').split(',').filter(Boolean).map(x => x.split('=')));
  const plan = buildPlan(feature, platform, { ...kept(old), skip: skip ?? old?.skip, skipReason: (also ? old?.skip_reason : reason) ?? old?.skip_reason ?? undefined, reasons,
    ...(asScreen ? { asScreens: [...new Set([...(old?.as_screens ?? []), ...asScreen])] } : {}), routes: { ...(old?.routes ?? {}), ...route } });
  console.log(`${shown(join(table, 'design', 'plan.json'))}: ${summary(plan)}`);
  if (gapLine(plan.source_gaps)) console.log(`  SOURCE READ NOT COMPLETE: ${gapLine(plan.source_gaps)}`);
  for (const e of plan.screens.filter((e: any) => e.status === 'no-route').slice(0, 15)) console.log(`  no route: ${e.id} ${e.name} (${e.board_name}) — ${e.why}`);
} else if (cmd === 'screens' && (!target || target === '--left')) {
  // every routed screen in journey order: what a design pass walks (rows first, then the Design-arrow paths); with
  // --left <run>, only those that run has not captured (a spec agent v2 run's automatic captures already cover the rest)
  const plan = planFresh(feature, platform), left = target === '--left' ? process.argv[6] : '';
  if (target === '--left' && !left) { console.error('screens --left <run dir>'); process.exit(2); }
  const done = left ? capturedScreens(runOf(left)) : new Set<string>();
  if (left) console.log(`${done.size} screen(s) already captured in ${basename(runOf(left))}; the ${plan.screens.filter((x: any) => x.status === 'routed' && !done.has(x.id)).length} left:`);
  const st = frameState(plan);
  for (const s of plan.screens.filter((x: any) => x.status === 'routed' && !done.has(x.id)))
    console.log(`${s.id}  ${s.name} (${s.board_name}) · ${s.route.case ? `${s.route.case}, fit ${s.route.fit}` : `Design ${s.route.fit}: ${s.route.action}`}${s.gap ? ' · gap in the table' : ''} · ${st(s)}`);
} else if (cmd === 'screens') {
  const plan = planFresh(feature, platform);
  for (const id of plan.by_case[target ?? ''] ?? []) {
    const s = plan.screens.find((x: any) => x.id === id);
    console.log(`${s.id}  ${s.name} (${s.board_name}) · fit ${s.route.fit}${s.route.fit === 'low' ? ': bring about the state its name says' : ''} · ${frameState(plan)(s)}`);
  }
  if (!plan.by_case[target ?? '']) console.log(`${target}: no Design screen to capture`);
} else if (cmd === 'check') measure();
else if (cmd === 'settle') settle();
else if (cmd === 'decide') decide();
else if (cmd === 'scope') scope();
else if (cmd === 'ebugs') ebugs();
else if (cmd === 'status') status();
else { console.error(USAGE); process.exit(2); }

type Cand = { id: string; kind: string; severity: string; figma?: any; app?: any; delta?: any; note?: string; src?: string };

function measure() {
  const plan = planFresh(feature, platform);
  // the rule set (user, 2026-11-19): full by default; --standard only when the user asks, and kept for the run's later
  // checks (a check of one more screen must not mix rule sets) until --full. A compare.json written before 2026-11-19
  // without `rules` was checked standard, so that run stays standard until --full.
  const askFull = process.argv.includes('--full'), askStd = process.argv.includes('--standard');
  if (askFull && askStd) { console.error('--full or --standard, not both'); process.exit(2); }
  const cmpWas = join(designDir, 'compare.json'), wasRules: string | undefined = existsSync(cmpWas) ? read(cmpWas).rules ?? 'standard' : undefined;
  const full = askFull ? true : askStd ? false : wasRules ? wasRules === 'full' : true;
  const kept = !askFull && !askStd && wasRules;
  console.log(full ? `full check: words (copy) and each text's place (position) are items${kept ? ' (kept from this run\'s last check; --standard for the standard check)' : ''}`
    : `standard check: words and a text's own place not checked${kept ? ' (kept from this run\'s last check; --full for the full check)' : ''}`);
  if (gapLine(plan.source_gaps ?? { unread: [], incomplete: [] })) console.error(`  WARNING source read not complete: ${gapLine(plan.source_gaps)}; captures of those boards' screens cannot be checked (design.ts … status)`);
  const ex = join(featureDir(feature), 'specs', plan.spec_set, 'extracted'), out = join(ex, 'figma-source', 'design', 'out');
  const inv = existsSync(join(ex, 'inventory.json')) ? read(join(ex, 'inventory.json')) : { controls: [] };
  // other features' controls (the trace's `n/a: other feature: …`): left out of the check with their areas
  const trace = join(table, 'control-trace.json');
  const otherFeature = new Set<string>(existsSync(trace) ? read(trace).entries.flatMap((e: any) => OTHER.test(e.press ?? '') ? e.controls : e.other ?? []) : []);
  const only = new Set((arg('screen') ?? '').split(',').filter(Boolean));
  const capFile = join(designDir, 'captures.jsonl');
  if (!existsSync(capFile)) { console.error(`${capFile}: no captures yet (device.ts <run dir> design <screen id>).`); process.exit(1); }
  // the newest whole-screen capture per screen, plus the scrolled parts taken after it
  const caps = new Map<string, any>(), parts = new Map<string, any[]>();
  for (const l of readFileSync(capFile, 'utf8').split('\n').filter(Boolean)) {
    const c = JSON.parse(l); if (only.size && !only.has(c.screen)) continue;
    if (c.part > 1) { if (caps.has(c.screen)) parts.get(c.screen)!.push(c); } else { caps.set(c.screen, c); parts.set(c.screen, []); }
  }
  const prev = existsSync(join(designDir, 'compare.json')) ? read(join(designDir, 'compare.json')).screens.filter((s: any) => !caps.has(s.id)) : [];
  const mixed = prev.filter((s: any) => ((s.rules ?? 'standard') === 'full') !== full);
  if (mixed.length) console.error(`  NOTE ${mixed.length} screen(s) kept from the last check were measured with the ${full ? 'standard' : 'full'} check (${mixed.map((s: any) => s.id).join(', ')}): check them again without --screen to put the run on one rule set`);
  const state = existsSync(join(runDir, 'run-state.md')) ? readFileSync(join(runDir, 'run-state.md'), 'utf8') : '';
  const build = state.match(/\b[A-Z][A-Za-z]+(?: iOS| Android)? (\d+\.\d+\.\d+ \(\d+\))/)?.[1] ?? arg('build') ?? '';
  const old = arg('recheck'), oldDir = old && (existsSync(old) ? old : join(table, 'runs', old));
  const oldFindings = oldDir && existsSync(join(oldDir, 'design', 'findings.json')) ? read(join(oldDir, 'design', 'findings.json')).screens : null;
  if (old && !oldFindings) { console.error(`--recheck ${old}: no design/findings.json there.`); process.exit(1); }
  const boards = new Map<string, any[]>();
  const nodesOf = (board: string) => {
    if (!boards.has(board)) { const f = join(out, `${board.replace(/[:;]/g, '-')}.json`);
      if (!existsSync(f)) { console.error(`${f} missing: run figma-source.ts merge design first.`); process.exit(1); }
      boards.set(board, read(f).nodes); }
    return boards.get(board)!;
  };
  const results: any[] = [], samples: any[] = [], sheets: any[] = [], shares: any[] = [], borders: any[] = [], pends: any[] = [];
  const ocrDark = new Map<string, boolean | null>();
  const ocr = ocrPass(ocrDark, [...caps.values()].flatMap(cap => { const scr = plan.screens.find((s: any) => s.id === cap.screen);
    return scr && existsSync(imageOf(cap.png)) ? [{ cap, scr, figma: figmaCrop(scr, out), figCache: join(ex, 'figma', 'design-ocr', `${scr.id.replace(/[:;]/g, '-')}.json`) }] : []; }));
  for (const cap of caps.values()) {
    const scr = plan.screens.find((s: any) => s.id === cap.screen);
    if (!scr) { console.error(`  ${cap.screen}: not in design/plan.json, skipped`); continue; }
    const onScreen = inv.controls.filter((c: any) => c.screens?.includes(scr.inventory_screen ?? scr.id));
    const controlNodes = new Set<string>(onScreen.filter((c: any) => !c.label && !otherFeature.has(c.id)).map((c: any) => c.node));
    const ctl = (c: any) => ({ node: c.node, name: c.name, box: c.box });
    const figOf = (sc: any) => figmaScreen(nodesOf(scr.board), sc, controlNodes, { other: onScreen.filter((c: any) => otherFeature.has(c.id)).map(ctl), mine: onScreen.filter((c: any) => !otherFeature.has(c.id)).map(ctl) },
      new Set<string>(onScreen.filter((c: any) => !otherFeature.has(c.id) && c.node).map((c: any) => c.node)));
    let fig = figOf(scr);
    for (const c of [cap, ...parts.get(cap.screen)!]) {
      if (!existsSync(sourceOf(c.xml)) || !existsSync(imageOf(c.png))) { console.error(`  ${c.screen}: its capture is on another computer (no ${c.xml} or shared copy), skipped`); continue; }
      if (existsSync(join(runDir, c.xml))) { mkdirSync(join(designDir, 'captures'), { recursive: true }); copyFileSync(join(runDir, c.xml), sharedOf(c.xml, '.xml')); }
      if (c.views && existsSync(join(runDir, c.views))) copyFileSync(join(runDir, c.views), join(designDir, 'captures', basename(c.views)));
      if (existsSync(join(runDir, c.png)) && (!existsSync(sharedOf(c.png, '.webp')) || statSync(sharedOf(c.png, '.webp')).mtimeMs < statSync(join(runDir, c.png)).mtimeMs)) shares.push({ src: join(runDir, c.png), dst: sharedOf(c.png, '.webp') });
    }
    if (!existsSync(sourceOf(cap.xml)) || !existsSync(imageOf(cap.png))) continue;
    const els = appElements(readFileSync(sourceOf(cap.xml), 'utf8'));
    // the app's own view data taken with this capture (Android, debuggable build: lib/android-views.ts, REQ-086): each
    // text's colour, size, weight and lines and each fill's colour and radius exactly, ahead of OCR and pixels
    const vFile = cap.views && [join(runDir, cap.views), join(designDir, 'captures', basename(cap.views))].find(f => existsSync(f));
    const V: Views | null = vFile ? read(vFile) : null;
    // a popup that has focus (a tooltip open over the panel) leaves the app's main window out of UiAutomator2's source
    // even with enableMultiWindows (2026-11-19, REQ-030: 3 app nodes, every panel text missing); the view data holds
    // every window, so when the source has under half of its texts, the rest come from it (not tappable, not covered)
    if (V) { const have = new Set(els.filter(e => e.text).map(e => normLabel(e.text)));
      const lack = V.texts.filter(t => t.text?.trim() && !have.has(normLabel(t.text)));
      if (lack.length > V.texts.length / 2) for (const t of lack)
        els.push({ type: 'view', text: t.text, box: t.box, actionable: false, covered: false, name: false, clickable: null, rid: t.id ?? '' }); }
    const Wf = scr.phone_w ?? scr.abs[2], k = Wf / cap.win.w, Ha = cap.win.h * k;
    // a partial screen (REQ-030: a close-up of part of a phone, such as the panel with a tooltip open) is measured as a
    // whole phone frame with the drawn part where the app shows it: `off` (Figma units from the window's top) is the
    // median offset of the texts both sides hold exactly once, else the bottom of the window (panels and sheets). Only
    // that part of the capture is checked (`inFrame`), and every Figma box goes out in the frame's own coordinates.
    // A frame narrower than the phone (a dialog drawn beside the phones, `phone_w`) is placed the same way across too
    // (`offX`), else centred, and down the middle when no text matches (2026-11-19).
    const narrow = scr.partial && Wf - scr.abs[2] > 1;
    const appBoxes = els.filter(e => e.text).map(a => ({ n: normLabel(a.text), f: [a.box[0] * k, a.box[1] * k, a.box[2] * k, a.box[3] * k] }));
    const off = scr.partial ? partialOffset(fig.texts, appBoxes, narrow ? (Ha - scr.abs[3]) / 2 : Ha - scr.abs[3], 1, Ha - scr.abs[3]) : 0;
    const offX = narrow ? partialOffset(fig.texts, appBoxes, (Wf - scr.abs[2]) / 2, 0, Wf - scr.abs[2]) : 0;
    if (scr.partial) fig = figOf({ ...scr, abs: [scr.abs[0] - offX, scr.abs[1] - off, Wf, Ha] });
    const Hf = scr.partial ? Ha : scr.abs[3];
    const inFrame = (f: number[]) => !scr.partial || (f[1] + f[3] / 2 >= off - 8 && f[1] + f[3] / 2 <= off + scr.abs[3] + 8
      && (!narrow || (f[0] + f[2] / 2 >= offX - 8 && f[0] + f[2] / 2 <= offX + scr.abs[2] + 8)));
    const back = (b: any) => (off || offX) && Array.isArray(b) ? [r1n(b[0] - offX), r1n(b[1] - off), b[2], b[3]] : b;
    const toFig = (b: Box): Box => [b[0] * k, b[1] * k, b[2] * k, b[3] * k];
    const cands: Cand[] = [], used = new Set<number>();
    const FAR: Box = [0, 1e6, 0, 0];
    // texts of the scrolled parts count for copy and missing only: their positions are not the frame's
    const appT = [...els.filter(e => e.text).map(a => ({ ...a, f: toFig(a.box), n: normLabel(a.text), part: 1 })),
      ...parts.get(cap.screen)!.flatMap(p => appElements(existsSync(sourceOf(p.xml)) ? readFileSync(sourceOf(p.xml), 'utf8') : '').filter(e => e.text).map(a => ({ ...a, f: FAR, n: normLabel(a.text), part: p.part })))];
    // What is on the screen (user, 2026-11-04): exact data first. Figma's side is exact from the source read: each
    // text's characters, font and drawn glyph bounds (`render`). The phone's page source is exact for texts, structure
    // and, on Android, for layers: a text another layer draws over (`covered`, from UiAutomator2's drawing order) or
    // that is only an icon's accessibility name (`name`) is left out (`hidden`, with why). The screenshot's OCR only
    // cross-checks that (a covered text it clearly reads is kept: a see-through scrim; `layers_disagree`) and gives
    // what no dump holds: glyph bounds, so lines, size and position. A source without layers (iOS, older captures):
    // a text no OCR line near it reads is left out. A Figma text without render bounds is read on its image the same
    // way. No OCR (not macOS, no cache): view boxes, and on Android the layers alone.
    const oA = ocr.get(`app:${scr.id}`) ?? null, oF0 = ocr.get(`fig:${scr.id}`) ?? null;
    const oF = oF0 && (off || offX) ? oF0.map(o => ({ ...o, box: [o.box[0] + offX, o.box[1] + off, o.box[2], o.box[3]] as Box })) : oF0;
    const lineNs = (t: string) => t.split('\n').map(normLabel).filter(x => x.replace(/[#\W_]/g, '').length >= 2);
    // an OCR line reads part of a text when it is that text, holds it (an icon read beside a label) or is one of its
    // wrapped lines; whether the text is on the screen at all takes most of its characters read (`readMost`): a short
    // line inside a long one (「Maya Lin」 inside a paragraph behind a sheet) is not enough
    const readsAs = (o: OcrLine, n: string) => o.n === n || (n.length >= 3 && o.n.includes(n)) || (o.n.length >= 3 && n.includes(o.n)) || ratio(o.n, n) >= 0.6;
    const readMost = (g: OcrLine[] | null, text: string) => { if (!g) return false; const n = normLabel(text.replace(/\n/g, ' '));
      return g.reduce((t, o) => t + Math.min(o.n.length, n.length), 0) >= n.length * 0.6; };
    // a text's OCR lines; a line read with more than the text (an icon beside a label read as 「Et New Chat」) is cut
    // to the text's characters, in proportion
    const glyphs = (lines: OcrLine[] | null, box: Box, text: string) => { if (!lines) return null; const ns = lineNs(text);
      const g = lines.filter(o => overlap(o.box, box, 8) && ns.some(n => readsAs(o, n))).map(o => {
        const raw = o.text.toLowerCase(), part = text.split('\n').map(t => t.trim().toLowerCase()).find(t => t.length >= 2 && raw.includes(t) && raw.length > t.length);
        if (!part) return o; const at = raw.indexOf(part), cw = o.box[2] / raw.length;
        return { ...o, box: [o.box[0] + at * cw, o.box[1], part.length * cw, o.box[3]] as Box }; });
      return g.length ? g : null; };
    const hidden: any[] = [], sizes: any[] = [], disagree: any[] = [];
    const layered = /\sdrawing-order="/.test(readFileSync(sourceOf(cap.xml), 'utf8')), ocrOk = !!oA && oA.length >= 2;
    for (let i = appT.length - 1; i >= 0; i--) { const a: any = appT[i]; if (a.part !== 1) continue;
      // a covered text with an uncovered twin over it (the home page's greeting drawn over the chat's, same place) is
      // read through its twin: the screenshot cannot confirm it
      const twin = a.covered && appT.some((b: any) => b !== a && !b.covered && b.part === 1 && b.n === a.n && overlap(b.f, a.f, 2));
      const seen = ocrOk && lineNs(a.text).length && !twin ? readMost(glyphs(oA, a.f, a.text), a.text) : twin ? false : null;
      const why = layered ? (a.name ? 'name' : a.covered ? (seen ? null : 'layer') : null) : seen === false ? 'not on the screenshot' : null;
      if (layered && a.covered && seen) disagree.push({ text: a.text, box: r1(a.f) });
      if (why) { hidden.push({ text: a.text, box: r1(a.f), why }); appT.splice(i, 1); } }
    // pair texts, one to one over the whole screen: every exact pair first (nearest first), then containment, then the
    // most similar (copy), else missing. Pairing text by text let a longer Figma text take another's exact twin by
    // containment (「AI Mini Drama with Seedance 2.0」 took the tile label 「AI Mini Drama」, which was then missing; 2026-11-04)
    const pairs: { t: any; a: any; how: string }[] = [];
    const hitOf = new Map<number, { a: any; i: number; how: string }>();
    const fn = fig.texts.map((t: any) => normLabel(t.text));
    const assign = (how: string, test: (ti: number, a: any) => number | null) => {
      const opts: [number, number, number][] = [];
      fig.texts.forEach((t: any, ti: number) => { if (hitOf.has(ti)) return;
        appT.forEach((a, i) => { if (used.has(i)) return; const c = test(ti, a); if (c !== null) opts.push([c, ti, i]); }); });
      for (const [, ti, i] of opts.sort((x, y) => x[0] - y[0])) if (!hitOf.has(ti) && !used.has(i)) { hitOf.set(ti, { a: appT[i], i, how }); used.add(i); }
    };
    const dist = (ti: number, a: any) => Math.hypot(a.f[0] - fig.texts[ti].box[0], a.f[1] - fig.texts[ti].box[1]);
    assign('exact', (ti, a) => a.n === fn[ti] ? dist(ti, a) : null);
    assign('part', (ti, a) => fn[ti].length >= 6 && a.n.length >= 6 && (a.n.includes(fn[ti]) || fn[ti].includes(a.n)) ? dist(ti, a) : null);
    assign('copy', (ti, a) => { const r = ratio(a.n, fn[ti]); return r >= 0.7 ? -r : null; });
    // the words are not checked (user, 2026-11-06): an app text on the same line where Figma draws one (centres within
    // 12 pt or half its height down, overlapping or within 30 pt across) is that text, so different wording is neither
    // `missing` nor `extra`; its layout (padding, centring, size) is still measured
    assign('place', (ti, a) => { const t = fig.texts[ti].box, f = a.f, dy = Math.abs(f[1] + f[3] / 2 - (t[1] + t[3] / 2));
      const gx = Math.max(0, f[0] - (t[0] + t[2]), t[0] - (f[0] + f[2]));
      return a.part === 1 && dy <= Math.max(12, t[3] / 2) && gx <= 30 ? dy + gx : null; });
    for (const [ti, t] of fig.texts.entries()) {
      const n = fn[ti], got = hitOf.get(ti), hit = got, how = got?.how ?? '';
      if (!hit) { const sample = t.text.length > 60;
        cands.push({ id: `${sample ? 'sample' : 'missing'}:${t.node}`, kind: sample ? 'sample' : 'missing', severity: sample ? 'info' : 'major', figma: { node: t.node, text: t.text, box: r1(t.box) } }); continue; }
      pairs.push({ t, a: hit.a, how });
      const appBox = hit.a.part > 1 ? undefined : r1(hit.a.f);
      // `copy` items in the full check (the default since 2026-11-19); none with --standard (words not checked, 2026-11-06)
      // a text cut short (its start, then an ellipsis) is the `truncated` item below, not other words
      const cut = /(…|\.\.\.)$/.test(hit.a.text) && n.startsWith(normLabel(hit.a.text.replace(/(…|\.\.\.)$/, '')));
      if (full && !cut) {
        if (how === 'copy' || how === 'place' || (how === 'part' && hit.a.n !== n)) cands.push({ id: `copy:${t.node}`, kind: 'copy', severity: how === 'part' ? 'minor' : 'major', note: how === 'part' ? 'one text contains the other' : how === 'place' ? 'other words where Figma draws this text' : undefined, figma: { node: t.node, text: t.text, box: r1(t.box) }, app: { text: hit.a.text, box: appBox } });
        // numbers are sample data, their format is not (user, 2026-11-04): 「2026/08/19」 against 「26/08/19」 or 「8/19」
        else if (how === 'exact' && numShape(t.text) !== numShape(hit.a.text)) cands.push({ id: `copy:${t.node}`, kind: 'copy', severity: 'minor', note: 'number format differs', figma: { node: t.node, text: t.text, box: r1(t.box) }, app: { text: hit.a.text, box: appBox } });
      }
      // cut short: the app ends in an ellipsis Figma does not have, or runs past the window's edge
      if (/(…|\.\.\.)$/.test(hit.a.text) && !/(…|\.\.\.)$/.test(t.text)) cands.push({ id: `truncated:${t.node}`, kind: 'truncated', severity: 'major', figma: { node: t.node, text: t.text, box: r1(t.box) }, app: { text: hit.a.text, box: appBox } });
      else if (hit.a.part === 1 && (hit.a.f[0] < -1 || hit.a.f[0] + hit.a.f[2] > Wf + 1)) cands.push({ id: `truncated:${t.node}`, kind: 'truncated', severity: 'major', note: 'runs past the screen edge', figma: { node: t.node, text: t.text, box: r1(t.box) }, app: { text: hit.a.text, box: appBox } });
    }
    // arrival: a capture matching under 40 % of the frame's short texts is probably another state (Figma Agent's
    // arrival assertion); every candidate of it is then in doubt, which the reviewers settle (n/a or a real gap)
    const short = fig.texts.filter(t => t.text.length <= 60).length, hits = pairs.filter(p => (p.how === 'exact' || p.how === 'part') && p.t.text.length <= 60).length;
    const arrival = { matched: hits, of: short, ok: short < 3 || hits / short >= 0.4 };
    if (!arrival.ok) cands.unshift({ id: `state:${scr.id}`, kind: 'state', severity: 'major', note: `only ${hits} of ${short} Figma texts found: the capture may not be this frame's state` });
    // a capture whose screen kept moving (device.ts design): its page source may not be what the screenshot shows
    else if (cap.unsettled) cands.unshift({ id: `state:${scr.id}`, kind: 'state', severity: 'major', note: 'the screen kept changing while it was captured: the app boxes may not match the screenshot; capture it again once still' });
    // the frame's own state (user, 2026-11-04: a light capture with the keyboard up was taken for a dark frame without
    // one): dark or light, and the keyboard shown or not. A dark frame captured light is a bug when the phone was in
    // dark mode (`dark` in captures.jsonl, else the reviewers ask), else a capture to take again.
    // both read on their images (ocrPass), else the frame's fill and the PNG
    const frameDark = ocrDark.get(`fig:${scr.id}`) ?? darkFill(nodesOf(scr.board).find((n: any) => n.id === scr.id)),
      shot = ocrDark.get(`app:${scr.id}`) ?? (existsSync(join(runDir, cap.png)) ? darkShot(readFileSync(join(runDir, cap.png))) : null);
    if (frameDark !== null && shot !== null && frameDark !== shot)
      cands.unshift({ id: `appearance:${scr.id}`, kind: 'appearance', severity: 'major', note: `Figma draws this screen ${frameDark ? 'dark' : 'light'}, the capture is ${shot ? 'dark' : 'light'}` + (cap.dark === frameDark ? `: the phone was in ${frameDark ? 'dark' : 'light'} mode, so the app does not follow it` : cap.dark === undefined ? ': if the phone was in that mode the app does not follow it, else capture it again in that mode' : `: the phone was in ${cap.dark ? 'dark' : 'light'} mode, capture it again in ${frameDark ? 'dark' : 'light'} mode`) });
    // the keyboard: the source's own windows (Android capture with enableMultiWindows), else the phone's answer at capture
    // time (captures.jsonl `keyboard`), else the keys read on the screenshot
    const kbApp = keyboardInSource(readFileSync(sourceOf(cap.xml), 'utf8')) ?? cap.keyboard ?? keyboardShown(oA, Hf);
    if (kbApp !== null && kbApp !== fig.keyboard)
      cands.unshift({ id: `keyboard:${scr.id}`, kind: 'state', severity: 'major', note: kbApp ? 'the keyboard is up in the capture, Figma draws this screen without it: capture it again with the keyboard down' : 'Figma draws the keyboard up, the capture has it down: capture it again with the field focused' });
    // projection: each half shifted by the median offset of its exact pairs; a half with fewer than 2 anchors, or whose
    // anchors disagree by more than 6 pt (median absolute deviation), measures no positions (the Figma Agent refuses a
    // projection whose residual is over 6 px)
    const base = pairs.filter(p => p.a.part === 1);
    // each pair's glyph boxes: positions compare glyphs with glyphs when both sides were read, else the two boxes
    for (const p of base as any[]) { p.ga = glyphs(oA, p.a.f, p.a.text); p.gf = p.t.render ? renderLines(p.t) : glyphs(oF, p.t.box, p.t.text);
      [p.tb, p.ab] = p.ga && p.gf ? [union(p.gf), union(p.ga)] : [p.t.box, p.a.f]; }
    const half = (b: number[]) => b[1] + b[3] / 2 < Hf / 2 ? 'top' : 'bottom';
    const dyOf = (p: any) => half(p.t.box) === 'top' ? p.ab[1] - p.tb[1] : (Ha - p.ab[1] - p.ab[3]) - (Hf - p.tb[1] - p.tb[3]);
    const fit: Record<string, { dy: number; anchors: number; spread: number; ok: boolean }> = {};
    for (const h of ['top', 'bottom']) {
      const d = base.filter(p => p.how === 'exact' && half(p.t.box) === h).map(dyOf).sort((a, b) => a - b), med = d.length ? d[Math.floor(d.length / 2)] : 0;
      const dev = d.map(x => Math.abs(x - med)).sort((a, b) => a - b), spread = dev.length ? dev[Math.floor(dev.length / 2)] : 0;
      fit[h] = { dy: r1n(med), anchors: d.length, spread: r1n(spread), ok: d.length >= 2 && spread <= 6 };
    }
    // and across: the median offset of the left-aligned anchors (3 or more) on their left edges, as for the halves: Figma's
    // exact glyph bounds and an OCR box differ by a few points on every text alike (−5 pt on 37 texts, 2026-11-04)
    const lx = (base as any[]).filter(p => p.how === 'exact' && (p.t.align ?? 'LEFT') === 'LEFT').map(p => p.ab[0] - p.tb[0]).sort((a, b) => a - b);
    const fx = lx.length >= 3 ? lx[Math.floor(lx.length / 2)] : 0; (fit as any).x = { dx: r1n(fx), anchors: lx.length };
    for (const p of base.filter(p => p.how === 'exact')) {
      const [tb, ab] = [(p as any).tb, (p as any).ab], ga = (p as any).ga as OcrLine[] | null, gf = (p as any).gf as OcrLine[] | null;
      // the edge the text is aligned on (sample texts of other widths keep it), glyphs to glyphs when both were read: a
      // centred glyph box aligned on the left moved by its own width
      const ax = p.t.align === 'CENTER' ? [tb[0] + tb[2] / 2, ab[0] + ab[2] / 2] : p.t.align === 'RIGHT' ? [tb[0] + tb[2], ab[0] + ab[2]] : [tb[0], ab[0]];
      // a text after another on the same row (chips, tabs) is placed by the gap after it: the platform font narrows each
      // one, so absolute x drifts along the row (−5 to −19 pt over a row of language chips, 2026-11-04)
      const prevOnRow = p.t.align === 'LEFT' || !p.t.align ? (base as any[]).filter(q => q !== p && q.how === 'exact' && Math.abs((q.tb[1] + q.tb[3] / 2) - (tb[1] + tb[3] / 2)) < 4 && q.tb[0] + q.tb[2] <= tb[0] + 1)
        .sort((a, b) => (b.tb[0] + b.tb[2]) - (a.tb[0] + a.tb[2]))[0] : undefined;
      const dx = prevOnRow ? (ab[0] - (prevOnRow.ab[0] + prevOnRow.ab[2])) - (tb[0] - (prevOnRow.tb[0] + prevOnRow.tb[2])) : ax[1] - ax[0] - fx, dy = dyOf(p) - fit[half(p.t.box)].dy;
      // where a text sits on the screen is not an item (user, 2026-11-06: small offsets of a text's own place are not
      // checked); the offset is kept for the fit only. Padding and centring inside its box are (layoutCands).
      (p as any).off = { x: r1n(dx), y: r1n(dy) };
      // the full check (the default since 2026-11-19) holds it to Figma's place: more than 4 pt off, where the half has a fit
      if (full && fit[half(p.t.box)].ok && (Math.abs(dx) > 4 || Math.abs(dy) > 4))
        cands.push({ id: `position:${p.t.node}`, kind: 'position', severity: 'minor', figma: { node: p.t.node, text: p.t.text, box: r1(tb) }, app: { text: p.a.text, box: r1(ab) }, delta: { x: r1n(dx), y: r1n(dy) } });
      // wrapping: the lines the OCR reads on each side (a text view's box is often taller than its lines: 「AI Mini⏎Drama」
      // drawn on one line passed on its box height, and a padded button read as two; user, 2026-11-04), else Figma's
      // box over its line height and the app's view box
      const lh = p.t.line_height || p.t.size * 1.2, vt = V ? viewTextOf(V, p.a) : null; (p as any).vt = vt;
      const fl = gf?.length ?? Math.max(1, Math.round(p.t.box[3] / lh)), al = vt?.lines ?? ga?.length ?? Math.max(1, Math.round(p.a.f[3] / lh));
      if ((vt?.lines || ga || lh > 0) && p.t.auto_resize !== 'TRUNCATE' && fl !== al)
        cands.push({ id: `lines:${p.t.node}`, kind: 'lines', severity: 'minor', ...(vt?.lines ? { src: 'app', note: scaleNote(V!) } : {}), figma: { node: p.t.node, text: p.t.text, box: r1(tb), lines: fl }, app: { box: r1(ab), lines: al } });
      // the app's own size and weight (exact; the measured width or height below only where there is none)
      if (vt) { cands.push(...exactText(p.t, vt, V!, r1(tb), r1(ab))); continue; }
      // text size and face (user, 2026-11-04: a bolder title of another width passed on its height), measured here and
      // judged after every screen (sizeCands): the glyph width when both sides read the same characters, else height
      if (ga && gf && ga.length === gf.length) { const med = (v: number[]) => v.sort((a, b) => a - b)[Math.floor(v.length / 2)];
        // compared on as many lines on both sides (a wrap is its own `lines` item); width when the characters are the same
        const flat = (t: string) => t.replace(/\s+/g, ' ').trim().toLowerCase(), same = flat(p.t.text) === flat(p.a.text);
        sizes.push({ node: p.t.node, text: p.t.text, app: p.a.text, font: p.t.font, tb: r1(tb), ab: r1(ab), by: same ? 'width' : 'height',
          r: Math.round((same ? ab[2] / tb[2] : med(ga.map(o => o.box[3])) / med(gf.map(o => o.box[3]))) * 1000) / 1000 }); }
    }
    // Figma box → window units through its half's fit (screenshot pixels in python)
    const toApp = (b: number[]): Box => { const y = half(b) === 'top' ? b[1] + fit.top.dy : Ha - (Hf - b[1] - b[3]) - fit.bottom.dy - b[3]; return [b[0] / k, y / k, b[2] / k, b[3] / k]; };
    // app text inside another feature's area is not this feature's either: an area is placed on the app by the offset
    // of the exactly matched text nearest to it (a shared screen's halves may have no anchors left), and an app text
    // equal to a Figma text drawn in such an area counts as in it wherever it is (CMS order)
    const near = (b: number[]) => base.filter(p => p.how === 'exact').sort((x, y) => Math.abs(x.t.box[1] - b[1]) - Math.abs(y.t.box[1] - b[1]))[0];
    const outApp = fig.out.map(o => { const p = near(o.box); return p ? [o.box[0] + p.a.f[0] - p.t.box[0], o.box[1] + p.a.f[1] - p.t.box[1], o.box[2], o.box[3]] : toFig(toApp(o.box)); });
    const inOut = (f: Box) => outApp.some(o => f[0] + f[2] / 2 >= o[0] && f[0] + f[2] / 2 <= o[0] + o[2] && f[1] + f[3] / 2 >= o[1] && f[1] + f[3] / 2 <= o[1] + o[3]);
    const figNorm = new Set(fig.texts.map(t => normLabel(t.text))), outNorm = new Set(fig.outTexts.map(normLabel));
    appT.forEach((a, i) => { if (!used.has(i) && (a.part > 1 || inFrame(a.f)) && a.text.length <= 40 && !figNorm.has(a.n) && !outNorm.has(a.n) && a.n.replace(/[#\W_]/g, '') && !(a.part === 1 && inOut(a.f)))
      cands.push({ id: `extra:${a.n}`, kind: 'extra', severity: 'info', app: { text: a.text, box: a.part > 1 ? undefined : r1(a.f) } }); });
    // controls without a label (icons: close, back, more): some app element must sit where Figma draws them
    for (const c of fig.controls) {
      const a = toApp(c.box), cx = a[0] + a[2] / 2, cy = a[1] + a[3] / 2;
      const hit = els.some(e => e.box[2] * e.box[3] < cap.win.w * cap.win.h * 0.5 && cx >= e.box[0] - 6 && cx <= e.box[0] + e.box[2] + 6 && cy >= e.box[1] - 6 && cy <= e.box[1] + e.box[3] + 6 && e.actionable);
      if (!hit) cands.push({ id: `control:${c.node}`, kind: 'control', severity: 'major', note: 'no tappable app element where Figma draws this control', figma: { node: c.node, name: c.name, box: r1(c.box) } });
    }
    // a shape is placed on the app by the offset of the nearest exactly matched text (within 150 pt), else its half's fit:
    // a tile's badge moves with the tile's label when the layout above it differs (the Launcher's banner)
    const anchorOf = (b: number[]) => base.filter(p => p.how === 'exact').map(p => ({ p, d: Math.hypot(p.t.box[0] - b[0], p.t.box[1] - b[1]) })).sort((a, c) => a.d - c.d)[0];
    const placed = (b: number[]): Box => { const a = anchorOf(b); return a && a.d <= 150 ? [(b[0] + a.p.a.f[0] - a.p.t.box[0]) / k, (b[1] + a.p.a.f[1] - a.p.t.box[1]) / k, b[2] / k, b[3] / k] : toApp(b); };
    // then onto the app element of about its size whose centre is within 12 pt (the badge's own image view), if any
    const snap = (w: Box): Box => { const c = [w[0] + w[2] / 2, w[1] + w[3] / 2], tol = 12 / k;
      const e = els.filter(e => !e.text && e.box[2] >= w[2] * 0.6 && e.box[2] <= w[2] * 1.6 && e.box[3] >= w[3] * 0.6 && e.box[3] <= w[3] * 1.6
        && Math.abs(e.box[0] + e.box[2] / 2 - c[0]) <= tol && Math.abs(e.box[1] + e.box[3] / 2 - c[1]) <= tol)
        .sort((a, b) => Math.hypot(a.box[0] + a.box[2] / 2 - c[0], a.box[1] + a.box[3] / 2 - c[1]) - Math.hypot(b.box[0] + b.box[2] / 2 - c[0], b.box[1] + b.box[3] / 2 - c[1]))[0];
      return e ? e.box : w; };
    // the other way (ported from rdqe-spec-contract-agent COVER-02 with the user's approval, 2026-11-11): a tappable app
    // control where Figma draws nothing of its size, which no Figma-first item can see (two misplaced Replace buttons on
    // the character cards passed every other check). Android only: its source says what is clickable (enabled,
    // clickable, not drawn over by a later layer); under 30 % of the window, outside other features' areas, and only
    // when the capture is the frame's state (no `state` item: the keyboard down where Figma draws it up put the input
    // bar's voice button where Figma draws keys, on 10 screens). A Figma node matches when it overlaps half of the smaller of the two and
    // is between 1/25 and 4 times the control's area, placed by the screen's fit, by its nearest matched text, or by its
    // distance from the screen's top or bottom edge (below) (a fixed top bar stays put while the chat's texts move: the fit
    // of the chat texts put the back, credit and history buttons 66 pt off and listed them on 19 screens, 2026-11-11);
    // of nested controls the outer one is listed.
    if (!cands.some(c => c.kind === 'state')) {
      const area = (b: number[]) => b[2] * b[3], winA = cap.win.w * cap.win.h;
      // from an edge, the app's system bars differ from Figma's iPhone ones (status bar 44 pt; home indicator 34 pt against
      // Android's taller navigation bar, which raised the input bar's mic 40 pt): up to 24 pt higher at the top, 48 at
      // the bottom. Only presence is decided here; where a matched control sits is the other items' business.
      const edge = (b: number[], up: number): Box => [b[0] / k, (half(b) === 'top' ? b[1] - up : Ha - (Hf - b[1] - b[3]) - up) / k, b[2] / k, b[3] / k];
      const figBoxes = fig.drawn.flatMap(b => [toApp(b), placed(b), ...(half(b) === 'top' ? [0, 8, 16, 24] : [0, 12, 24, 36, 48]).map(u => edge(b, u))]);
      // and from the app side: the control moved by the offset of the paired text nearest to it (within 200 pt, any pairing:
      // a character card's name is sample data paired by place), looked up among Figma's nodes. A chat's content moves
      // its cards and input bar on the phone, where no placement from Figma's side follows them (the cards' refresh
      // icons and the input bar's mic on Characters Result, 2026-11-11).
      const nearFig = (b: Box) => { const f = toFig(b), c = [f[0] + f[2] / 2, f[1] + f[3] / 2];
        const p = base.map(p => ({ p, d: Math.hypot(p.a.f[0] + p.a.f[2] / 2 - c[0], p.a.f[1] + p.a.f[3] / 2 - c[1]) })).sort((x, y) => x.d - y.d)[0];
        if (!p || p.d > 200) return false;
        const g: Box = [f[0] + p.p.t.box[0] - p.p.a.f[0], f[1] + p.p.t.box[1] - p.p.a.f[1], f[2], f[3]];
        return fig.drawn.some(d => { const r = area(d) / area(g); return r >= 1 / 25 && r <= 4 && overlap(d, g) >= 0.5 * Math.min(area(d), area(g)); }); };
      const overlap = (a: number[], b: number[]) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
      const lone = els.filter(e => e.clickable && !e.covered && area(e.box) > 0 && area(e.box) < 0.3 * winA
        && e.box[0] + e.box[2] / 2 > 0 && e.box[0] + e.box[2] / 2 < cap.win.w && e.box[1] + e.box[3] / 2 > 0 && e.box[1] + e.box[3] / 2 < cap.win.h
        && !inOut(toFig(e.box)) && inFrame(toFig(e.box))
        && !figBoxes.some(f => { const r = area(f) / area(e.box); return r >= 1 / 25 && r <= 4 && overlap(f, e.box) >= 0.5 * Math.min(area(f), area(e.box)); })
        && !nearFig(e.box));
      const within = (o: Box, i: Box) => o !== i && i[0] >= o[0] && i[1] >= o[1] && i[0] + i[2] <= o[0] + o[2] && i[1] + i[3] <= o[1] + o[3];
      const outer = lone.filter(e => !lone.some(o => within(o.box, e.box)));
      const seen = new Map<string, number>();
      for (const e of outer.sort((a, b) => a.box[1] - b.box[1] || a.box[0] - b.box[0])) {
        const name = e.rid.replace(/^.*:id\//, '') || normLabel(e.text) || `${Math.round(e.box[0] * k / 8) * 8},${Math.round(e.box[1] * k / 8) * 8}`, n = (seen.get(name) ?? 0) + 1; seen.set(name, n);
        cands.push({ id: `unspecced:${name}${n > 1 ? `#${n}` : ''}`, kind: 'unspecced', severity: 'minor', note: 'a tappable app control where Figma draws nothing: not in the Design, or drawn somewhere else',
          app: { ...(e.text ? { text: e.text } : {}), ...(e.rid ? { id: e.rid } : {}), box: r1(toFig(e.box)) } });
      }
    }
    // every colour compared is also sampled as drawn on both images (the Figma crop and the capture), so a candidate
    // lists the value set (Figma's fill and token, the app's own view data) beside the colour on screen (user, 2026-11-05)
    const fc = figmaCrop(scr, out), figImg = fc ? { png: fc.png, w: fc.box ? fc.board_w : scr.abs[2], dx: fc.box?.[0] ?? 0, dy: fc.box?.[1] ?? 0 } : null;
    for (const f of fig.fills) {
      const at = snap(placed(f.box)), vf = V ? viewFillOf(V, at, 40 / k) : null;
      // the app's own fill and corner radius where a view's background covers the shape's place
      if (vf) { cands.push(...exactFill(f, vf, V!, k));
        samples.push({ kind: 'fill', screen: scr.id, node: f.node, name: f.name, color: f.color, variable: f.variable, figBox: f.box, box: vf.box, appBox: r1(toFig(vf.box)), set: vf.color, fig: figImg }); continue; }
      samples.push({ kind: 'fill', screen: scr.id, node: f.node, name: f.name, color: f.color, variable: f.variable, figBox: f.box, box: at, appBox: r1(toFig(at)), fig: figImg });
    }
    // a text's colour on its glyphs when read (a button's view box holds the button's fill too), else its view box
    for (const p of base.filter(p => p.how === 'exact' && p.t.color) as any[]) {
      // the app's own text colour when the view data has it
      // appBox: where the text sits on the capture, in Figma's scale like every candidate's box, so the Design tab can crop it
      const appBox = r1(p.ab);
      const smp = { kind: 'text', screen: scr.id, node: p.t.node, name: p.t.text, color: p.t.color, variable: p.t.variable, figBox: p.t.box, box: p.ga ? union(p.ga).map((v: number) => v / k) : p.a.box, appBox, fig: figImg };
      if (p.vt?.color) { const d = deltaE(p.t.color, rgb(p.vt.color)); if (d > 6) cands.push({ id: `colour:${p.t.node}`, kind: 'colour', severity: 'minor', src: 'app', note: "text colour, the app's own value",
        figma: { node: p.t.node, name: p.t.text, role: 'text', color: p.t.color, box: r1(p.t.box) }, app: { color: p.vt.color, ...(p.vt.res ? { res: p.vt.res } : {}), ...(p.vt.alpha ? { alpha: p.vt.alpha } : {}), box: appBox }, delta: { dE: Math.round(d) } });
        samples.push({ ...smp, set: p.vt.color }); continue; }
      samples.push(smp);
    }
    // padding, centring, borders and the gaps between buttons (user, 2026-11-06)
    const lay = layoutCands({ fig, base, els, V, k, Wf, cands, placed });
    cands.push(...lay.cands);
    if (off || offX) { for (const c of cands as any[]) if (c.figma?.box) c.figma = { ...c.figma, box: back(c.figma.box) };
      for (const x of samples.filter(x => x.screen === scr.id)) x.figBox = back(x.figBox); }
    for (const b of lay.borders) borders.push({ ...b, ...(off || offX ? { figBox: back(b.figBox) } : {}), screen: scr.id, png: imageOf(cap.png), win: cap.win, k });
    for (const m of lay.pend) pends.push({ ...m, screen: scr.id, png: imageOf(cap.png), win: cap.win, k, Wf });
    // recheck: the bugs settled on an earlier build, still measured here or gone
    let recheck: any = null;
    if (oldFindings?.[scr.id]) {
      const now = new Set(cands.map(c => c.id));
      recheck = { run: basename(oldDir!), items: Object.entries<any>(oldFindings[scr.id]).filter(([, v]) => v.verdict === 'bug')
        .map(([id, v]) => ({ id, note: v.note ?? '', ...(v.note_zh ? { note_zh: v.note_zh } : {}), now: id.startsWith('visual:') ? 'check' : now.has(id) ? 'still' : 'fixed' })) };
    }
    results.push({ id: scr.id, name: scr.name, board: scr.board, board_name: scr.board_name, case: cap.case || scr.route?.case || '', captured_at: cap.t, png: cap.png,
      parts: parts.get(cap.screen)!.map(p => p.png), note: cap.note || '', build, rules: full ? 'full' : 'standard', win: cap.win, k: r3(k), fw: Wf, arrival, fit,
      ...(fig.out.length ? { out: fig.out.map(o => ({ name: o.name, box: back(r1(o.box)) })) } : {}), ...(off || offX ? { partial: { offset: r1n(off), frame_h: scr.abs[3], ...(narrow ? { offset_x: r1n(offX), frame_w: scr.abs[2], phone_w: Wf } : {}) } } : {}), ...(cap.unsettled ? { unsettled: true } : {}),
      ...(lay.unmatched ? { layout_unmatched: lay.unmatched } : {}),

      ...(hidden.length ? { hidden } : {}), ...(disagree.length ? { layers_disagree: disagree } : {}),
      ...(V ? { views: { texts: V.texts.length, fills: V.fills.length, font_scale: V.fontScale, matched: base.filter((p: any) => p.vt).length } } : {}), ...(sizes.length ? { sizes } : {}), ocr: { app: !!oA, figma: !!oF }, layers: layered,
      // every text of both sides as read, for the reviewers to quote (conformance.md §4: never read text off the image)
      texts: { figma: fig.texts.map(t => ({ node: t.node, text: t.text, box: back(r1(t.box)) })), app: appT.filter(a => a.part === 1).map(a => ({ text: a.text, box: r1(a.f) })),
        ...(oA ? { app_ocr: oA.map(o => ({ text: o.text, box: r1(o.box) })) } : {}), ...(oF0 ? { figma_ocr: oF0.map(o => ({ text: o.text, box: r1(o.box) })) } : {}) },
      counts: { figma_texts: fig.texts.length, app_texts: appT.length, matched: pairs.length, shapes: fig.fills.length, controls: fig.controls.length }, candidates: cands, recheck });
    sheets.push({ screen: scr.id, png: imageOf(cap.png), sheet: join(runDir, cap.png.replace(/\.png$/, '-sheet.png')), figma: figmaCrop(scr, out), win: cap.win, k, fw: scr.abs[2] });   // the Figma side spans the frame
  }
  // one python call samples every shape (the most common colour inside it) and every text (the pixels farthest
  // from its background), and draws the sheets
  // each sample twice: on the capture (as the app draws it) and on the Figma crop (as Figma draws it)
  // the letters and borders on the screenshots first, so their items are numbered on the sheets
  const pre = python({ sheets: [], samples: [], inks: pends.map(m => ({ ...m.ink, png: m.png, win: m.win })), borders: borders.map(b => ({ box: b.app, png: b.png, win: b.win, k: b.k })) });
  for (const [i, m] of pends.entries()) { const r = results.find(r => r.id === m.screen); if (!r) continue;
    const j = layoutJudge(m, pre.inks?.[i] ?? null, m.k, m.Wf);
    if (j.unmatched) r.layout_unmatched = (r.layout_unmatched ?? 0) + 1; else if (j.cand) r.candidates.push(j.cand); }
  borderCands(borders, pre.borders ?? [], results);
  const py = python({ shares, samples: samples.flatMap(s => [{ kind: s.kind, box: s.box, png: imageOf(caps.get(s.screen).png), win: caps.get(s.screen).win },
    s.fig ? { kind: s.kind, box: [s.figBox[0] + s.fig.dx, s.figBox[1] + s.fig.dy, s.figBox[2], s.figBox[3]], png: s.fig.png, win: { w: s.fig.w } } : { kind: 'none' }]),
    sheets: sheets.map(s => ({ ...s, cands: results.find(r => r.id === s.screen).candidates })) });
  const drift: string[] = []; let setChecked = 0;
  for (const [i, s] of samples.entries()) {
    const got = py.colours?.[2 * i], figDrawn = py.colours?.[2 * i + 1], r = results.find(r => r.id === s.screen);
    // anti-aliased glyphs never reach the full colour, so texts get more room
    const room = s.kind === 'text' ? 18 : 12, c = r.candidates.find((c: Cand) => c.id === `colour:${s.node}`);
    const figma = { node: s.node, name: s.name, ...(s.kind === 'text' ? { role: 'text' } : {}), color: s.color, ...(s.variable ? { variable: s.variable } : {}), ...(figDrawn ? { drawn: figDrawn } : {}), box: r1(s.figBox) };
    if (s.set) {
      // the app's own value: the drawn colour is listed beside it, and a set value the screen does not show (alpha, a
      // layer over the view, or the wrong view matched) is named on the candidate and in the summary
      if (!got) continue; setChecked++;
      const off = deltaE(rgb(s.set), got) > room;
      if (off) drift.push(`${s.screen} ${JSON.stringify(s.name.replace(/\s+/g, ' ').slice(0, 30))} set ${s.set} drawn ${got}`);
      if (c) { c.figma = { ...figma, box: c.figma.box }; c.app = { ...c.app, drawn: got }; c.delta = { ...c.delta, dE_drawn: Math.round(deltaE(figDrawn ?? s.color, got)) };
        if (off) c.note = `${c.note}; drawn ${got} is not the value set (alpha, a layer over it, or another view)`; }
      continue;
    }
    if (!got) continue;
    const d = deltaE(s.color, got);
    if (d > room && !c)
      r.candidates.push({ id: `colour:${s.node}`, kind: 'colour', severity: 'minor', note: s.kind === 'text' ? 'text colour' : undefined, figma, app: { color: got, box: s.appBox }, delta: { dE: Math.round(d) } });
  }
  if (setChecked) console.log(`app colours: ${setChecked} set values checked against the screen, ${drift.length} drawn differently${drift.length ? `:\n  ${drift.join('\n  ')}` : ''}`);
  const all = [...prev, ...results].sort((a, b) => plan.screens.findIndex((s: any) => s.id === a.id) - plan.screens.findIndex((s: any) => s.id === b.id));
  const fontWidth = sizeCands(all, results);
  // the recheck once every item of each screen is in: padding, centring and border (the pass before the sheets),
  // colour (sampled with the sheets) and size (judged over the whole run) come after the screen's own loop
  for (const r of results) if (r.recheck) { const now = new Set(r.candidates.map((c: Cand) => c.id));
    for (const it of r.recheck.items) if (!it.id.startsWith('visual:')) it.now = now.has(it.id) ? 'still' : 'fixed'; }
  // one screen per line (writeJsonRows): the file is rewritten on every check and committed with the run
  writeJsonRows(join(designDir, 'compare.json'), { built_at: new Date().toISOString(), spec_set: plan.spec_set, platform, build, recheck_of: old ? basename(oldDir!) : undefined,
    rules: full ? 'full' : 'standard', ...(fontWidth ? { font_width: fontWidth } : {}), screens: all });
  const n = (kind: string) => results.reduce((t, r) => t + r.candidates.filter((c: Cand) => c.kind === kind).length, 0);
  console.log(`${shown(join(designDir, 'compare.json'))}: ${results.length} screens measured (${all.length} in the file); ` +
    KINDS.map(k => `${n(k)} ${k}`).join(', '));
  const doubt = results.filter(r => !r.arrival.ok); if (doubt.length) console.log(`  arrival in doubt (another state?): ${doubt.map(r => `${r.id} ${r.name}`).join(', ')}`);
  if (old) { const it = results.flatMap(r => r.recheck?.items ?? []); console.log(`  recheck of ${basename(oldDir!)}: ${['fixed', 'still', 'check'].map(s => `${it.filter(i => i.now === s).length} ${s}`).join(', ')}`); }
  if (py.sheets?.length) console.log(`sheets: ${py.sheets.length} in ${shown(join(runDir, 'screenshots', 'design'))}/`);
  if (py.shared) console.log(`shared: ${py.shared} capture(s) in ${shown(join(designDir, 'captures'))}/ (commit them with the run)`);
}

type OcrLine = { text: string; n: string; box: Box };

// ---- the app's own view data (Android, REQ-086) -------------------------------------------------------------------
// A matched app text's view: the same words (normalised) where the page source puts it, the most overlap first.
function viewTextOf(V: Views, a: { text: string; box: Box }): ViewText | null {
  const n = normLabel(a.text);
  return V.texts.filter(v => normLabel(v.text) === n && overlap(v.box, a.box, 4))
    .map(v => ({ v, o: Math.max(0, Math.min(v.box[0] + v.box[2], a.box[0] + a.box[2]) - Math.max(v.box[0], a.box[0])) * Math.max(0, Math.min(v.box[1] + v.box[3], a.box[1] + a.box[3]) - Math.max(v.box[1], a.box[1])) }))
    .sort((x, y) => y.o - x.o)[0]?.v ?? null;
}
// A shape's view: a background over at least half of the place the shape is put on the app, else one of about its size
// (within a third either way) whose centre is within `near` pixels of it (a text view as wide as its button moved the
// place the shape was put by its anchor text), the closest first
function viewFillOf(V: Views, at: Box, near: number): ViewFill | null {
  const area = (b: number[]) => b[2] * b[3], inter = (a: number[], b: number[]) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
  const over = V.fills.map(f => ({ f, iou: inter(f.box, at) / (area(f.box) + area(at) - inter(f.box, at)) })).filter(x => x.iou >= 0.5).sort((a, b) => b.iou - a.iou)[0]?.f;
  if (over) return over;
  const ok = (r: number) => r >= 0.75 && r <= 1.33, dist = (f: ViewFill) => Math.hypot(f.box[0] + f.box[2] / 2 - at[0] - at[2] / 2, f.box[1] + f.box[3] / 2 - at[1] - at[3] / 2);
  return V.fills.filter(f => ok(f.box[2] / at[2]) && ok(f.box[3] / at[3]) && dist(f) <= near).sort((a, b) => dist(a) - dist(b))[0] ?? null;
}
function rgb(argb: string) { return `#${argb.slice(3, 9)}`; }
// where a partial screen's top (axis 1) or left edge (axis 0) sits on the capture (Figma units): the median of app −
// Figma over texts each side holds exactly once, kept within 0…max; `fallback` (the window's bottom, a dialog's centre)
// when none match
function partialOffset(texts: any[], app: { n: string; f: number[] }[], fallback: number, axis = 1, max = fallback) {
  const once = <T,>(xs: T[], key: (x: T) => string) => { const c = new Map<string, number>(); for (const x of xs) c.set(key(x), (c.get(key(x)) ?? 0) + 1); return (x: T) => c.get(key(x)) === 1; };
  const fOnce = once(texts, (t: any) => normLabel(t.text)), aOnce = once(app, a => a.n);
  const d = texts.filter(fOnce).flatMap((t: any) => { const a = app.find(a => a.n === normLabel(t.text) && aOnce(a)); return a ? [a.f[axis] - t.box[axis]] : []; }).sort((x, y) => x - y);
  const v = d.length ? d[Math.floor(d.length / 2)] : fallback;
  return Math.max(0, Math.min(max, v));
}
// the phone's font scale changes every size and wrap: sizes are compared in sp (before it), lines say so
function scaleNote(V: Views) { return V.fontScale !== 1 ? `the phone's font scale is ${V.fontScale}: wrapping at 1.0 may differ` : undefined; }
// size in sp against Figma's points (6 % and 0.5 sp, twice that is major) and weight (100 apart), from the app's view
// Figma is drawn for iOS in SF Pro; Android's standard is Roboto (PDRM design guideline, Typography, Figma
// qSdtJ1wbHddNm6ebWvF4ia 3883:8926; KP-066): Regular 400 → 400, Medium 500 → 500, Semibold 600 → Medium 500. A variable
// weight between (SF Pro Medium 510) takes the nearest named one; Bold and heavier keep theirs.
function ANDROID_WEIGHT(w: number) { const n = Math.round(w / 100) * 100; return n === 600 ? 500 : Math.min(900, Math.max(100, n)); }
function exactText(t: any, vt: ViewText, V: Views, tb: number[], ab: number[]): Cand[] {
  const out: Cand[] = [], fam = `${vt.family ?? 'system font'} ${vt.weight ?? ''}`.trim();
  if (vt.sp && t.size) { const d = vt.sp / t.size - 1;
    if (Math.abs(d) > 0.06 && Math.abs(vt.sp - t.size) >= 0.5) out.push({ id: `size:${t.node}`, kind: 'size', severity: Math.abs(d) > 0.15 ? 'major' : 'minor', src: 'app',
      note: `the app sets ${vt.sp} sp (${fam}), Figma ${t.font ?? `${t.size} pt`}${V.fontScale !== 1 ? `; the phone's font scale ${V.fontScale} is not in this` : ''}`,
      figma: { node: t.node, text: t.text, box: tb }, app: { text: vt.text, box: ab }, delta: { sp: vt.sp, pt: t.size } } as Cand); }
  // the Android standard for Figma's iOS weight (PDRM design guideline, KP-066): the app is held to that, not to SF Pro's
  const want = ANDROID_WEIGHT(t.weight);
  if (vt.weight && t.weight && vt.weight !== want) out.push({ id: `weight:${t.node}`, kind: 'weight', severity: 'minor', src: 'app',
    note: `the app draws weight ${vt.weight} (${vt.family ?? 'system font'}), Figma ${t.weight} (${t.font ?? ''}): Android standard ${want}`, figma: { node: t.node, text: t.text, box: tb }, app: { text: vt.text, box: ab }, delta: { app: vt.weight, figma: t.weight, android: want } } as Cand);
  return out;
}
// fill colour (ΔE over 6) and corner radius (over 2 dp; a fully round shape's radius only as round) from the app's view
function exactFill(f: any, vf: ViewFill, V: Views, k: number): Cand[] {
  // view boxes are screen pixels, like every Android box here (not dp); a candidate's box is in Figma's scale
  const out: Cand[] = [], d = deltaE(f.color, rgb(vf.color)), box = r1(f.box), appBox = r1(vf.box.map(v => v * k) as Box);
  if (d > 6) out.push({ id: `colour:${f.node}`, kind: 'colour', severity: 'minor', src: 'app', note: "fill, the app's own value", figma: { node: f.node, name: f.name, color: f.color, box }, app: { color: vf.color, ...(vf.res ? { res: vf.res } : {}), ...(vf.alpha ? { alpha: vf.alpha } : {}), box: appBox }, delta: { dE: Math.round(d) } } as Cand);
  if (typeof f.radius === 'number' && vf.radius !== null) { const r = vf.radius / V.density, round = (x: number, h: number) => x >= h / 2 - 0.5;
    if (Math.abs(r - f.radius) > 2 && !(round(r, vf.box[3] / V.density) && round(f.radius, f.box[3])))
      out.push({ id: `radius:${f.node}`, kind: 'radius', severity: 'minor', src: 'app', note: `corner radius ${Math.round(r * 10) / 10} dp in the app, ${f.radius} in Figma`, figma: { node: f.node, name: f.name, box }, app: { box: appBox }, delta: { app: Math.round(r * 10) / 10, figma: f.radius } } as Cand); }
  return out;
}

// a Figma text's lines from its render bounds: as many as its height holds at its line height (one line's glyphs are
// about 0.9 of the font size), stacked, each the glyph height of one line
function renderLines(t: any): OcrLine[] {
  const [x, y, w, h] = t.render as Box, lh = t.line_height || (t.size ?? 12) * 1.2, n = Math.max(1, 1 + Math.round((h - (t.size ?? 12) * 0.9) / lh)), gh = n > 1 ? h - (n - 1) * lh : h;
  return Array.from({ length: n }, (_, i) => ({ text: t.text, n: normLabel(t.text), box: [x, y + i * lh, w, gh] as Box }));
}

// Text size against the platform's own font (user, 2026-11-04): Android draws the Design's SF Pro in Roboto, about
// 12 % narrower at the same size, on every screen alike, so a text is judged against the run's typical ratio (the median
// over every screen in compare.json): 12 % off it in width (the middle 90 % of texts sit within ±8 %) (same characters on both sides) or 25 % in height is a
// `size` candidate (twice that is major). The platform's own ratio is returned and shown once, not per text.
function sizeCands(all: any[], results: any[]) {
  const w = all.flatMap(s => (s.sizes ?? []).filter((x: any) => x.by === 'width').map((x: any) => x.r)).sort((a: number, b: number) => a - b);
  const h = all.flatMap(s => (s.sizes ?? []).filter((x: any) => x.by === 'height').map((x: any) => x.r)).sort((a: number, b: number) => a - b);
  const mw = w.length >= 5 ? w[Math.floor(w.length / 2)] : 1, mh = h.length >= 5 ? h[Math.floor(h.length / 2)] : 1;
  for (const r of results) for (const x of r.sizes ?? []) {
    const base = x.by === 'width' ? mw : mh, lim = x.by === 'width' ? 0.12 : 0.25, d = x.r / base - 1;
    if (Math.abs(d) <= lim) continue;
    r.candidates.push({ id: `size:${x.node}`, kind: 'size', severity: Math.abs(d) > 2 * lim ? 'major' : 'minor',
      note: `text ${x.by === 'width' ? (d > 0 ? 'wider' : 'narrower') : (d > 0 ? 'taller' : 'shorter')} by ${Math.round(Math.abs(d) * 100)} % than this platform's texts draw Figma's (size, weight or font differs); Figma sets ${x.font ?? '?'}`,
      figma: { node: x.node, text: x.text, box: x.tb }, app: { text: x.app, box: x.ab }, delta: { [x.by]: x.r, platform: Math.round(base * 100) / 100 } });
  }
  return w.length >= 5 ? { width: Math.round(mw * 1000) / 1000, height: Math.round(mh * 1000) / 1000, texts: w.length } : null;
}
function union(g: { box: Box }[]): Box { const x = Math.min(...g.map(o => o.box[0])), y = Math.min(...g.map(o => o.box[1]));
  return [x, y, Math.max(...g.map(o => o.box[0] + o.box[2])) - x, Math.max(...g.map(o => o.box[1] + o.box[3])) - y]; }
// ---- layout (user, 2026-11-06) --------------------------------------------------------------------------------------
// What the check holds the app to beside sizes and colours: a text's padding inside its box (button, chip, card, tag)
// and its centring there, the box's border, and the gaps between buttons. Not where a text sits on the screen, and not
// its words. All in Figma points (app boxes through k). The app's letters are found on the screenshot (layoutJudge),
// Figma's are its render bounds; without letters, OCR boxes (±2 pt) or text boxes, with more room.
//   padding  a side's inset from the text to its box edge more than 2 pt (3 on OCR boxes, 4 on text boxes) off Figma's: the left
//            (right for a right-aligned text) and the top; where the box hugs its content (auto layout, a chip) and the
//            words are the same, left and right together (and top and bottom), their sum off, centred or not; top and
//            bottom only for a single line on both sides. Down, the
//            inset is taken to the middle of the text's line: the platform font draws its letters higher or lower in
//            the same line. A box from edge to edge of the screen (a tab bar) is not measured across: there an inset
//            is only where the text sits on the screen
//   align    a text Figma centres in its box (centre alignment or equal insets) more than 2 pt (3, 4) off centre
//   spacing  the gap (up to 32 pt in Figma) between two neighbouring buttons on a row or in a column more than 2 pt off
//            Figma's edge to edge, or 3 pt centre to centre when an app box is not the drawn size (a touch area);
//            buttons far apart are placed by the content between them (sample texts), not by a gap
// A padding, centring or gap over 24 pt off is another box or button taken for this one: no item, counted on the screen
// as `layout_unmatched`.
//   border   (borderCands) Figma's stroke against the border read on the screenshot at the middle of each side of the
//            box: one drawn and not the other, its colour ΔE > 18, or its width more than 1 pt off
type Lay = { fig: any; base: any[]; els: { text: string; box: Box; actionable: boolean }[]; V: Views | null; k: number; Wf: number; cands: Cand[]; placed: (b: number[]) => Box };
function layoutCands({ fig, base, els, V, k, Wf, cands, placed }: Lay) {
  const out: Cand[] = [], borders: any[] = [], pend: any[] = []; let unmatched = 0;
  const toFig = (b: Box): Box => [b[0] * k, b[1] * k, b[2] * k, b[3] * k];
  const inside = (o: Box, i: Box, pad = 1) => i[0] >= o[0] - pad && i[1] >= o[1] - pad && i[0] + i[2] <= o[0] + o[2] + pad && i[1] + i[3] <= o[1] + o[3] + pad;
  const sameBox = (a: Box, b: Box, d = 1) => a.every((v, i) => Math.abs(v - b[i]) <= d);
  const fit = (a: Box, w: Box, lo: number, hi: number) => a[2] >= w[2] * lo && a[2] <= w[2] * hi && a[3] >= w[3] * lo && a[3] <= w[3] * hi;
  const sizeOff = (a: Box, w: Box) => Math.abs(Math.log(a[2] / w[2])) + Math.abs(Math.log(a[3] / w[3]));
  // the app's box around an app text: a view background (view data) or a page-source element of about the Figma box's
  // size (a quarter either way: a box of another size is another box) holding the text, the closest in size; the
  // text's own element only when its glyphs were read inside it
  const viewOf = new Map<Box, ViewFill>();
  const appBoxAround = (inner: Box, own: Box | null, want: Box): Box | null => {
    const opts = [...(V ? V.fills.map(f => { const b = toFig(f.box as Box); viewOf.set(b, f); return b; }) : []), ...els.map(e => toFig(e.box))]
      .filter(b => inside(b, inner) && fit(b, want, 0.75, 1.33) && !(own && sameBox(b, own)));
    return opts.sort((a, b) => sizeOff(a, want) - sizeOff(b, want) || (viewOf.has(b) ? 1 : 0) - (viewOf.has(a) ? 1 : 0))[0] ?? null;
  };
  const ins = (o: Box, i: Box) => [i[0] - o[0], i[1] - o[1], o[0] + o[2] - i[0] - i[2], o[1] + o[3] - i[1] - i[3]];
  const r1 = (v: number) => Math.round(v * 10) / 10, rb = (b: Box) => b.map(r1) as Box;
  const boxOf = new Map<string, any>(fig.boxes.map((b: any) => [b.node, b]));
  const appOf = new Map<string, Box>();
  for (const p of base) {
    const b = boxOf.get(p.t.container); if (!b || p.a.part !== 1) continue;
    const glyph = !!(p.ga && p.gf), tb: Box = p.gf ? union(p.gf) : p.t.box, ab: Box = glyph ? p.ab : p.a.f;
    const ob = appOf.get(b.node) ?? appBoxAround(ab, glyph ? null : p.a.f, b.box); if (!ob) continue;
    appOf.set(b.node, ob);
    // the letters themselves are found on the screenshot (python `inks`): the app text's box widened by 4 pt across and
    // 2 pt down, inside the box less its edge; judged once they are back (layoutJudge)
    const band: Box = [Math.max(ob[0] + 1.5, ab[0] - 4), Math.max(ob[1] + 1.5, ab[1] - 2), 0, 0];
    band[2] = Math.min(ob[0] + ob[2] - 1.5, ab[0] + ab[2] + 4) - band[0]; band[3] = Math.min(ob[1] + ob[3] - 1.5, ab[1] + ab[3] + 2) - band[1];
    pend.push({ p, b, ob, tb, ab, glyph, wraps: cands.some(c => c.id === `lines:${p.t.node}`), ink: { box: ob.map(v => v / k), band: band.map(v => v / k) } });
  }
  // borders: every box placed on the app, read on the screenshot (window units for python)
  // the app's own stroke when the box is a view background of the view data (exact: its width in dp and colour)
  for (const [node, ob] of appOf) { const b = boxOf.get(node), vf = viewOf.get(ob);
    borders.push({ node, name: b.name, stroke: b.stroke, fill: b.fill, figBox: rb(b.box), appBox: rb(ob), app: ob.map(v => v / k),
      ...(vf && V ? { view: vf.stroke ? { width: Math.round(vf.stroke.px / V.density * 10) / 10, color: vf.stroke.color ? rgb(vf.stroke.color) : null, dashed: !!vf.stroke.dashed } : { width: 0 } } : {}) }); }
  // buttons on the app: one holding a Figma text takes the box around that text's app pair, an icon the tappable
  // element of about its size where it is drawn
  const btn = fig.buttons.flatMap((c: any) => {
    const p = base.find(p => p.a.part === 1 && inside(c.box, p.t.box));
    if (p) { const ob = appBoxAround(p.ga && p.gf ? p.ab : p.a.f, p.ga && p.gf ? null : p.a.f, c.box); return ob ? [{ ...c, app: ob }] : []; }
    const w = placed(c.box), cc = [w[0] + w[2] / 2, w[1] + w[3] / 2], tol = 12 / k;
    const e = els.filter(e => e.actionable && fit(e.box, w, 0.5, 2.2) && Math.abs(e.box[0] + e.box[2] / 2 - cc[0]) <= tol && Math.abs(e.box[1] + e.box[3] / 2 - cc[1]) <= tol)
      .sort((a, b) => Math.hypot(a.box[0] + a.box[2] / 2 - cc[0], a.box[1] + a.box[3] / 2 - cc[1]) - Math.hypot(b.box[0] + b.box[2] / 2 - cc[0], b.box[1] + b.box[3] / 2 - cc[1]))[0];
    if (!e) return [];
    // an icon button whose view is larger than its icon (padding around a vector): the box the icon is painted in
    // (view data, lib/android-views.ts ViewImage; ported from rdqe-spec-contract-agent 2026-11-11), so the gap is
    // measured between what is drawn and not centre to centre
    const im = V?.images?.find(i => i.box.every((v, j) => Math.abs(v - e.box[j]) <= 2) || (inside(e.box, i.box, 2) && fit(i.box, e.box, 0.8, 1.25)));
    return [{ ...c, app: toFig(im ? im.painted : e.box), ...(im ? { painted: true } : {}) }];
  });
  const lap = (a0: number, a1: number, b0: number, b1: number) => Math.min(a1, b1) - Math.max(a0, b0);
  for (const a of btn) for (const axis of [0, 1]) {
    const o = 1 - axis;   // the other axis: the two must overlap on it by half the smaller size
    const next = btn.filter((b: any) => b !== a && b.box[axis] >= a.box[axis] + a.box[axis + 2] - 1
      && lap(a.box[o], a.box[o] + a.box[o + 2], b.box[o], b.box[o] + b.box[o + 2]) >= Math.min(a.box[o + 2], b.box[o + 2]) / 2)
      .sort((x: any, y: any) => x.box[axis] - y.box[axis])[0];
    if (!next || inside(a.box, next.box) || inside(next.box, a.box)) continue;
    const drawn = [a, next].every((x: any) => fit(x.app, x.box, 0.85, 1.18));
    const gap = (x: any, y: any, s: 'box' | 'app') => drawn ? y[s][axis] - (x[s][axis] + x[s][axis + 2]) : (y[s][axis] + y[s][axis + 2] / 2) - (x[s][axis] + x[s][axis + 2] / 2);
    const gf = gap(a, next, 'box'), ga = gap(a, next, 'app'), edge = next.box[axis] - (a.box[axis] + a.box[axis + 2]);
    if (edge > 32) continue;
    if (Math.abs(ga - gf) <= (drawn ? 2 : 3)) continue;
    if (Math.abs(ga - gf) > 24) { unmatched++; continue; }
    const between = (x: Box, y: Box): Box => axis === 0 ? [x[0] + x[2], Math.min(x[1], y[1]), Math.max(1, y[0] - x[0] - x[2]), Math.max(x[1] + x[3], y[1] + y[3]) - Math.min(x[1], y[1])]
      : [Math.min(x[0], y[0]), x[1] + x[3], Math.max(x[0] + x[2], y[0] + y[2]) - Math.min(x[0], y[0]), Math.max(1, y[1] - x[1] - x[3])];
    out.push({ id: `spacing:${a.node}-${next.node}`, kind: 'spacing', severity: 'minor',
      note: `${axis ? 'vertical' : 'horizontal'} gap from 「${a.name}」 to 「${next.name}」${drawn ? '' : ' (centre to centre: an app box is not the drawn size)'}${a.painted || next.painted ? ' (an icon measured by the box it is painted in, view data)' : ''}`,
      figma: { node: a.node, name: a.name, to: next.node, box: rb(between(a.box, next.box)), gap: r1(gf) }, app: { box: rb(between(a.app, next.app)), gap: r1(ga) }, delta: { gap: r1(ga - gf) } });
  }
  return { cands: out, borders, pend, unmatched };
}
// Padding and centring of each text in its box, once its letters were found on the screenshot (`ink`, window units:
// the pixels of the text's own colour inside the box; user, 2026-11-06: OCR boxes run about 2 pt wide a side, which
// made the language chips 3–5 pt short of padding in all where their letters sit 12–13 pt in from each edge, as in
// Figma). Figma's side is its render bounds. Without ink: the glyph or text boxes, with more room.
function layoutJudge(m: any, ink: Box | null, k: number, Wf: number): { cand?: Cand; unmatched?: boolean } {
  const { p, b, ob, tb, wraps } = m, ab: Box = ink ? ink.map(v => v * k) as Box : m.ab, how = ink ? 'ink' : m.glyph ? 'glyph' : 'box';
  const tol = how === 'ink' ? 2 : how === 'glyph' ? 3 : 4, r1 = (v: number) => Math.round(v * 10) / 10, rb = (x: Box) => x.map(r1) as Box;
  const ins = (o: Box, i: Box) => [i[0] - o[0], i[1] - o[1], o[0] + o[2] - i[0] - i[2], o[1] + o[3] - i[1] - i[3]];
  // down: to the middle of the line on both sides (a line's own height is Figma's on both)
  const mid = (x: Box, h: number): Box => [x[0], x[1] + x[3] / 2 - h / 2, x[2], h];
  const [fl, ft, fr, fb] = ins(b.box, tb), [al, at, ar, abm] = ins(ob, mid(ab, tb[3]));
  // one line on both sides (glyph lines read, else the box over the line height), and the same words
  const lh = p.t.line_height || p.t.size * 1.2 || 20, one = (g: any[] | null, h: number) => (g ? g.length : Math.max(1, Math.round(h / lh))) === 1;
  const single = one(p.gf, p.t.box[3]) && one(p.ga, p.a.f[3]) && !wraps, same = p.how === 'exact';
  const across = b.box[2] < Wf * 0.98;
  const cx = across && (p.t.align === 'CENTER' || Math.abs(fl - fr) <= 1.5), cy = single && Math.abs(ft - fb) <= 1.5;
  const ax = cx ? ((al - ar) - (fl - fr)) / 2 : 0, ay = cy ? ((at - abm) - (ft - fb)) / 2 : 0;
  const by = how === 'ink' ? '' : how === 'glyph' ? ' (read letters)' : ' (text boxes)';
  const figma = { node: p.t.node, text: p.t.text, box: rb(tb), in: { node: b.node, name: b.name, box: rb(b.box) } }, app = { text: p.a.text, box: rb(ab), in: { box: rb(ob) }, measured: how };
  // insets compared: a box that hugs its text (a chip, a tag; same words, one line) on both sides together, the sum
  // of the two; a text not centred also on its aligned edge; down, the top
  const sides: [string, number, number][] = [], pairs: [string, string, number, number, number, number][] = [];
  if (across && b.hugW && same && single) pairs.push(['left', 'right', fl, fr, al, ar]);
  if (across && !cx) sides.push(p.t.align === 'RIGHT' ? ['right', fr, ar] : ['left', fl, al]);
  if (b.hugH && same && single) pairs.push(['top', 'bottom', ft, fb, at, abm]);
  else if (single && !cy) sides.push(['top', ft, at]);
  // over 24 pt off is another box taken for this one (a card around a question, a list row): counted, not an item
  if (sides.some(([, f, a]) => Math.abs(a - f) > 24) || Math.abs(ax) > 24 || Math.abs(ay) > 24) return { unmatched: true };
  if (Math.abs(ax) > tol || Math.abs(ay) > tol) return { cand: { id: `align:${p.t.node}`, kind: 'align', severity: 'minor', note: `not centred in its box as Figma draws it${by}`, figma, app,
    delta: { ...(Math.abs(ax) > tol ? { x: r1(ax) } : {}), ...(Math.abs(ay) > tol ? { y: r1(ay) } : {}) } } };
  const off = sides.filter(([, f, a]) => Math.abs(a - f) > tol);
  for (const [s1, s2, f1, f2, a1, a2] of pairs) if (Math.abs(a1 + a2 - f1 - f2) > tol + 1) for (const x of [[s1, f1, a1], [s2, f2, a2]] as [string, number, number][]) if (!off.some(o => o[0] === x[0])) off.push(x);
  if (!off.length) return {};
  return { cand: { id: `padding:${p.t.node}`, kind: 'padding', severity: 'minor', note: `${off.map(([x]) => x).join(', ')} padding differs${by}`,
    figma: { ...figma, padding: Object.fromEntries(off.map(([x, f]) => [x, r1(f)])) }, app: { ...app, padding: Object.fromEntries(off.map(([x, , a]) => [x, r1(a)])) },
    delta: Object.fromEntries(off.map(([x, f, a]) => [x, r1(a - f)])) } };
}
// borders against Figma's stroke: the app's own stroke (view data) where its box is a view background with one, else
// as read on the screenshot (python `borders`: width in window units and colour, none, or null when unclear: a shadow
// or gradient at the edge). A see-through Figma stroke is compared as drawn over the box's fill.
function borderCands(borders: any[], got: any[], results: any[]) {
  const hex = (c: number[]) => `#${c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`, parts = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  for (const [i, b] of borders.entries()) {
    const view = b.view?.width ? b.view : null, g = view ? { width: view.width / b.k, color: view.color } : got[i]; if (!g) continue;
    const r = results.find(r => r.id === b.screen); if (!r) continue;
    const wApp = g.width ? Math.round(g.width * b.k * 10) / 10 : 0, s0 = b.stroke;
    const under = b.fill ?? got[i]?.inner ?? null;
    const s = s0 && s0.color && s0.alpha < 0.99 && under ? { ...s0, color: hex(parts(s0.color).map((v, j) => v * s0.alpha + parts(under)[j] * (1 - s0.alpha))) } : s0;
    const figma = { node: b.node, name: b.name, box: b.figBox, border: s ? { color: s.color ?? s.paint, width: s.weight, ...(s0.alpha < 0.99 ? { set: s0.color, alpha: Math.round(s0.alpha * 100) / 100 } : {}), ...(s.variable ? { variable: s.variable } : {}) } : null };
    const app = { box: b.appBox, border: wApp ? { color: g.color, width: wApp, ...(view?.dashed ? { dashed: true } : {}) } : null };
    let note = '';
    if (s && !wApp) note = `Figma draws a ${s.weight} pt border, the app none`;
    else if (!s && wApp) note = `the app draws a ${wApp} pt border, Figma none`;
    else if (s && wApp && s.color && g.color && deltaE(s.color, g.color) > 18) note = `border colour ${g.color}, Figma ${s.color}`;
    else if (s && wApp && Math.abs(wApp - s.weight) > 1) note = `border ${wApp} pt wide, Figma ${s.weight} pt`;
    if (note) r.candidates.push({ id: `border:${b.node}`, kind: 'border', severity: 'minor', note, figma, app, ...(view ? { src: 'app' } : {}), ...(s && wApp ? { delta: { ...(s.color && g.color ? { dE: Math.round(deltaE(s.color, g.color)) } : {}), width: Math.round((wApp - s.weight) * 10) / 10 } } : {}) });
  }
}
function overlap(a: Box, b: Box, pad: number) { return a[0] < b[0] + b[2] + pad && b[0] < a[0] + a[2] + pad && a[1] < b[1] + b[3] + pad && b[1] < a[1] + a[3] + pad; }
// a keyboard on the capture: a dozen or more single keys read in the lower half
function keyboardShown(o: OcrLine[] | null, H: number) { return o ? o.filter(l => l.box[1] > H * 0.5 && /^[a-z0-9]$/i.test(l.text.trim())).length >= 12 : null; }

// OCR of both sides (scripts/ocr-images.swift, macOS Vision), cached in committed files so another computer needs
// neither macOS nor the local images: the app's next to its shared capture (design/captures/<id>.ocr.json), the Figma
// screen's in extracted/figma/design-ocr/<id>.json. Boxes are kept in Figma points. A Figma crop is read at 3× (its
// small text is a few pixels high at 1×). Keyed `app:<id>` / `fig:<id>`; a side not read is missing from the map.
// `dark` gets each image's appearance (most of it dark or light, else null), read on the same images.
function ocrPass(dark: Map<string, boolean | null>, jobs: { cap: any; scr: any; figma: any; figCache: string }[]): Map<string, OcrLine[]> {
  const got = new Map<string, OcrLine[]>(), todo: any[] = [];
  const load = (f: string, key: string, newer?: string) => { if (!existsSync(f) || (newer && existsSync(newer) && statSync(newer).mtimeMs > statSync(f).mtimeMs)) return false;
    const c = read(f); if (!('dark' in c)) return false;
    got.set(key, c.lines.map((l: any) => ({ ...l, n: normLabel(l.text) }))); dark.set(key, c.dark); return true; };
  for (const j of jobs) {
    const appCache = sharedOf(j.cap.png, '.ocr.json'), wf = j.scr.phone_w ?? j.scr.abs[2];   // the capture spans the phone, the Figma crop only the frame
    if (!load(appCache, `app:${j.scr.id}`, join(runDir, j.cap.png))) todo.push({ key: `app:${j.scr.id}`, src: imageOf(j.cap.png), up: 1, wf, cache: appCache });
    if (!load(j.figCache, `fig:${j.scr.id}`) && j.figma) todo.push({ key: `fig:${j.scr.id}`, src: j.figma.png, box: j.figma.box, board_w: j.figma.board_w, up: 3, wf: j.scr.abs[2], cache: j.figCache });
  }
  if (!todo.length) return got;
  if (process.platform !== 'darwin') { console.error(`  OCR: ${todo.length} image(s) not read (macOS only): lines, size and hidden texts fall back to the view boxes`); return got; }
  const tmp = join(designDir, '.ocr'); mkdirSync(tmp, { recursive: true });
  // the images as read: a board screenshot cut to the screen, a Figma crop scaled up; the app's as they are
  const prep = spawnSync(PYTHON, ['-c', String.raw`
import json, sys
from PIL import Image
jobs = json.load(sys.stdin); out = []
def dark(im):
    # the page's background shows in the upper half (below the status bar); a keyboard or sheet fills the lower one
    g = im.convert("L").crop((0, int(im.height * 0.06), im.width, int(im.height * 0.5))).resize((60, 70)); px = list(g.getdata()); d = sum(1 for v in px if v < 128) / len(px)
    return True if d > 0.6 else False if d < 0.4 else None
for i, j in enumerate(jobs):
    im = Image.open(j["src"]).convert("RGB")
    if j.get("box"):
        s = im.width / j["board_w"]; b = j["box"]; im = im.crop((int(b[0] * s), int(b[1] * s), int((b[0] + b[2]) * s), int((b[1] + b[3]) * s)))
    if j["up"] == 1 and not j.get("box"): out.append([j["src"], dark(im)]); continue
    p = sys.argv[1] + "/%d.png" % i; im.resize((im.width * j["up"], im.height * j["up"]), Image.LANCZOS).save(p); out.append([p, dark(im)])
print(json.dumps(out))`, tmp], { input: JSON.stringify(todo), encoding: 'utf8' });
  if (prep.status !== 0) { console.error(`  OCR: images not prepared (${prep.stderr.trim().split('\n').at(-1)})`); return got; }
  const prepared: [string, boolean | null][] = JSON.parse(prep.stdout), paths = prepared.map(x => x[0]); writeFileSync(join(tmp, 'job.json'), JSON.stringify(paths));
  const r = spawnSync('swift', [join(import.meta.dirname, 'ocr-images.swift'), join(tmp, 'job.json')], { encoding: 'utf8', maxBuffer: 64 << 20 });
  if (r.status !== 0) { console.error(`  OCR: not read (${(r.stderr || '').trim().split('\n').at(-1)})`); return got; }
  const res = JSON.parse(r.stdout); rmSync(tmp, { recursive: true, force: true });
  todo.forEach((j, i) => { const o = res[paths[i]]; if (!o) return;
    const s = j.wf / o.w;   // the image spans the screen's width in Figma points
    const lines = o.lines.filter((l: any) => l.conf >= 0.3).map((l: any) => ({ text: l.text, box: [l.x, l.y, l.w, l.h].map(v => r1n(v * s)) }));
    mkdirSync(join(j.cache, '..'), { recursive: true }); writeFileSync(j.cache, JSON.stringify({ read_at: new Date().toISOString(), dark: prepared[i][1], lines }) + '\n');
    got.set(j.key, lines.map((l: any) => ({ ...l, n: normLabel(l.text) }))); dark.set(j.key, prepared[i][1]); });
  console.log(`  OCR: ${todo.length} image(s) read`);
  return got;
}

// the state a screen is captured in (user, 2026-11-04): dark or light and the keyboard, as the frame draws them; the
// capture command refuses another (device.ts design)
function frameState(plan: any) {
  const out = join(featureDir(feature), 'specs', plan.spec_set, 'extracted', 'figma-source', 'design', 'out'), boards = new Map<string, any[]>();
  return (s: any) => { try {
    if (!boards.has(s.board)) { const f = join(out, `${s.board.replace(/[:;]/g, '-')}.json`); boards.set(s.board, existsSync(f) ? read(f).nodes : []); }
    const nodes = boards.get(s.board)!, crop = join(out, 'crops', s.board.replace(/[:;]/g, '-'), `${s.id.replace(/[:;]/g, '-')}.png`);
    const dark = darkFill(nodes.find((n: any) => n.id === s.id)) ?? (existsSync(crop) ? darkShot(readFileSync(crop)) : null);
    return `${dark === null ? 'dark or light: see the frame' : dark ? 'dark' : 'light'}, keyboard ${figmaScreen(nodes, s, new Set()).keyboard ? 'up' : 'down'}`;
  } catch { return 'state: see the frame'; } };
}

// the Figma side of a sheet: figma-source's crop when this machine has it, else the committed board screenshot
function figmaCrop(scr: any, out: string) {
  const crop = join(out, 'crops', scr.board.replace(/[:;]/g, '-'), `${scr.id.replace(/[:;]/g, '-')}.png`);
  if (existsSync(crop)) return { png: crop, box: null };
  const png = scr.board_png && join(featureDir(feature), scr.board_png);
  return png && existsSync(png) && scr.board_box ? { png, box: [scr.abs[0] - scr.board_box[0], scr.abs[1] - scr.board_box[1], scr.abs[2], scr.abs[3]], board_w: scr.board_box[2] } : null;
}

function python(input: unknown): any {
  const code = String.raw`
import json, sys
from statistics import median
from PIL import Image, ImageDraw, ImageFont
try: FONT = ImageFont.load_default(size=24)
except Exception: FONT = ImageFont.load_default()
job = json.load(sys.stdin); res = {"colours": [], "sheets": [], "shared": 0}; imgs = {}
import os
for sh in job.get("shares", []):
    im = Image.open(sh["src"]).convert("RGB"); w = 750; os.makedirs(os.path.dirname(sh["dst"]), exist_ok=True)
    im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(sh["dst"], "WEBP", quality=78, method=6); res["shared"] += 1
def img(p):
    if p not in imgs: imgs[p] = Image.open(p).convert("RGB")
    return imgs[p]
def dist(a, b): return sum((a[i] - b[i]) ** 2 for i in range(3))
for s in job["samples"]:
    if s["kind"] == "none": res["colours"].append(None); continue
    try:
        im = img(s["png"]); r = im.width / s["win"]["w"]; x, y, w, h = [v * r for v in s["box"]]
        if s["kind"] == "text":
            # background: the box's edge pixels; text: the 3 % of pixels farthest from it (glyph cores, not their anti-aliased edges)
            box = im.crop((int(x), int(y), int(x + w), int(y + h))); px = list(box.getdata())
            if len(px) < 20: res["colours"].append(None); continue
            edge = [box.getpixel((i, j)) for i in range(box.width) for j in (0, box.height - 1)] + [box.getpixel((i, j)) for j in range(box.height) for i in (0, box.width - 1)]
            bg = tuple(median(c[i] for c in edge) for i in range(3)); far = sorted(px, key=lambda c: -dist(c, bg))[:max(5, len(px) * 3 // 100)]
            res["colours"].append("#%02x%02x%02x" % tuple(int(median(c[i] for c in far)) for i in range(3))); continue
        # a shape's fill: the most common colour of its inner part (user, 2026-11-04). An edge band read the rounded ends
        # of a badge as the background and an input's border glow as its fill; a label in the middle is outnumbered
        box = im.crop((int(x + w * 0.15), int(y + h * 0.2), int(x + w * 0.85), int(y + h * 0.8))); px = list(box.getdata())
        if not px: res["colours"].append(None); continue
        q = {}
        for c in px: q.setdefault(tuple(v // 24 for v in c), []).append(c)
        top = max(q.values(), key=len)
        res["colours"].append("#%02x%02x%02x" % tuple(int(median(c[i] for c in top)) for i in range(3)))
    except Exception: res["colours"].append(None)
# a text's letters inside its box: the box's own colour (its most common inner one), the text colour (the 3 % of the
# band's pixels farthest from it), then the bounds of the pixels near the text colour; none when too few or no contrast
res["inks"] = []
for t in job.get("inks", []):
    try:
        im = img(t["png"]); r = im.width / t["win"]["w"]; x, y, w, h = [v * r for v in t["box"]]; bx, by, bw, bh = [v * r for v in t["band"]]
        inner = im.crop((int(x + w * 0.15), int(y + h * 0.2), int(x + w * 0.85), int(y + h * 0.8))); q = {}
        for c in inner.getdata(): q.setdefault(tuple(v // 24 for v in c), []).append(c)
        top = max(q.values(), key=len); I = tuple(median(c[i] for c in top) for i in range(3))
        X0, Y0, X1, Y1 = max(0, int(bx)), max(0, int(by)), min(im.width, int(bx + bw)), min(im.height, int(by + bh))
        px = [(X, Y, im.getpixel((X, Y))) for Y in range(Y0, Y1) for X in range(X0, X1)]
        if len(px) < 30: res["inks"].append(None); continue
        far = sorted(px, key=lambda p: -dist(p[2], I))[:max(8, len(px) * 3 // 100)]; T = tuple(median(p[2][i] for p in far) for i in range(3))
        if dist(T, I) < 2500: res["inks"].append(None); continue
        lim = dist(T, I) * 0.25; ink = [(X, Y) for X, Y, c in px if dist(c, T) < lim]
        if len(ink) < 6: res["inks"].append(None); continue
        xs = [p[0] for p in ink]; ys = [p[1] for p in ink]
        res["inks"].append([min(xs) / r, min(ys) / r, (max(xs) + 1 - min(xs)) / r, (max(ys) + 1 - min(ys)) / r])
    except Exception: res["inks"].append(None)
# a box's border, read at the middle of each side from 4 px outside inward: past the outside colour, a run of pixels
# unlike the box's own colour (its most common inner one) that starts within 4 pt of the edge, is 0.8 pt (2 px at least)
# to 3 pt wide and
# ends in the box's colour (or the outside's, for a box with no fill of its own). Found on 3 of the 4 sides it is a
# border (a label inside meets only some of them); a clean step from outside into the box on 3 sides is no border;
# anything else is unclear (no item)
res["borders"] = []
def near(a, b): return dist(a, b) < 150
for b in job.get("borders", []):
    try:
        im = img(b["png"]); r = im.width / b["win"]["w"]; x, y, w, h = [v * r for v in b["box"]]; pt = r / b["k"]
        inner = im.crop((int(x + w * 0.15), int(y + h * 0.2), int(x + w * 0.85), int(y + h * 0.8))); q = {}
        for c in inner.getdata(): q.setdefault(tuple(v // 24 for v in c), []).append(c)
        top = max(q.values(), key=len); I = tuple(median(c[i] for c in top) for i in range(3))
        cx, cy = x + w / 2, y + h / 2; runs = []; cols = []
        for (px, py, dx, dy, depth) in ((x, cy, 1, 0, w), (x + w, cy, -1, 0, w), (cx, y, 0, 1, h), (cx, y + h, 0, -1, h)):
            line = []
            for t in range(-4, int(depth * 0.3)):
                X, Y = int(px + dx * t), int(py + dy * t)
                if 0 <= X < im.width and 0 <= Y < im.height: line.append(im.getpixel((X, Y)))
            if len(line) < 6: continue
            O = line[0]; i = 0; hollow = near(O, I)
            while i < len(line) and near(line[i], O) and (hollow or not near(line[i], I)): i += 1
            j = i
            while j < len(line) and not near(line[j], I) and (hollow or not near(line[j], O)): j += 1
            # a mix of the outside and the box's colour (anti-aliasing, a compressed copy's ringing) is no border
            own = [c for c in line[i:j] if dist(c, O) ** 0.5 + dist(c, I) ** 0.5 > dist(O, I) ** 0.5 * 1.15 + 8]
            if j < len(line) and near(line[j], I) and max(2, 0.8 * pt) <= len(own) <= 3 * pt + 1 and i <= 4 + 4 * pt: runs.append(len(own)); cols += own
            elif len(own) <= 1 and j < len(line) and near(line[j], I): runs.append(0)      # clean: outside straight into the box
            else: runs.append(None)                                                   # unclear: a shadow, a gradient, a label
        hit = [v for v in runs if v]; clean = [v for v in runs if v == 0]; inner = "#%02x%02x%02x" % tuple(int(v) for v in I)
        if len(hit) >= 3: res["borders"].append({"width": median(hit) / r, "color": "#%02x%02x%02x" % tuple(int(median(c[i] for c in cols)) for i in range(3)), "inner": inner})
        elif len(clean) >= 3: res["borders"].append({"width": 0, "inner": inner})
        else: res["borders"].append(None)
    except Exception: res["borders"].append(None)
COL = {"major": (220, 50, 50), "minor": (230, 150, 20), "info": (90, 120, 200), "cosmetic": (150, 150, 150)}
for sh in job["sheets"]:
    W = 750; app = img(sh["png"]); ar = W / app.width; appS = app.resize((W, int(app.height * ar)))
    fig = None
    if sh["figma"]:
        f = Image.open(sh["figma"]["png"]).convert("RGB")
        if sh["figma"]["box"]:
            s = f.width / sh["figma"]["board_w"]; bx = sh["figma"]["box"]; f = f.crop((int(bx[0] * s), int(bx[1] * s), int((bx[0] + bx[2]) * s), int((bx[1] + bx[3]) * s)))
        fig = f.resize((W, int(f.height * W / f.width)))
    H = max(appS.height, fig.height if fig else 0); out = Image.new("RGB", (W * 2 + 20, H), "white")
    if fig: out.paste(fig, (0, 0))
    out.paste(appS, (W + 20, 0)); d = ImageDraw.Draw(out)
    fs = (fig.width / sh["fw"]) if fig else 2; asc = W / (sh["win"]["w"] * sh["k"])
    for i, c in enumerate([c for c in sh["cands"] if c["kind"] not in ("sample", "extra")], 1):
        col = COL.get(c["severity"], (0, 0, 0))
        for side, sc, ox in (("figma", fs, 0), ("app", asc, W + 20)):
            bx = (c.get(side) or {}).get("box")
            if not bx or (side == "figma" and not fig): continue
            x, y, w, h = [v * sc for v in bx]; d.rectangle((ox + x, y, ox + x + w, y + h), outline=col, width=3)
            # the number beside the box, not above it: a tag above covered the text over it (「2026」 read as 「26」, 2026-11-04)
            tw = 16 + 14 * len(str(i)); tx = ox + x - tw - 2 if x >= tw + 2 else ox + x + w + 2; ty = y
            d.rectangle((tx, ty, tx + tw, ty + 28), fill=col); d.text((tx + 7, ty + 1), str(i), fill="white", font=FONT)
    p = sh["sheet"]; os.makedirs(os.path.dirname(p), exist_ok=True); out.save(p); res["sheets"].append(p)
print(json.dumps(res))`;
  const r = spawnSync(PYTHON, ['-I', '-c', code], { input: JSON.stringify(input), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) { console.error(`python3 (Pillow) failed: ${r.stderr.trim().split('\n').slice(-3).join(' ')}`); return {}; }
  return JSON.parse(r.stdout);
}

function status() {
  const plan = planFresh(feature, platform);
  // a board missing from the source read comes before everything else (REQ-080): its screens are not in the plan at all
  const gaps = gapLine(plan.source_gaps ?? { unread: [], incomplete: [] });
  if (gaps) {
    console.log(`Design check: source read not complete: ${gaps}.\n  next: read ${[...plan.source_gaps.unread, ...plan.source_gaps.incomplete].map((b: any) => b.id).join(', ')} ` +
      `(figma skill, references/source.md: calls plan design <ids>, calls chunks design, run the calls, save, merge, crop), or exclude the board on the Plan view with a reason`);
    return;
  }
  const listed = plan.source_gaps?.listed ?? [];
  if (listed.length) console.log(`  note: ${listed.length} board(s) on the Design page are neither read nor in the spec agent v2 (${listed.slice(0, 6).map((b: any) => b.name).join(', ')}${listed.length > 6 ? ', …' : ''}): read them if the spec covers them, else exclude them on the Plan view`);
  else if (plan.source_gaps && !plan.source_gaps.page_listed) console.log('  note: the Design page was never listed (figma-source.ts … calls list design), so boards neither read nor in the spec agent v2 are not known');
  // frames on read boards that are neither screens nor inside one (REQ-030): each is looked at once, then routed as a
  // screen (figma-source.ts findScreens) or skipped with a reason
  const ns = plan.not_screens ?? [];
  if (ns.length) console.log(`  CHECK ${ns.length} frame(s) not taken as screens: ${ns.slice(0, 6).map((f: any) => `${f.id} 「${f.name}」 ${f.size.join('×')}`).join(', ')}${ns.length > 6 ? ', …' : ''}\n` +
    `    a state of the feature: design.ts ${feature} ${platform} plan --as-screen <ids>; anything else: … plan --also-skip <ids> --skip-reason "<why>"`);
  const rv = plan.scope_review, fresh = rv ? plan.screens.filter((s: any) => !rv.ids?.includes(s.id)).length : 0;
  const scopeLine = rv ? `scope reviewed ${rv.at}${fresh ? `, ${fresh} screen(s) new since` : ''}` : 'scope not reviewed';
  if (!runDir || !existsSync(designDir)) {
    console.log(`Design check: ${summary(plan)}; ${scopeLine}; no run has captures yet.\n  next: ${!rv || fresh
      ? 'the user reviews the scope on the Design tab\'s Plan view and presses Save (design.ts … scope)'
      : 'capture during a run: `case ID` on the device script watches each row\'s screens and captures them (`design.ts … screens <TC-…>` lists them)'}`); return; }
  const capFile = join(designDir, 'captures.jsonl'), cmpFile = join(designDir, 'compare.json'), fFile = join(designDir, 'findings.json');
  const caps = existsSync(capFile) ? readFileSync(capFile, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
  const captured = new Set(caps.map(c => c.screen));
  const cmp = existsSync(cmpFile) ? read(cmpFile) : null, measured = new Set((cmp?.screens ?? []).map((s: any) => s.id));
  const found = existsSync(fFile) ? read(fFile) : null;
  const routed = plan.screens.filter((s: any) => s.status === 'routed'), left = routed.filter((s: any) => !captured.has(s.id));
  const at = (n: string) => existsSync(join(designDir, `${n}.json`)) ? statSync(join(designDir, `${n}.json`)).mtimeMs : 0;
  const cmpOf = new Map<string, any>((cmp?.screens ?? []).map((s: any) => [s.id, s]));
  const verdicts = Object.entries<any>(found?.screens ?? {}).flatMap(([sid, v]) => Object.entries<any>(v).filter(([id]) => !cmpOf.has(sid) || live(cmpOf.get(sid), id)).map(([, x]) => x));
  const open = verdicts.filter(v => v.verdict === 'question' && !v.decided).length, bugs = verdicts.filter(v => v.verdict === 'bug');
  const run = basename(runDir);
  const auto = new Set(caps.filter(c => c.auto).map(c => c.screen)).size;
  console.log(`Design check of ${run}: ${captured.size} of ${routed.length} routed screens captured${auto ? ` (${auto} automatically during the run)` : ''} (${plan.counts.no_route} no route), ${measured.size} measured, ` +
    (found ? `settled: ${bugs.length} bugs (${bugs.filter(v => v.ebug).length} ticked for eBugs), ${open} open questions` : 'not settled') + `; ${scopeLine}`);
  const unmeasured = [...captured].filter(s => !measured.has(s) || caps.filter(c => c.screen === s).at(-1).t > (cmp?.built_at ?? ''));
  const rows = new Map<string, number>(); for (const s of left) { const k = s.route.case || 'Design paths'; rows.set(k, (rows.get(k) ?? 0) + 1); }
  if (left.length) console.log(`  not captured: ${left.length} screens on ${rows.size} rows, e.g. ${[...rows].slice(0, 8).map(([c, n]) => `${c} (${n})`).join(', ')}`);
  const reviewed = cmp && at('builder') > Date.parse(cmp.built_at) && at('reviewer') > Date.parse(cmp.built_at);
  const next = unmeasured.length ? `check ${unmeasured.length} new capture(s): design.ts … check ${run}`
    : measured.size && !reviewed ? 'the two review passes over the sheets (conformance.md step 4), then settle'
    : reviewed && at('findings') < Math.max(at('builder'), at('reviewer')) ? `design.ts … settle ${run}`
    : open ? 'the user answers the questions on the Design tab and presses Save decisions (design.ts … decide)'
    : bugs.some(v => v.ebug) && !existsSync(join(designDir, 'ebug-findings.md')) ? `design.ts … ebugs ${run}, then the eBug drafts (spec-agent-v2 references/ebugs.md)`
    : left.length ? `capture the remaining screens during the next rounds (\`case ID\` watches them), or a design pass over \`design.ts … screens --left ${run}\`` : 'done';
  console.log(`  next: ${next}`);
}

function settle() {
  const cmp = read(join(designDir, 'compare.json'));
  const pass = (n: string) => { const p = join(designDir, `${n}.json`); if (!existsSync(p)) { console.error(`${p} missing: run the ${n} pass first (conformance.md step 4).`); process.exit(1); } return read(p); };
  const b = pass('builder'), r = pass('reviewer');
  const before = existsSync(join(designDir, 'findings.json')) ? read(join(designDir, 'findings.json')).screens : {};
  const hash = (o: unknown) => createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0, 12);
  const screens: Record<string, Record<string, any>> = {};
  let agree = 0, ask = 0, kept = 0;
  for (const s of cmp.screens) {
    const bs = b.screens?.[s.id] ?? {}, rs = r.screens?.[s.id] ?? {};
    // every candidate is answered: one neither pass judged is a question too (info kinds only when a pass named them)
    // a pass's verdict on a candidate the check no longer makes (an area left out since) is dropped
    const ids = new Set([...s.candidates.filter((c: Cand) => c.severity !== 'info').map((c: Cand) => c.id), ...[...Object.keys(bs), ...Object.keys(rs)].filter(id => live(s, id))]);
    for (const id of ids) {
      const x = bs[id], y = rs[id], prev = before[s.id]?.[id];
      if (prev?.decided) { (screens[s.id] ??= {})[id] = prev; kept++; continue; }
      // OK against N/A is no question (user, 2026-11-30: questions must be problems to decide): neither pass found a
      // bug, so it settles as N/A with the split kept
      const fine = (v?: string) => v === 'ok' || v === 'n/a', neither = !!x && !!y && fine(x.verdict) && fine(y.verdict) && x.verdict !== y.verdict;
      const same = x && y && x.verdict === y.verdict;
      const where = { kind: x?.kind ?? y?.kind, figma: x?.figma ?? y?.figma, app: x?.app ?? y?.app, ...(x?.problem ?? y?.problem ? { problem: x?.problem ?? y?.problem } : {}) };
      // each pass's note in English (`note`) and Traditional Chinese (`note_zh`): the Design tab shows the page's language
      const notes = { note: x?.note ?? '', note_zh: x?.note_zh, reviewer: y?.note ?? '', reviewer_zh: y?.note_zh };
      (screens[s.id] ??= {})[id] = same ? { ...where, verdict: x.verdict, severity: x.severity ?? y.severity, ...notes }
        : neither ? { ...where, verdict: 'n/a', ...notes, split: `builder ${x.verdict} · reviewer ${y.verdict}` }
        : { ...where, verdict: 'question', severity: x?.severity ?? y?.severity, ...notes, split: `builder ${x?.verdict ?? 'skipped'} · reviewer ${y?.verdict ?? 'skipped'}` };
      same || neither ? agree++ : ask++;
    }
  }
  linkProblems(cmp, screens);
  writeJsonRows(join(designDir, 'findings.json'), { settled_at: new Date().toISOString(), builder: hash(b), reviewer: hash(r), screens });
  console.log(`${shown(join(designDir, 'findings.json'))}: ${agree} agreed, ${ask} questions for the user${kept ? `, ${kept} user decisions kept` : ''}`);
}

// The Plan view's scope block: `DESIGN SCOPE <feature> <ios|android|pc|mac|both>`, then `exclude <screen or
// board id>: <reason>`, `include <id>` and `reviewed`. The Design screens are the same on both platforms of a pair, so
// `both` applies it to this table's platform and its twin (iOS ↔ Android, PC ↔ Mac) where each has a design plan.
function scope() {
  const lines = readFileSync(target && existsSync(target) ? target : 0, 'utf8').split('\n').map(l => l.trim()).filter(Boolean);
  const head = lines.findIndex(l => l.startsWith('DESIGN SCOPE'));
  if (head < 0) { console.error('No "DESIGN SCOPE" block in the input.'); process.exit(1); }
  const [, , f, p] = lines[head].split(/\s+/);
  if (f !== feature) { console.error(`The block is for ${f}, not ${feature}.`); process.exit(1); }
  const plats = p === 'both' ? [platform, twinPlatform(platform)].filter(x => existsSync(planPath(feature, x))) : [p];
  const day = new Date().toISOString().slice(0, 10);
  for (const pl of plats) {
    const old = planFresh(feature, pl, true), skip = new Set<string>(old.skip ?? []), reasons: Record<string, string> = { ...(old.skip_reasons ?? {}) };
    const included = new Set<string>(old.scope_included ?? []);
    for (const id of skip) reasons[id] ??= old.skip_reason ?? 'skipped';
    const known = new Set(old.screens.flatMap((s: any) => [s.id, s.board]));
    let reviewed = false, n = 0;
    for (const l of lines.slice(head + 1)) {
      const m = l.match(/^(exclude|include) (\S+?)(?:: (.+))?$/);
      if (l === 'reviewed') { reviewed = true; continue; }
      if (!m || (m[1] === 'exclude' && !m[3])) { console.error(`  skipped: ${l}${m ? ' (an exclusion needs a reason)' : ''}`); continue; }
      if (!known.has(m[2])) { console.error(`  skipped: ${m[2]} is not a screen or board of the plan`); continue; }
      if (m[1] === 'exclude') { skip.add(m[2]); reasons[m[2]] = m[3]; included.delete(m[2]); } else { skip.delete(m[2]); delete reasons[m[2]]; included.add(m[2]); }
      n++;
    }
    const plan = buildPlan(feature, pl, { skip: [...skip], skipReason: old.skip_reason ?? undefined, reasons,
      review: reviewed ? { at: day, by: 'user', ids: old.screens.map((s: any) => s.id) } : old.scope_review, included: [...included], asScreens: old.as_screens, routes: old.routes });
    console.log(`${pl}: ${n} change(s)${reviewed ? ', scope marked reviewed' : ''}; ${summary(plan)}`);
  }
}

// The Design tab's decisions block: `DESIGN DECISIONS <feature> <platform>`, then `<run> <screen> <id>: bug|ok|n/a|eBug|no eBug`,
// a verdict optionally followed by `: <why>` (the user's reason, user 2026-11-04: why a difference is not a problem), kept as `why`.
function decide() {
  const text = readFileSync(target && existsSync(target) ? target : 0, 'utf8');
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const head = lines.findIndex(l => l.startsWith('DESIGN DECISIONS'));
  if (head < 0) { console.error('No "DESIGN DECISIONS" block in the input.'); process.exit(1); }
  const [, , f, p] = lines[head].split(/\s+/);
  if (f !== feature || p !== platform) { console.error(`The block is for ${f} ${p}, not ${feature} ${platform}.`); process.exit(1); }
  const day = new Date().toISOString().slice(0, 10), files = new Map<string, any>();
  let n = 0;
  for (const l of lines.slice(head + 1)) {
    const m = l.match(/^(\S+) (\S+) (\S+): (bug|ok|n\/a|eBug|no eBug)(?:: (.+))?$/);
    if (!m) { console.error(`  skipped: ${l}`); continue; }
    const [, run, scr, id, v, why] = m, fp = join(runOf(run), 'design', 'findings.json');
    if (!files.has(fp)) files.set(fp, existsSync(fp) ? read(fp) : { settled_at: null, screens: {} });
    const cmp = existsSync(join(runOf(run), 'design', 'compare.json')) ? read(join(runOf(run), 'design', 'compare.json')) : { screens: [] };
    const cand = cmp.screens.find((s: any) => s.id === scr)?.candidates.find((c: Cand) => c.id === id);
    const item = ((files.get(fp).screens[scr] ??= {})[id] ??= { kind: cand?.kind, figma: cand?.figma, app: cand?.app, severity: cand?.severity, verdict: 'unreviewed' });
    if (v === 'eBug') item.ebug = true; else if (v === 'no eBug') delete item.ebug; else { item.verdict = v; if (v !== 'bug') delete item.ebug; }
    if (why?.trim()) item.why = why.trim(); else if (v !== 'eBug' && v !== 'no eBug') delete item.why;
    item.decided = `user ${day}`; n++;
  }
  for (const [fp, data] of files) writeJsonRows(fp, data);
  console.log(`${n} decision(s) written to ${[...files.keys()].map(shown).join(', ')}`);
}

// The settled bugs to file, one block each, in the shape spec-agent-v2's eBug drafting reads.
function ebugs() {
  const plan = planFresh(feature, platform, true);
  const cmp = read(join(designDir, 'compare.json')), found = read(join(designDir, 'findings.json')).screens;
  const all = process.argv.includes('--all'), key = plan.file?.fileKey ?? plan.file?.key ?? '';
  const out: string[] = [`# Design check bugs — ${basename(runDir)}`, '', `Build ${cmp.build || '(not recorded)'} · ${feature} · ${platform}. Drafted through spec-agent-v2 references/ebugs.md: [UI], owner RD (PM when the spec's own text must change), never [UX].`, ''];
  let n = 0;
  // one problem on several screens is one entry (user, 2026-11-30): the first screen's, then every other screen with it
  const done = new Set<string>(), members = (k: string) => cmp.screens.flatMap((x: any) => Object.entries<any>(found[x.id] ?? {})
    .filter(([i, w]) => w.problem_key === k && w.verdict === 'bug' && live(x, i)).map(([i]) => ({ s: x, id: i })));
  for (const s of cmp.screens) for (const [id, v] of Object.entries<any>(found[s.id] ?? {})) {
    if (v.verdict !== 'bug' || !live(s, id)) continue;
    const group: { s: any; id: string }[] = v.problem_key ? members(v.problem_key) : [{ s, id }];
    if (v.problem_key && done.has(v.problem_key)) continue;
    if (!all && !group.some(g => found[g.s.id][g.id].ebug)) continue;
    if (v.problem_key) done.add(v.problem_key);
    const c = s.candidates.find((x: Cand) => x.id === id) ?? { kind: v.kind ?? id.split(':')[0], figma: v.figma, app: v.app };
    const route = plan.screens.find((x: any) => x.id === s.id)?.route, row = route?.case && existsSync(join(table, 'cases.csv')) ? readTable(join(table, 'cases.csv')).find(r => r.ID === route.case) : undefined;
    const what = (o: any) => o?.text ? `「${o.text}」` : o?.color ? o.color : o?.name ?? '';
    n++;
    out.push(`## ${n}. ${s.name} — ${c.kind}${v.severity ? ` (${v.severity})` : ''}`, '',
      `- Screen: ${s.name} (${s.board_name}), Figma ${s.id}${key ? ` — https://www.figma.com/design/${key}?node-id=${encodeURIComponent(s.id.replace(':', '-'))}` : ''}`,
      route?.how === 'figma' && !s.case ? `- Reached by the Design's arrows: ${route.action}` : `- Reached by: ${s.case || route?.case || '?'}${row ? ` — Precondition: ${row.Precondition || '–'}; Action: ${row.Action}` : ''}`,
      `- Figma: ${what(c.figma)}`, `- App: ${what(c.app)}${c.delta ? ` (${Object.entries(c.delta).map(([a, b]) => `${a} ${b}`).join(', ')})` : ''}`,
      `- Verdict: ${v.note ?? ''}${v.reviewer && v.reviewer !== v.note ? ` / ${v.reviewer}` : ''}${v.decided ? ` (${v.decided}${v.why ? `: ${v.why}` : ''})` : ''}`,
      `- Image: ${s.png.replace(/\.png$/, '-sheet.png')} (Figma left, app right)`, `- Finding id: ${s.id} ${id}`,
      ...(group.length > 1 ? [`- Same problem on ${group.length} screens (one eBug; list every screen in the Repro steps or Note): ${group.map(g => `${g.s.name} ${g.s.id} (${g.id}, image ${g.s.png.replace(/\.png$/, '-sheet.png')})`).join('; ')}`] : []), '');
  }
  writeFileSync(join(designDir, 'ebug-findings.md'), out.join('\n'));
  console.log(`${shown(join(designDir, 'ebug-findings.md'))}: ${n} bug(s)${all ? '' : ' ticked for eBugs'}`);
}

// One problem on several screens is one eBug (user, 2026-11-30): settle gives the bugs and questions that repeat on
// two or more screens the same `problem` key, and the Design tab applies a decision to every item with that key. Same
// problem = a pass named it so (`problem` on its verdict), else the same kind on the same Figma text with the same app
// value (words, colour, rounded measures), else, for a visual item, the same first sentence of its note.
function linkProblems(cmp: any, screens: Record<string, Record<string, any>>) {
  const norm = (x: unknown) => String(x ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
  const round = (d: any) => d ? Object.entries(d).map(([k, v]) => `${k}=${typeof v === 'number' ? Math.round(v) : norm(v)}`).sort().join(',') : '';
  const first = (s: string) => norm(s.split(/(?<=[.。:：;；])\s/)[0]).replace(/[^\p{L}\p{N} ]/gu, '');
  const keyOf = (scr: any, id: string, v: any) => {
    if (v.problem) return `named:${norm(v.problem)}`;
    const c = scr?.candidates?.find((x: Cand) => x.id === id) ?? v, f = c.figma ?? {}, a = c.app ?? {};
    if (!id.startsWith('visual:') && f.text) return `${c.kind}|${norm(f.text)}|${norm(a.text ?? a.color ?? '')}|${round(c.delta)}`;
    const s = first(v.note || v.reviewer || ''); return s.length >= 20 ? `visual|${s}` : null;
  };
  const groups = new Map<string, { scr: string; id: string }[]>();
  for (const [sid, items] of Object.entries(screens)) for (const [id, v] of Object.entries(items)) {
    delete v.problem_key;
    if (!['bug', 'question'].includes(v.verdict)) continue;
    const k = keyOf(cmp.screens.find((x: any) => x.id === sid), id, v); if (k) (groups.get(k) ?? groups.set(k, []).get(k)!).push({ scr: sid, id });
  }
  for (const [k, list] of groups) if (new Set(list.map(x => x.scr)).size >= 2)
    for (const x of list) screens[x.scr][x.id].problem_key = createHash('sha256').update(k).digest('hex').slice(0, 8);
}

// a verdict still about something the check measures: its candidate, or a reviewer's visual item
function live(s: any, id: string) { return id.startsWith('visual:') || s.candidates.some((c: Cand) => c.id === id); }

function ratio(a: string, b: string) {
  if (!a || !b) return 0;
  const m = a.length, n = b.length; let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return 1 - prev[n] / Math.max(m, n);
}
function deltaE(a: string, b: string) {
  const lab = (h: string) => { const [r, g, bl] = [1, 3, 5].map(i => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c > 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92; });
    const f = (t: number) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
    const [x, y, z] = [(r * 0.4124 + g * 0.3576 + bl * 0.1805) / 0.95047, r * 0.2126 + g * 0.7152 + bl * 0.0722, (r * 0.0193 + g * 0.1192 + bl * 0.9505) / 1.08883].map(f);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
  const p = lab(a), q = lab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}
function r1n(n: number) { return Math.round(n * 10) / 10; }
function r1(b: number[]) { return b.map(r1n); }
function r3(n: number) { return Math.round(n * 1000) / 1000; }

// a number's format (full check only): a date (three groups split by / - .) keeps its digit counts (「2026/08/19」 is
// not 「26/08/19」), any other number is one mark whatever its digits (credits, sizes and times are sample data)
function numShape(t: string) { return t.replace(/\s+/g, ' ').trim().replace(/\d+[/.-]\d+[/.-]\d+/g, d => d.replace(/\d/g, '9')).replace(/\d+([.,]\d+)*/g, '#'); }
