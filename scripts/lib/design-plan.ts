// Design check plan (figma skill, references/conformance.md): one entry per Design screen that figma-source read,
// with the spec agent v2 row that reaches it on the phone. The spec agent v2 analysis already traced every flow arrow and every
// control to rows, so no separate navigation plan is written: a screen is reached by
//   on      a row that presses a control drawn on this screen (inventory.json controls → control-trace.json press)
//   arrow   a row that walks a flow arrow ending on this screen (inventory.json arrows → requirements.md → rows)
//   cited   a row whose Notes or Spec Ref name the screen's node id (a frame the inventory does not list)
//   quoted  only for a screen no high-fit way reaches (REQ-030: a tooltip drawn open on a close-up of the panel shares
//           every control with the panel): a row whose Action or Expected Result quotes 「…」 a line of 12 or more
//           characters that this screen alone draws
// Shared controls (back, close, tab bar) sit on dozens of screens, so a row pressing one says little about which screen
// it was on: each way gets a `fit` — high for an arrow into the screen or a control on at most 3 screens, mid up to 10,
// low beyond. The baseline is the row with the best fit, then the best latest result (Pass, then Fail, then anything
// else), then the earliest in the journey (phases.json segment order); up to four others are kept as alternatives. On
// a low fit the row only reaches the area: the runner brings about the state the screen's name shows (a failure, an
// empty list) the way the row's Precondition does for its own state.
// On its own (user, 2026-11-03): with no spec agent v2 table, or for a screen no row reaches, the route is the shortest
// path along the Design's own flow arrows (figma-source out/arrows.json) from a screen no arrow leads into (`how:
// figma`, `steps`: each screen and the control pressed on it). When the feature has a spec agent v2 table, such a screen is
// also marked `gap`: a Design screen the table has no row for, which the analysis answers (reading-the-spec / analysis
// passes), not the design check. A screen no arrow reaches takes the path of the nearest reached screen on its board
// (`fit: variant`: a state drawn beside it). A screen with none of these is `no-route`.
// Reads specs/<set>/extracted/figma-source/design/out/ (screens.json and the board files; rebuilt by figma-source.ts
// merge), extracted/inventory.json, arrows.json and figma/shots.json, the table's cases.csv, requirements.md and
// control-trace.json, the newest phases.json and every runs/*/results.csv. Writes <table>/design/plan.json (committed).
// The plan is built again whenever one of those inputs is newer than it (planFresh), keeping what the user decided:
// the skip list with a reason per screen or board (`skip_reasons`), and the scope review (`scope_review`: when the user
// reviewed the plan on the Design tab's Plan view, and the screen ids it covered, so screens added later show as new),
// and the flagged screens the user chose to include before the review was done (`scope_included`; user, 2026-11-04: an
// include saved on its own was lost, so the Plan view asked about the screen again).
// Each entry also carries `flags`, the reasons the Plan view asks the user to look at it:
//   area     the row only reaches the area (fit low): the runner brings about the state the frame shows
//   variant  a state drawn beside a reached screen, brought about there (Design path)
//   drawing  narrower than a phone (under 360 pt): a card or detail drawn on its own, not a whole screen
//   partial  a close-up of part of a phone (a panel with a tooltip open): the check measures only the area it draws
//   gap      no spec agent v2 row reaches it (the analysis adds one)
// `not_screens` (video-enhance REQ-030): every other frame on a read board that is neither a screen, inside one nor
// around one, 150 × 150 pt or larger (a lookup table, a note card, a close-up narrower than a phone). `design.ts …
// status` lists them until each is a screen or skipped with a reason (`plan --skip <id> --skip-reason …`), so a state
// drawn at an unusual size is never left out without someone deciding it. Boards that are one frame on their own (an
// icon sheet, a close-up drawn as its own board) and GROUPs are listed too (2026-11-19: both had slipped past it).
// `as_screens` (`plan --as-screen <ids>`): listed frames a person decided are screens after all; each is planned as a
// partial screen measured inside a phone as wide as the board's phones (else 375 pt). No Figma call: the board files
// already hold them.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { readRecords } from './csv.ts';
import { arrowRequirement, normLabel, requirementRows, tcList } from './coverage.ts';
import { draftsDir, featureDir, readTable, tableDir, writeJson } from './library.ts';
import { listSpecSets } from './specs.ts';

const read = (p: string): any => JSON.parse(readFileSync(p, 'utf8'));
export const planPath = (feature: string, platform: string) => join(tableDir(feature, platform), 'design', 'plan.json');

// the newest spec set with a figma-source Design read (its committed responses; out/ is rebuilt from them)
export function designSet(feature: string) {
  const specs = join(featureDir(feature), 'specs'), src = (s: string) => join(specs, s, 'extracted', 'figma-source', 'design');
  return [...listSpecSets(feature)].reverse().map(s => s.folder).find(s => existsSync(join(src(s), 'out', 'screens.json'))
    || existsSync(join(src(s), 'rest', 'boards'))
    || (existsSync(join(src(s), 'responses')) && readdirSync(join(src(s), 'responses')).some(f => f.startsWith('chunk-'))));
}

// A computer that pulled the repo has the responses and the shared board images but no out/: rebuild it (merge, then
// crop), with no Figma call. Also when the responses are newer than out/ (someone else read a changed board).
// Two routes write the source (figma skill, references/source.md): REST + one use_figma call (the default since
// 2026-11-11; committed as rest/boards/*.gz, unpacked here) or use_figma only (committed responses, merged here);
// source.json names the newest one (none: use_figma only).
export function ensureSource(feature: string, set: string, quiet = false) {
  const dir = join(featureDir(feature), 'specs', set, 'extracted', 'figma-source', 'design'), out = join(dir, 'out', 'screens.json');
  const route = existsSync(join(dir, 'source.json')) ? read(join(dir, 'source.json')).route : 'mcp', boards = join(dir, 'rest', 'boards');
  if (route === 'rest' && existsSync(boards)) {
    const gz = readdirSync(boards).filter(f => f.endsWith('.gz')), newestGz = Math.max(0, ...gz.map(f => statSync(join(boards, f)).mtimeMs));
    if (existsSync(out) && statSync(out).mtimeMs >= newestGz) { rescreen(feature, set, out, quiet); return; }
    mkdirSync(join(dir, 'out'), { recursive: true });
    for (const f of readdirSync(join(dir, 'out'))) if (/\.(json|xml)$/.test(f)) rmSync(join(dir, 'out', f));
    for (const f of gz) writeFileSync(join(dir, 'out', f.slice(0, -3)), gunzipSync(readFileSync(join(boards, f))));
    if (!quiet) console.log(`(figma source: ${gz.length} file(s) unpacked from rest/boards, the REST read of ${read(join(dir, 'source.json')).read_at})`);
    rescreen(feature, set, out, quiet, true);
    const r = spawnSync(process.execPath, [join(import.meta.dirname, '..', 'figma-source.ts'), feature, set, 'crop', 'design'], { encoding: 'utf8' });
    if (!quiet) console.log(`(figma-source crop: ${(r.stdout || r.stderr).trim().split('\n').at(-1)})`);
    return;
  }
  const resp = join(dir, 'responses');
  const newest = existsSync(resp) ? Math.max(0, ...readdirSync(resp).map(f => statSync(join(resp, f)).mtimeMs)) : 0;
  if (existsSync(out) && statSync(out).mtimeMs >= newest) { rescreen(feature, set, out, quiet); return; }
  for (const step of ['merge', 'crop']) {
    const r = spawnSync(process.execPath, [join(import.meta.dirname, '..', 'figma-source.ts'), feature, set, step, 'design'], { encoding: 'utf8' });
    if (!quiet) console.log(`(figma-source ${step}: ${(r.stdout || r.stderr).trim().split('\n').at(-1)})`);
    // exit 10 / 11: a board is incomplete / one the spec agent v2 knows was never read; the rest is merged and the plan
    // names the gaps (sourceGaps)
    if (r.status !== 0 && r.status !== 10 && r.status !== 11 && step === 'merge') throw new Error(`figma-source merge failed: ${(r.stderr || r.stdout).trim()}`);
  }
}

// screens.json written by an older findScreens (figma-source.ts changed since, or unpacked from a REST read saved
// with one) is found again from the board files, so what counts as a screen is the same on every feature (REQ-030)
function rescreen(feature: string, set: string, out: string, quiet: boolean, always = false) {
  const src = join(import.meta.dirname, '..', 'figma-source.ts');
  if (!always && statSync(out).mtimeMs >= statSync(src).mtimeMs) return;
  const r = spawnSync(process.execPath, [src, feature, set, 'screens', 'design'], { encoding: 'utf8' });
  if (!quiet) console.log(`(figma-source screens: ${(r.stdout || r.stderr).trim().split('\n').at(-1)})`);
  // a screen found this way has no image of its own yet: cut them from the board images already on disk (no Figma
  // call; the check and the Design tab fall back to the board image when Pillow is missing). `always` runs crop anyway.
  if (always || r.status !== 0) return;
  const crops = join(dirname(out), 'crops');
  const missing = read(out).some((s: any) => !existsSync(join(crops, s.board.replace(/[:;]/g, '-'), `${s.id.replace(/[:;]/g, '-')}.png`)));
  if (!missing) return;
  const c = spawnSync(process.execPath, [src, feature, set, 'crop', 'design'], { encoding: 'utf8' });
  if (!quiet) console.log(`(figma-source crop: ${(c.stdout || c.stderr).trim().split('\n').at(-1)})`);
}

// frames a person made screens (`plan --as-screen`): read from the board files, measured as partial screens
function promoted(out: string, screens: any[], ids: string[]) {
  const have = new Set(screens.map((s: any) => s.id)), got: any[] = [];
  if (!ids.length) return got;
  for (const f of readdirSync(out).filter(f => /^\d+-\d+\.json$/.test(f)).sort()) {
    const { board, nodes } = read(join(out, f));
    const widths = screens.filter((s: any) => s.board === board.id && !s.partial).map((s: any) => s.abs[2]).sort((a: number, b: number) => a - b);
    for (const n of nodes) if (ids.includes(n.id) && !have.has(n.id) && n.abs) {
      const w = widths.length ? widths[Math.floor(widths.length / 2)] : 375;
      got.push({ board: board.id, id: n.id, name: n.name, box: n.box, abs: n.abs, partial: true, promoted: true, ...(Math.abs(n.abs[2] - w) > 0.02 * w ? { phone_w: w } : {}) });
      have.add(n.id);
    }
  }
  return got;
}

function notScreens(out: string, screens: any[], skip: Set<string>) {
  const ids = new Set(screens.map((s: any) => s.id)), left: any[] = [];
  for (const f of readdirSync(out).filter(f => /^\d+-\d+\.json$/.test(f)).sort()) {
    const { board, nodes } = read(join(out, f));
    if (skip.has(board.id)) continue;
    const byId = new Map<string, any>(nodes.map((n: any) => [n.id, n]));
    const up = (n: any) => { const a: string[] = []; for (let q = byId.get(n.parent); q; q = byId.get(q.parent)) a.push(q.id); return a; };
    const under = new Set<string>();   // ancestors of a screen (sections, groups holding screens)
    for (const n of nodes) if (ids.has(n.id)) for (const a of up(n)) under.add(a);
    const cands = nodes.filter((n: any) => ['FRAME', 'INSTANCE', 'COMPONENT', 'GROUP'].includes(n.type) && !n.hidden && (n.drawn ?? 1) >= 0.5
      && n.box && n.box[2] >= 150 && n.box[3] >= 150 && !ids.has(n.id) && !under.has(n.id) && !up(n).some(a => ids.has(a)) && !skip.has(n.id));
    const cs = new Set(cands.map((n: any) => n.id));
    for (const n of cands) if (!up(n).some(a => cs.has(a))) left.push({ id: n.id, name: n.name, board: board.id, board_name: board.name, size: [Math.round(n.box[2]), Math.round(n.box[3])] });
  }
  return left;
}

// the plan as it stands, built again first when an input changed since (or when there is none)
export function planFresh(feature: string, platform: string, quiet = false) {
  const p = planPath(feature, platform), table = tableDir(feature, platform);
  const old = existsSync(p) ? read(p) : null, set = designSet(feature) ?? old?.spec_set;
  if (set) ensureSource(feature, set, quiet);
  const ex = set && join(featureDir(feature), 'specs', set, 'extracted');
  const inputs = [join(table, 'cases.csv'), join(table, 'requirements.md'), join(table, 'control-trace.json'),
    ...(ex ? [join(ex, 'figma-source', 'design', 'out', 'screens.json'), join(ex, 'figma-source', 'design', 'scope.json'), join(ex, 'inventory.json'),
      ...(existsSync(ex) ? readdirSync(ex).filter(f => /^figma-inventory-.*\.json$/.test(f)).map(f => join(ex, f)) : [])] : [])].filter(existsSync);
  // plans built before the source-gap check (2026-11-04) are built again once
  if (old && !old.source_gaps) old.built_at = '1970-01-01T00:00:00Z';
  const stale = !old || old.spec_set !== set || inputs.some(f => statSync(f).mtimeMs > Date.parse(old.built_at));
  // the source gaps are cheap and follow the board files themselves, so they are taken again on every call
  if (!stale) return { ...old, source_gaps: sourceGaps(feature, set, new Set(old.skip ?? [])) };
  const plan = buildPlan(feature, platform, { set, ...kept(old) });
  if (!quiet) console.log(`(plan built again: ${old ? 'its inputs changed' : 'there was none'}) ${summary(plan)}`);
  return plan;
}

// Boards the source read lacks (REQ-080, 2026-11-04: 1016_Chat navigation was never read and its rows went straight
// into a design pass): every Design board the spec agent v2's inventories hold (figma-inventory-*.json on the Design file)
// that has no merged out/<board>.json and is not excluded by the user (`unread`), and every board merge left
// incomplete (`incomplete`). Both block the design check until read. Boards only the saved `list` return names
// (`listed`: often superseded versions the spec does not cover) are shown, not blocking: the Plan view and status
// name them so someone decides whether the spec covers them.
export function sourceGaps(feature: string, set: string, skip: Set<string> = new Set()) {
  const ex = join(featureDir(feature), 'specs', set, 'extracted'), dir = join(ex, 'figma-source', 'design');
  const fileKey = existsSync(join(ex, 'figma-frames.json')) ? read(join(ex, 'figma-frames.json')).files?.design?.fileKey : undefined;
  const summary = existsSync(join(dir, 'out', 'summary.json')) ? read(join(dir, 'out', 'summary.json')) : null;
  // a region board ("<parent>/<name>" with a box: loose frames on a page or in a frame) is read when the source read
  // merged every top-level board whose centre lies in its box (2026-11-05, phd/scrollable-collage: a Design page of
  // loose frames, cut into regions by the spec agent v2, was reported unread although every frame was merged)
  const boxes = new Map<string, number[]>((summary?.boards ?? []).map((b: any) => {
    const p = join(dir, 'out', `${b.id.replace(/[:;]/g, '-')}.json`); return [b.id, existsSync(p) ? read(p).board?.box : null] as [string, number[]];
  }).filter(([, b]: [string, any]) => b));
  const inBox = (r: number[], b: number[]) => { const cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2; return cx >= r[0] && cx <= r[0] + r[2] && cy >= r[1] && cy <= r[1] + r[3]; };
  const regions = new Map<string, number[]>();
  const merged = (id: string) => existsSync(join(dir, 'out', `${id.replace(/[:;]/g, '-')}.json`)) || (regions.has(id) &&
    [...boxes.values()].some(b => inBox(regions.get(id)!, b)) && !(summary?.incomplete ?? []).some((i: any) => i.box && inBox(regions.get(id)!, i.box)));
  const known = new Map<string, string>();
  for (const f of existsSync(ex) ? readdirSync(ex).filter(f => /^figma-inventory-.*\.json$/.test(f)).sort() : []) {
    const d = read(join(ex, f));
    if (fileKey && d.file === fileKey) for (const [id, name, ...box] of d.boards ?? []) {
      if (!known.has(id)) known.set(id, name);
      if (String(id).includes('/') && box.length === 4) regions.set(id, box);
    }
  }
  const incomplete = (existsSync(join(dir, 'out', 'summary.json')) ? read(join(dir, 'out', 'summary.json')).incomplete ?? [] : [])
    .filter((i: any) => !skip.has(i.board)).map((i: any) => ({ id: i.board, name: i.name, missing: i.missing }));
  const unread = [...known].filter(([id]) => !merged(id) && !skip.has(id) && !incomplete.some((i: any) => i.id === id)).map(([id, name]) => ({ id, name }));
  const sc = existsSync(join(dir, 'scope.json')) ? read(join(dir, 'scope.json')) : null;
  // listed rows: [id, name, type, section] for a section's boards
  const listed = (sc?.listed ?? []).filter((l: any[]) => l.length > 3 && l[2] !== 'SECTION' && !merged(l[0]) && !known.has(l[0]) && !skip.has(l[0]))
    .map((l: any[]) => ({ id: l[0], name: l[1] }));
  return { unread, incomplete, listed, page_listed: !!sc?.listed };
}
export const gapLine = (g: { unread: any[]; incomplete: any[] }) => [
  ...g.unread.map(b => `board ${b.id} 「${b.name}」 is not in the Design source read`),
  ...g.incomplete.map(b => `board ${b.id} 「${b.name}」 read incompletely (${b.missing.slice(0, 3).join(', ')})`)].join('; ');

// what a rebuild keeps from the plan before it
export const kept = (old: any) => ({ skip: old?.skip, skipReason: old?.skip_reason ?? undefined, reasons: old?.skip_reasons, review: old?.scope_review, included: old?.scope_included, asScreens: old?.as_screens, routes: old?.routes });

export const summary = (plan: any) => {
  const fits = ['high', 'mid', 'low'].map(f => `${plan.screens.filter((e: any) => e.route?.fit === f).length} ${f}`).join(' / ');
  return `${plan.counts.screens} screens, ${plan.counts.routed - (plan.counts.figma_paths ?? 0)} reached by ${Object.keys(plan.by_case).length} rows (fit ${fits}), ` +
    `${plan.counts.figma_paths ?? 0} by Design arrows only${plan.spec_agent_v2 ? ` (${plan.counts.gaps} gaps in the table)` : ' (no spec agent v2 table)'}, ${plan.counts.no_route} no route, ${plan.counts.excluded} excluded`;
};

type PlanOpt = { set?: string; skip?: string[]; skipReason?: string; reasons?: Record<string, string>; review?: any; included?: string[]; asScreens?: string[]; routes?: Record<string, string> };
export function buildPlan(feature: string, platform: string, opt: PlanOpt = {}): any {
  const specs = join(featureDir(feature), 'specs'), table = tableDir(feature, platform);
  const set = opt.set ?? designSet(feature);
  if (set) ensureSource(feature, set, true);
  if (!set) throw new Error('No spec set with figma-source/design/out/screens.json: read the Design boards first (figma skill, references/source.md), or run figma-source.ts merge.');
  const ex = join(specs, set, 'extracted'), out = join(ex, 'figma-source', 'design', 'out');
  const skip = new Set(opt.skip ?? []), skipReason = opt.skipReason ?? 'skipped', reasons = opt.reasons ?? {};

  const frames = existsSync(join(ex, 'figma-frames.json')) ? read(join(ex, 'figma-frames.json')) : {};
  const inv = existsSync(join(ex, 'inventory.json')) ? read(join(ex, 'inventory.json')) : { screens: [], controls: [], arrows: [] };
  const edges = new Map<string, any>((existsSync(join(ex, 'arrows.json')) ? read(join(ex, 'arrows.json')).arrows : []).map((a: any) => [a.arrow, a]));
  const shots = existsSync(join(ex, 'figma', 'shots.json')) ? read(join(ex, 'figma', 'shots.json')) : {};
  const hasTable = existsSync(join(table, 'cases.csv'));
  const rows = hasTable ? readTable(join(table, 'cases.csv')) : [], row = new Map(rows.map(r => [r.ID, r]));
  const reqText = existsSync(join(table, 'requirements.md')) ? readFileSync(join(table, 'requirements.md'), 'utf8') : '';
  const reqRows = requirementRows(rows, reqText);
  const trace = existsSync(join(table, 'control-trace.json')) ? read(join(table, 'control-trace.json')).entries : [];
  const pressBy = new Map<string, string[]>(trace.map((e: any) => [e.group, tcList(e.press ?? '')]));

  // journey order: the newest phases.json, segment by segment
  const drafts = existsSync(draftsDir(feature, platform)) ? readdirSync(draftsDir(feature, platform)).sort().reverse() : [];
  const phasesFile = drafts.map(d => join(draftsDir(feature, platform), d, 'phases.json')).find(existsSync);
  const order = new Map<string, { i: number; seg: string }>();
  for (const ph of phasesFile ? read(phasesFile).phases : []) for (const sg of ph.segments ?? []) for (const c of sg.cases ?? [])
    if (!order.has(c)) order.set(c, { i: order.size, seg: sg.id });

  // latest result per case over every run folder
  const latest = new Map<string, { result: string; run: string; at: number }>();
  const runsDir = join(table, 'runs');
  for (const d of existsSync(runsDir) ? readdirSync(runsDir).filter(d => statSync(join(runsDir, d)).isDirectory()) : []) {
    const rc = join(runsDir, d, 'results.csv');
    if (!existsSync(rc)) continue;
    for (const r of readRecords(readFileSync(rc, 'utf8'))) {
      const at = Date.parse(r['Recorded At']) || 0;
      if (r.ID && (latest.get(r.ID)?.at ?? -1) <= at) latest.set(r.ID, { result: r.Result || 'Not run', run: d, at });
    }
  }

  // figma-source screens, matched to inventory screens by id, else by the largest overlap on the canvas
  const screens: any[] = [...read(join(out, 'screens.json')), ...promoted(out, read(join(out, 'screens.json')), opt.asScreens ?? [])];
  const boards = new Map<string, any>();
  for (const s of screens) if (!boards.has(s.board)) {
    const f = join(out, `${s.board.replace(/[:;]/g, '-')}.json`);
    boards.set(s.board, existsSync(f) ? read(f).board : { id: s.board, name: s.board });
  }
  const overlap = (a: number[], b: number[]) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
  // (or one drawn inside it: an older inventory may list a card inside a long page, such as a 343 pt outline card in
  // a 375 pt chat, as its screen)
  const invScreen = (s: any) => inv.screens.find((x: any) => x.id === s.id)
    ?? inv.screens.filter((x: any) => x.box && (overlap(x.box, s.abs) > 0.5 * s.abs[2] * s.abs[3] || overlap(x.box, s.abs) > 0.8 * x.box[2] * x.box[3]))
      .sort((a: any, b: any) => overlap(b.box, s.abs) - overlap(a.box, s.abs))[0];

  // the Design's own flow arrows: the shortest path to each screen from an entry screen (no arrow leads into it)
  const names = new Map<string, string>(screens.map(s => [s.id, s.name]));
  const nodeName = (id: string, board: string) => { const f = join(out, `${board.replace(/[:;]/g, '-')}.json`);
    if (!nodeNames.has(board)) nodeNames.set(board, new Map(existsSync(f) ? read(f).nodes.map((n: any) => [n.id, n.text?.characters?.trim() || n.name]) : []));
    return nodeNames.get(board)!.get(id) ?? id; };
  const nodeNames = new Map<string, Map<string, string>>();
  const flows = (existsSync(join(out, 'arrows.json')) ? read(join(out, 'arrows.json')) : []).filter((a: any) => a.kind !== 'pointer' && a.from && a.to && a.from !== a.to && names.has(a.from) && names.has(a.to));
  const into = new Set(flows.map((a: any) => a.to)), path = new Map<string, any[]>();
  const queue = [...new Set(flows.map((a: any) => a.from).filter((f: string) => !into.has(f)))] as string[];
  for (const q of queue) path.set(q, []);
  while (queue.length) { const at = queue.shift()!;
    for (const a of flows.filter((a: any) => a.from === at && !path.has(a.to))) {
      path.set(a.to, [...path.get(at)!, { screen: names.get(at), control: a.control ? nodeName(a.control.id ?? a.control, a.board) : '(arrow without a control)', arrow: a.id }]); queue.push(a.to); } }
  // a screen no arrow reaches is usually a state drawn beside one that is (a failure, an empty list, a loading frame):
  // the nearest reached screen on the same board, then bring about the state its name says
  const variantOf = (s: any) => screens.filter(x => x.board === s.board && x.id !== s.id && path.has(x.id))
    .sort((a, b) => Math.hypot(a.abs[0] - s.abs[0], (a.abs[1] - s.abs[1]) * 2) - Math.hypot(b.abs[0] - s.abs[0], (b.abs[1] - s.abs[1]) * 2))[0];

  const groupScreens = new Map<string, Set<string>>();
  for (const c of inv.controls) for (const sc of c.screens ?? []) { if (!groupScreens.has(c.group)) groupScreens.set(c.group, new Set()); groupScreens.get(c.group)!.add(sc); }
  const fitOf = (n: number) => n <= 3 ? 2 : n <= 10 ? 1 : 0;
  // each screen's own text lines (drawn on no other screen), and each row's quoted 「…」 texts, for `quoted` ways
  const linesOf = new Map<string, Set<string>>();
  for (const b of new Set(screens.map((x: any) => x.board))) {
    const f = join(out, `${String(b).replace(/[:;]/g, '-')}.json`); if (!existsSync(f)) continue;
    const nodes: any[] = read(f).nodes ?? [];
    for (const sc of screens.filter((x: any) => x.board === b)) {
      const [x, y, w, h] = sc.abs, set = new Set<string>();
      for (const n of nodes) if (n.type === 'TEXT' && !n.hidden && n.text?.characters && n.abs && n.abs[0] >= x && n.abs[1] >= y && n.abs[0] + n.abs[2] <= x + w + 1 && n.abs[1] + n.abs[3] <= y + h + 1)
        for (const l of String(n.text.characters).split('\n')) { const k = normLabel(l.trim()); if (k.length >= 12) set.add(k); }
      linesOf.set(sc.id, set);
    }
  }
  const ownLines = new Map<string, string[]>([...linesOf].map(([id, set]) => [id, [...set].filter(l => ![...linesOf].some(([o, os]) => o !== id && os.has(l)))]));
  const quoteMemo = new Map<string, Set<string>>();
  const quotes = (r: any) => { let q = quoteMemo.get(r.ID);
    if (!q) { q = new Set([...`${r.Action} ${r['Expected Result']}`.matchAll(/「([^」]+)」/g)].map(m => normLabel(m[1].trim()))); quoteMemo.set(r.ID, q); }
    return q; };
  const score = (tc: string) => ({ Pass: 3, Fail: 2, Inconclusive: 1 } as Record<string, number>)[latest.get(tc)?.result ?? ''] ?? 0;
  const active = new Set(rows.filter(r => r.Change !== 'removed').map(r => r.ID));
  const entries = screens.map(s => {
    const board = boards.get(s.board), ivs = invScreen(s), sid = ivs?.id ?? s.id;
    const png = Object.entries(shots).find(([, v]: any) => v.board === s.board)?.[0];
    const base = { id: s.id, name: s.name, board: s.board, board_name: board?.name ?? s.board, abs: s.abs, board_box: board?.box ?? null,
      board_png: png ? `specs/${set}/extracted/figma/${png}` : null, inventory_screen: ivs?.id ?? null,
      ...(s.partial ? { partial: true } : {}), ...(s.phone_w ? { phone_w: s.phone_w } : {}), ...(s.landscape ? { landscape: true } : {}), ...(s.dialog ? { dialog: true } : {}), ...(s.promoted ? { promoted: true } : {}) };
    if (skip.has(s.board) || skip.has(s.id)) return { ...base, status: 'excluded', why: reasons[s.id] ?? reasons[s.board] ?? skipReason };
    const ways: { tc: string; how: string; via: string; edge?: string; fit: number }[] = [];
    for (const c of inv.controls.filter((c: any) => c.screens?.includes(sid)))
      for (const tc of pressBy.get(c.group) ?? []) if (active.has(tc)) ways.push({ tc, how: 'on', via: c.group, edge: c.label || c.name, fit: fitOf(groupScreens.get(c.group)?.size ?? 1) });
    for (const a of inv.arrows.filter((a: any) => a.to === sid && a.kind !== 'pointer')) {
      const r = arrowRequirement(reqText, a.id);
      for (const tc of r ? reqRows(r) : []) ways.push({ tc, how: 'arrow', via: a.id, edge: edges.get(a.id)?.edge, fit: 2 });
    }
    // a row whose Notes or Spec Ref name the frame's node id (「Design 5366:70814」): the analysis traced it by hand,
    // for a frame the inventory does not list (drawn after it was read, or nested in a long page)
    for (const r of rows) if (active.has(r.ID) && new RegExp(`(^|[^\\d:])${s.id}(?![\\d])`).test(`${r.Notes} ${r['Spec Ref']}`))
      ways.push({ tc: r.ID, how: 'cited', via: s.id, fit: 2 });
    // a row named by hand (`plan --route <screen>=<TC>`, 2026-12-24) for a frame the inventory does not list: it wins
    const given = opt.routes?.[s.id];
    if (given && active.has(given)) { ways.length = 0; ways.push({ tc: given, how: 'given', via: s.id, fit: 2 }); }
    if (!ways.some(w => w.fit === 2)) for (const line of ownLines.get(s.id) ?? [])
      for (const r of rows) if (active.has(r.ID) && quotes(r).has(line)) ways.push({ tc: r.ID, how: 'quoted', via: s.id, edge: line, fit: 2 });
    if (!ways.length) {
      const near = path.has(s.id) ? null : variantOf(s);
      const steps = path.get(s.id) ?? (near && [...path.get(near.id)!, { screen: near.name, control: `(bring about 「${s.name}」 here)`, variant_of: near.id }]);
      if (steps) return { ...base, status: 'routed', ...(hasTable ? { gap: true } : {}),
        route: { case: '', how: 'figma', fit: near ? 'variant' : steps.length ? 'path' : 'entry', steps, edge: steps.at(-1)?.control ?? '', segment: '', section: '', precondition: '', action: steps.length ? steps.map((x: any) => `${x.screen} › ${x.control}`).join(' › ') : 'the first screen of its flow', result: '', run: '' }, alternatives: [] };
      return { ...base, status: 'no-route', why: !hasTable ? 'no Design flow arrow leads to it' : ivs ? 'no row presses a control on it or walks an arrow into it, and no Design arrow leads to it' : 'not in inventory.json, and no Design arrow leads to it' };
    }
    const by = new Map<string, typeof ways[0]>();
    for (const w of ways) if (!by.has(w.tc) || w.fit > by.get(w.tc)!.fit) by.set(w.tc, w);
    const ranked = [...by.values()].sort((a, b) => b.fit - a.fit || score(b.tc) - score(a.tc)
      || (order.get(a.tc)?.i ?? 1e9) - (order.get(b.tc)?.i ?? 1e9) || a.tc.localeCompare(b.tc, 'en', { numeric: true }));
    const w = ranked[0], r = row.get(w.tc)!;
    return { ...base, status: 'routed',
      route: { case: w.tc, how: w.how, via: w.via, fit: ['low', 'mid', 'high'][w.fit], edge: w.edge ?? '', segment: order.get(w.tc)?.seg ?? '', section: r.Section,
        precondition: r.Precondition, action: r.Action, result: latest.get(w.tc)?.result ?? 'Not run', run: latest.get(w.tc)?.run ?? '' },
      alternatives: ranked.slice(1, 5).map(x => x.tc) };
  }).sort((a: any, b: any) => (order.get(a.route?.case)?.i ?? 1e9) - (order.get(b.route?.case)?.i ?? 1e9) || a.board_name.localeCompare(b.board_name) || a.abs[0] - b.abs[0] || a.abs[1] - b.abs[1]);

  for (const e of entries as any[]) e.flags = [e.route?.fit === 'low' && 'area', e.route?.fit === 'variant' && 'variant', e.abs[2] < 360 && !e.partial && 'drawing', e.partial && 'partial', e.gap && 'gap'].filter(Boolean);
  const byCase: Record<string, string[]> = {};
  for (const e of entries as any[]) if (e.route?.case) (byCase[e.route.case] ??= []).push(e.id);
  const count = (st: string) => entries.filter((e: any) => e.status === st).length;
  const plan = { built_at: new Date().toISOString(), spec_set: set, file: frames.files?.design ?? null, phases: phasesFile?.slice(table.length + 1) ?? null,
    skip: [...skip], skip_reason: opt.skipReason ?? null, skip_reasons: Object.fromEntries(Object.entries(reasons).filter(([k]) => skip.has(k))),
    scope_review: opt.review ?? null, scope_included: (opt.included ?? []).filter(id => !skip.has(id) && entries.some((e: any) => e.id === id)),
    source_gaps: sourceGaps(feature, set, skip), not_screens: notScreens(out, screens, skip),
    as_screens: (opt.asScreens ?? []).filter(id => screens.some((s: any) => s.id === id && s.promoted)),
    routes: Object.fromEntries(Object.entries(opt.routes ?? {}).filter(([id, tc]) => active.has(tc) && screens.some((s: any) => s.id === id))),
    spec_agent_v2: hasTable, counts: { screens: entries.length, routed: count('routed'), figma_paths: entries.filter((e: any) => e.route?.how === 'figma').length,
      gaps: entries.filter((e: any) => e.gap).length, no_route: count('no-route'), excluded: count('excluded') }, by_case: byCase, screens: entries };
  writeJson(planPath(feature, platform), plan);
  return plan;
}
