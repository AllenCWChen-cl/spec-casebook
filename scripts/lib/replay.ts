// Replay lists (2026-12-14, the H1 plan's change 3: replay instead of rerun). A case that passed last time on a row
// that has not changed does not need the AI to find its way again: the commands the last run sent for it are played
// back as one `do` list, each press guarded by the element it hit then, and the AI is asked once, to judge the
// screens the replay saved against the Expected Result. A step that does not find what it found last time stops the
// list, and the case is run by hand from there. Nothing is passed on old evidence: the phone is driven again and
// the result is judged from this build's screens. The rule is spec-agent-v2/references/run.md step 3 › *Replay*;
// `scripts/replay.ts` writes the lists.
// Flows (2026-12-15). R3 used 9 of its 36 lists: a list per case starts from whatever screen the last run happened to
// be on, and a list that stopped could not be carried on. So the lists of cases the last run did one after another are
// joined into one flow per stretch (`flows`), each case starting where the one before it ended, and from the first run
// that records it (`page` in actions.jsonl) every press is first checked against the page it was done on (`page …`).
// A flow follows the last run until the phone shows a page that run did not have at that step; it stops there, the AI
// is asked to look, and `do <flow> --from N` carries on (lib/device-common.ts runRecipe).
// What a list is made from: the run's activity.log gives the order of every command of the case (between its
// `case <ID>` and the next one), actions.jsonl gives each recorded command whole with the element it hit (Android;
// on the iPhone taps.jsonl gives the element). A command the logs show only in part makes the case not replayable.
// A case is not replayable when its last passing run:
//   - sent a command that cannot be checked when played back: a drag, pinch or burst at coordinates, a press with
//     no element recorded under it;
//   - depended on something outside the list: a wait of two minutes or more (a generation), a screen recording, a
//     Wi-Fi, language or app-data change, a helper that left no log;
//   - was made before actions were recorded (no actions.jsonl in that run folder).
// A command of the log that was not recorded did nothing on the phone (an `id` that found no element, a wait that
// timed out in an optional step): it is left out, so a list repeats exactly the commands that succeeded, in order.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type El = { id?: string; text?: string; desc?: string; label?: string; cls?: string; name?: string; value?: string; ios?: boolean; click?: El };
export type Action = { at?: string; case?: string; cmd: string; args: string[]; el?: El; note?: string; page?: string[] };
type Line = { t: number; cmd: string; rest: string };

/** Commands that only read the screen or keep the books: left out of a list. `page` is a replayed flow's own check
 *  (2026-12-16: a row replayed once lost its list in the next run); each press brings its page from actions.jsonl. */
const READS = new Set(['page', 'els', 'texts', 'source', 'look', 'status', 'run-log', 'file', 'appstate', 'bottom', 'do', 'case', 'ledger', 'logs']);
/** Commands a list repeats as they were. */
const PLAIN = new Set(['id', 'lbl', 'tapif', 'scrollto', 'type', 'clear', 'setval', 'hidekb', 'back', 'home', 'launch', 'waitfor', 'expect', 'expect-not']);
const GUARDED = new Set(['tap', 'hold']);
const UNCHECKED = new Set(['drag', 'fingerdrag', 'pinch', 'burst', 'twotap', 'swipe']);
const OUTSIDE: Record<string, string> = { record: 'a screen recording', wifi: 'a Wi-Fi change', locale: 'a language change', terminate: 'an app stop', restart: 'a restart of the automation server',
  fresh: 'a fresh install', 'pull-logs': 'a log pull', logcat: 'a log capture', design: 'a design capture', build: 'a build check', 'debug-info': 'the debug overlay', 'debug-export': 'the debug overlay', pink: 'the debug menu' };
export const LONG_WAIT_S = 120;

const quote = (a: string) => !/[\s"'#;?$]/.test(a) && a !== '' ? a : !a.includes('"') ? `"${a}"` : !a.includes("'") ? `'${a}'` : null;
/** What a press is checked against when played back: the visible words of the element it hit, else its id. */
export function guardOf(el?: El): string | null {
  if (!el) return null;
  const g = [el.text, el.desc, el.label, el.click?.text, el.click?.desc, el.click?.label, el.name, el.id, el.click?.id].find(v => v && v.trim() && !v.includes('|'));
  return g ? g.trim() : null;
}
/** What a command aimed at, for telling two runs of a case apart: the command and its target, without coordinates. */
export const target = (a: Action) => `${a.cmd} ${GUARDED.has(a.cmd) || UNCHECKED.has(a.cmd) ? guardOf(a.el) ?? '?' : a.cmd === 'waitfor' || a.cmd === 'tapif' || PLAIN.has(a.cmd) ? (a.args[0] ?? '') : ''}`.trim();

export type CaseLog = { lines: Line[]; actions: Action[] };
/** A run folder's commands by case: activity.log lines and the recorded actions, each in order. */
export function caseLogs(runDir: string): Map<string, CaseLog> {
  const out = new Map<string, CaseLog>(), get = (id: string) => out.get(id) ?? out.set(id, { lines: [], actions: [] }).get(id)!;
  const read = (f: string) => existsSync(join(runDir, f)) ? readFileSync(join(runDir, f), 'utf8') : '';
  let kase = '';
  for (const l of read('activity.log').split('\n')) {
    const m = /^(\S+) (\S+) ?(.*)$/.exec(l); if (!m || !Date.parse(m[1])) continue;
    if (m[2] === 'case') { kase = m[3].trim() === '-' ? '' : m[3].trim(); continue; }
    if (kase) get(kase).lines.push({ t: Date.parse(m[1]), cmd: m[2], rest: m[3] });
  }
  for (const l of read('actions.jsonl').split('\n')) { if (!l.trim()) continue; try { const a: Action = JSON.parse(l); if (a.case) get(a.case).actions.push(a); } catch {} }
  // iOS: the commands come from activity.log (first 80 characters) and the element of each press from taps.jsonl.
  if (!existsSync(join(runDir, 'actions.jsonl')) && existsSync(join(runDir, 'taps.jsonl'))) {
    for (const l of read('taps.jsonl').split('\n')) { try { const j = JSON.parse(l); if (j?.case && j.cmd) get(j.case).actions.push({ at: j.t, case: j.case, cmd: j.cmd, args: j.x !== undefined ? [String(j.x), String(j.y)] : [], el: j.el ? { ...j.el, ios: true } : undefined, note: 'ios' }); } catch {} }
  }
  return out;
}

export type Replay = { ok: true; steps: string[]; presses: number; shots: number; targets: string[] } | { ok: false; why: string };
/** The replay list of one case from its log, or why it has none. */
export function buildReplay(id: string, log: CaseLog | undefined): Replay {
  if (!log || !log.lines.length) return { ok: false, why: 'no commands recorded under its case name' };
  if (log.actions.some(a => a.note === 'ios')) return { ok: false, why: 'the iPhone log keeps only the first 80 characters of a command (no actions.jsonl)' };
  if (!log.actions.length) return { ok: false, why: 'its commands were not recorded whole (a run made before actions.jsonl)' };
  // Each recorded action belongs to the last log line of the same command that started before it was written
  // (activity.log stamps a command when it starts, actions.jsonl when it has succeeded).
  const steps: string[] = [], targets: string[] = [], of = new Map<Line, Action>();
  for (const a of log.actions) {
    const t = Date.parse(a.at ?? '') + 200; let hit: Line | undefined;
    for (const l of log.lines) { if (l.t > t) break; if (l.cmd === a.cmd && !of.has(l)) hit = l; }
    if (hit) of.set(hit, a);
  }
  let presses = 0, shots = 0;
  for (const l of log.lines) {
    if (READS.has(l.cmd)) continue;
    if (OUTSIDE[l.cmd]) return { ok: false, why: `it used ${OUTSIDE[l.cmd]}` };
    if (l.cmd === 'shot') { steps.push(`shot ${id}-replay-${++shots} --settle`); continue; }
    if (l.cmd === 'wait' || l.cmd === 'sleep') { const n = Number(l.rest.trim().split(' ')[0]) || 5; if (n >= LONG_WAIT_S) return { ok: false, why: `it waited ${n} s` }; steps.push(`wait ${n}`); continue; }
    if (l.cmd === 'activate' && !l.rest.trim()) { steps.push('activate'); continue; }
    if (!PLAIN.has(l.cmd) && !GUARDED.has(l.cmd) && !UNCHECKED.has(l.cmd)) return { ok: false, why: `it used \`${l.cmd}\`, which a list cannot repeat` };
    const a = of.get(l); if (!a) continue;   // it did not succeed then: nothing happened on the phone
    if (UNCHECKED.has(a.cmd)) return { ok: false, why: `it used \`${a.cmd}\` at coordinates, which cannot be checked when played back` };
    if (a.cmd === 'waitfor') { const i = a.args.indexOf('--timeout'); if (i >= 0 && Number(a.args[i + 1]) >= LONG_WAIT_S) return { ok: false, why: `it waited up to ${a.args[i + 1]} s for a result (a generation)` }; }
    let args = a.args;
    if (GUARDED.has(a.cmd)) {
      const on = guardOf(a.el); if (!on) return { ok: false, why: `a \`${a.cmd}\` hit a spot with no element recorded under it` };
      const i = args.indexOf('--on'); args = [...(i >= 0 ? [...args.slice(0, i), ...args.slice(i + 2)] : args), '--on', on];
    }
    const q = args.map(quote); if (q.some(x => x === null)) return { ok: false, why: `a \`${a.cmd}\` argument holds both kinds of quote` };
    const page = (a.page ?? []).filter(i => /^[\w.:-]+$/.test(i));
    if (page.length && !(a.cmd === 'tapif' && a.note)) steps.push(`page ${page.join(',')}`);
    steps.push(`${a.cmd === 'tapif' ? '?' : ''}${a.cmd} ${q.join(' ')}`.trim());
    if (a.cmd !== 'waitfor' && a.cmd !== 'expect' && a.cmd !== 'expect-not' && !(a.cmd === 'tapif' && a.note)) presses++;
    targets.push(target(a));
  }
  if (!presses) return { ok: false, why: 'it sent no press of its own (it was judged from what an earlier case left)' };
  steps.push(`shot ${id}-replay-${++shots} --settle`);
  return { ok: true, steps, presses, shots, targets };
}

export type Flow = { name: string; segment: string; from: string; cases: { id: string; built: Extract<Replay, { ok: true }> }[] };
/** The text of a flow's file: its cases one after another, each under its `case` line. */
export function flowFile(f: Flow): string {
  const ids = f.cases.map(c => c.id);
  return [`# Replay flow ${f.name}: ${ids.length === 1 ? ids[0] : `${ids[0]} … ${ids[ids.length - 1]} (${ids.length} rows: ${ids.join(', ')})`}, the commands that passed ${ids.length === 1 ? 'it' : 'them'} in ${f.from},`,
    `# played back with \`do\` in the order that run did them (run.md step 3, *Replay*). Before a press the screen is checked`,
    `# against the page it was pressed on then (\`page\`, where that run recorded it) and the press against the element it`,
    `# hit (--on). It stops at the first step that does not find them, pressing nothing: look at the screen, then carry on`,
    `# with \`do <this file> --from N\` as the stop says. Judge each row from its own screenshots (<ID>-replay-1 …).`,
    ...f.cases.flatMap(c => [`case ${c.id}`, ...c.built.steps]), ''].join('\n');
}
/** The cases of a flow file with the steps each one takes (numbered as `do` counts them, `case` line included). */
export function flowCases(text: string): { id: string; from: number; to: number }[] {
  const out: { id: string; from: number; to: number }[] = []; let n = 0;
  for (const l of text.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))) {
    n++; const m = /^case\s+(\S+)/.exec(l);
    if (m) out.push({ id: m[1], from: n, to: n }); else if (out.length) out[out.length - 1].to = n;
  }
  return out;
}
/** Join the lists into flows. `choices`: every open case in table order, with its segment; `startedAt`: when the run a
 *  case's list comes from began that case. A flow is a stretch of cases with a list that the same earlier run did one
 *  after another, in one segment: an open case without a list between two of them ends it (it is run by hand there,
 *  and where it leaves the phone is not known). Cases recorded or carried since are not in `choices` and end nothing:
 *  the page check catches a start they would have set up. */
/** `group`: the generation a case is planned for (lib/wait-plan.ts); a flow holds cases of one group only, and
 *  ends with a case in `cutAfter` (a generating row), so that the rows planned for a generation's wait are flows of
 *  their own and can be played during it (run step 9, *Use the wait*). */
export function flows(choices: (Choice & { segment: string })[], startedAt: (c: Choice) => number | undefined, group = new Map<string, string>(), cutAfter = new Set<string>()): Flow[] {
  // a case with no earlier start keeps its place in the table, right after the case before it
  let last = 0; const keyed = choices.map((c, i) => { const t = startedAt(c); if (t !== undefined && Number.isFinite(t)) last = t; else last += 0.001; return { c, i, k: last }; });
  const segs = [...new Set(choices.map(c => c.segment))], out: Flow[] = [], n = new Map<string, number>();
  for (const seg of segs) {
    let cur: Flow | undefined, g: string | undefined;
    for (const { c } of keyed.filter(x => x.c.segment === seg).sort((a, b) => a.k - b.k || a.i - b.i)) {
      if (!c.replay || !c.built) { cur = undefined; continue; }
      if (!cur || cur.from !== c.from || group.get(c.id) !== g) { g = group.get(c.id); const k = (n.get(seg) ?? 0) + 1; n.set(seg, k); out.push(cur = { name: `${seg || 'flow'}-${String(k).padStart(2, '0')}`, segment: seg, from: c.from!, cases: [] }); }
      cur.cases.push({ id: c.id, built: c.built });
      if (cutAfter.has(c.id)) cur = undefined;
    }
  }
  return out;
}

export type Choice = { id: string; replay: boolean; why: string; from?: string; built?: Extract<Replay, { ok: true }> };
const same = (a = '', b = '') => a.replace(/\s+/g, ' ').trim() === b.replace(/\s+/g, ' ').trim();
/** For every case still Not run: replay it or not, and why. `prev`: its latest record in an earlier run; `logs`: the
 *  case logs of a run folder by name. */
export function chooseReplays(rows: Record<string, string>[], prev: Map<string, { row: Record<string, string>; run: string }>, logs: (run: string) => Map<string, CaseLog>): Choice[] {
  const out: Choice[] = [];
  for (const r of rows) {
    if (r.Result !== 'Not run') continue;
    const p = prev.get(r.ID), no = (why: string) => out.push({ id: r.ID, replay: false, why, from: p?.run });
    if (!p) { no('no earlier record'); continue; }
    if (p.row.Result !== 'Pass') { no(`last record ${p.row.Result}`); continue; }
    if (!same(p.row.Action, r.Action) || !same(p.row['Expected Result'], r['Expected Result'])) { no('the row changed since it passed'); continue; }
    const b = buildReplay(r.ID, logs(p.run).get(r.ID));
    if (!b.ok && /before actions\.jsonl/.test(b.why)) { no(b.why); continue; }
    if ((r.Needs ?? '').trim()) { no(`it needs ${r.Needs.trim()}`); continue; }
    if (!b.ok) { no(b.why); continue; }
    out.push({ id: r.ID, replay: true, why: `${b.presses} presses, ${b.shots} screenshots`, from: p.run, built: b });
  }
  return out;
}
