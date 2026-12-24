// Account for all R2 Android cases, setup, review and recovery. From the repository root:
// node <run dir>/tools/usage-by-case.ts [--check] [--through <UTC ISO timestamp>]
// --check prints totals only. Repeat at checkpoints, then use --through to reproduce the final cutoff.
// Only metadata, per-response usage and limit events are selected. No transcript text is exported.
import { createReadStream, existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { allCodexRollouts, codexMsg, rolloutLines, weightOf } from '../../../../../../../scripts/lib/codex-usage.ts';
import { readRecords, toCsv } from '../../../../../../../scripts/lib/csv.ts';
import { runTime } from '../../../../../../../scripts/lib/run-ledger.ts';
import { loadWaits } from '../../../../../../../scripts/lib/wait-plan.ts';
import type { Msg } from '../../../../../../../scripts/token-usage.ts';

const root = '01a2a59a-201e-7932-a646-89bdd891635e', start = Date.parse('2026-12-24T01:11:11Z');
const args = process.argv.slice(2), check = args.includes('--check'), i = args.indexOf('--through');
const now = Date.now(), end = i < 0 ? now : Date.parse(args[i + 1]);
if (!(end > start && end <= now) || args.some((a, n) => a !== '--check' && n !== i && !(i >= 0 && n === i + 1)))
  throw new Error('Use [--check] [--through <past UTC ISO timestamp>].');
const file = (name: string) => join(import.meta.dirname, '..', name);
const read = (name: string) => existsSync(file(name)) ? readFileSync(file(name), 'utf8') : '';
const iso = (t: number) => new Date(t).toISOString(), inside = (t: number) => t >= start && t <= end;
const rows = readRecords(read('results.csv')), ids = new Set(rows.map(r => r.ID));
const activity = read('activity.log').split(/\r?\n/).map(l => ({ t: Date.parse(l.slice(0, 24)), key: l.slice(25).trimEnd() }))
  .filter(x => inside(x.t)).sort((a, b) => a.t - b.t);
const time = runTime(file('.'), rows, 15, false);

// Require a parent link at every level. Shared session, folder and clock time alone do not establish ownership.
async function firstLine(f: string) {
  if (f.endsWith('.zst')) return rolloutLines(f).next().value;
  const stream = createReadStream(f);
  try { for await (const line of createInterface({ input: stream })) return line; }
  finally { stream.destroy(); }
}
const files: { f: string; id: string; parent: string }[] = [];
for (const f of allCodexRollouts()) {
  if (statSync(f).mtimeMs < start) continue;
  const first = await firstLine(f);
  if (!first?.includes('"session_meta"')) continue;
  const m = JSON.parse(first).payload;
  files.push({ f, id: String(m.id), parent: String(m.parent_thread_id || m.source?.subagent?.thread_spawn?.parent_thread_id || '') });
}
const owned = new Set([root]);
for (let size = 0; size !== owned.size;) {
  size = owned.size;
  for (const f of files) if (owned.has(f.parent)) owned.add(f.id);
}
const messages = new Map<string, Msg & { thread: string }>();
type Reading = { t: number; minutes: number; reset: number; pct: number };
const readings: Reading[] = [];
for (const { f, id } of files) {
  if (!owned.has(id)) continue;
  for (const line of rolloutLines(f)) {
    const head = line.slice(0, 160);
    if (!head.includes('"token_usage_record"') && !(head.includes('"event_msg"') && line.slice(0, 400).includes('"token_count"'))) continue;
    let event;
    try { event = JSON.parse(line); } catch { continue; } // A live file may still be appending its last line.
    const t = Date.parse(event.timestamp), p = event.payload;
    if (!inside(t) || (p.thread_id && p.thread_id !== id)) continue;
    if (event.type === 'token_usage_record') {
      const msg = codexMsg(event);
      if (!msg || !Number.isFinite(p.usage.input_tokens) || !Number.isFinite(p.usage.output_tokens))
        throw new Error('Incomplete per-response usage. Retain the previous baseline.');
      messages.set(msg.id, { ...msg, thread: id });
    } else if (p.type === 'token_count') {
      for (const w of [p.rate_limits?.primary, p.rate_limits?.secondary]) {
        if (w?.window_minutes && w.resets_at && Number.isFinite(w.used_percent))
          readings.push({ t, minutes: w.window_minutes, reset: w.resets_at, pct: w.used_percent });
      }
    }
  }
}
if (![...messages.values()].some(m => m.thread === root)) throw new Error('Root usage missing. Retain the previous baseline.');

type Span = { a: number; b: number };
const setup = 'Setup', review = 'Between cases / review / recovery', wrap = 'Wrap-up';
const intervals: (Span & { id: string })[] = [];
const counts = new Map<string, number>(), marks = new Map<string, number>();
const increment = (m: Map<string, number>, id: string) => m.set(id, (m.get(id) ?? 0) + 1);
let previous = start, active = setup;
// Keep every case switch and set, including repeated sets that results.csv overwrites.
// Consecutive result records without a switch are review intervals ending at the next record.
for (const { t, key } of activity) {
  const m = /^(case|run-log set) (\S+)/.exec(key);
  if (!m || (!ids.has(m[2]) && m[2] !== '-')) continue;
  const id = m[2], set = m[1] === 'run-log set';
  intervals.push({ a: previous, b: t, id: set && active === review ? id : active });
  if (id !== '-') increment(set ? counts : marks, id);
  previous = t;
  active = set || id === '-' ? review : id;
}
// An inconclusive result is still a measured attempt. A later retest starts a new interval.
const recorded = rows.length && rows.every(r => r.Result !== 'Not run' && Date.parse(r['Recorded At']) <= end);
const wrapping = Object.values<{ at: string }>(JSON.parse(read('wrapup.json') || '{}').steps ?? {}).some(s => inside(Date.parse(s.at)));
intervals.push({ a: previous, b: end, id: (recorded || wrapping) && active === review ? wrap : active });
const owner = (t: number) => intervals.find(s => t <= s.b)!.id;
const attributed = [...messages.values()].map(msg => ({ id: owner(msg.t), msg }));
const overlap = (s: Span, a: number, b: number) => Math.max(0, Math.min(s.b, b) - Math.max(s.a, a));
function union(spans: Span[]) {
  let last = start, ms = 0;
  for (const { a, b } of [...spans].sort((x, y) => x.a - y.a)) {
    ms += Math.max(0, b - Math.max(a, last)); last = Math.max(last, b);
  }
  return ms;
}

// The Android driver logs a start per command, then a completion for selected successful actions.
// Only exact pairs count. A parent "do", unmatched calls and the gaps between actions never count as device time.
const device: (Span & { id: string })[] = [];
let pos = 0, unmatched = 0;
const starts = new Map<string, number>();
for (const line of read('actions.jsonl').split(/\r?\n/).filter(Boolean)) {
  const e = JSON.parse(line), b = Date.parse(e.at);
  if (!inside(b)) continue;
  while (pos < activity.length && activity[pos].t <= b) {
    const event = activity[pos++]; starts.set(event.key, event.t);
  }
  const key = (e.cmd + ' ' + e.args.join(' ').slice(0, 80)).trimEnd(), a = starts.get(key);
  if (a == null) { unmatched++; continue; }
  starts.delete(key);
  device.push({ a, b, id: ids.has(e.case) ? e.case : owner(a) });
}
const waits = loadWaits(file('.')).filter(w => inside(w.start));
const closed = waits.flatMap(w => w.end != null && inside(w.end) ? [{ id: w.case, a: w.start, b: w.end }] : []);

// A single account reading may appear simultaneously in several workers. Count each increase only once.
// Preserve reset windows and never bridge them with a subtraction, even when the displayed percent drops.
const windows: { minutes: number; reset: number; from: string; to: string; first: number; last: number }[] = [];
const increases: { id: string; minutes: number; pp: number }[] = [];
readings.sort((a, b) => a.t - b.t);
for (const r of readings) {
  const w = windows.find(x => x.minutes === r.minutes && Math.abs(x.reset - r.reset) <= 120);
  if (!w) windows.push({ minutes: r.minutes, reset: r.reset, from: iso(r.t), to: iso(r.t), first: r.pct, last: r.pct });
  else if (r.pct >= w.last) {
    if (r.pct > w.last) increases.push({ id: owner(r.t), minutes: r.minutes, pp: r.pct - w.last });
    w.last = r.pct; w.to = iso(r.t);
  }
}
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const NA = 'NA', seconds = (ms: number) => (ms / 1000).toFixed(3);
const headers = ['Case or phase', 'Segment', 'Result', 'Carried', 'Case starts', 'Result records', 'Intervals', 'First UTC', 'Last UTC',
  'Wall s', 'Run active s', 'Idle gaps >15m s', 'Outside run log s', 'Matched device actions', 'Measured device s (partial)',
  'Closed waits', 'Open waits', 'Generation wait s (union)', 'Codex responses', 'Uncached input', 'Cache write', 'Cache read', 'Output',
  'Raw tokens', 'Weighted tokens', ...['5h', 'weekly'].flatMap(w => [`Account ${w} first %`, `Account ${w} last %`, `Account ${w} observed pp`])];
function summary(id?: string) {
  const match = (x: { id: string }) => !id || x.id === id;
  const row = rows.find(r => r.ID === id), spans = intervals.filter(match), pairs = device.filter(match), completed = closed.filter(match);
  const waitCount = waits.filter(w => !id || w.case === id).length;
  const from = spans[0]?.a, to = spans.at(-1)?.b;
  const wall = sum(spans.map(s => s.b - s.a));
  const logged = time ? sum(spans.map(s => overlap(s, time.from, time.to))) : 0;
  const idle = time ? sum(spans.flatMap(s => time.idle.map(([a, b]) => overlap(s, a, b)))) : 0;
  const msgs = attributed.filter(match).map(x => x.msg);
  const tokens = (['input', 'cacheWrite', 'cacheRead', 'output'] as const).map(k => sum(msgs.map(m => m[k])));
  const plan = [300, 10080].flatMap<string | number>(minutes => {
    if (from == null || to == null) return [NA, NA, NA];
    const rs = readings.filter(r => r.minutes === minutes && r.t <= to);
    if (!rs.length) return [NA, NA, NA];
    const first = rs.findLast(r => r.t <= from) ?? rs[0];
    return [first.pct, rs.at(-1)!.pct, sum(increases.filter(x => x.minutes === minutes && match(x)).map(x => x.pp))];
  });
  return [id ?? 'Total including setup', row?.Segment ?? '', row?.Result ?? '', row?.Carried ? 'yes' : '',
    ...[marks, counts].map(m => id ? m.get(id) ?? 0 : sum([...m.values()])), spans.length, from == null ? '' : iso(from), to == null ? '' : iso(to),
    seconds(wall), seconds(logged - idle), seconds(idle), seconds(wall - logged), pairs.length, pairs.length ? seconds(union(pairs)) : NA,
    completed.length, waitCount - completed.length, completed.length ? seconds(union(completed)) : NA, msgs.length,
    ...tokens, sum(tokens), sum(msgs.map(weightOf)).toFixed(1), ...plan].map(String);
}
const records = [setup, ...ids, review, wrap].map(summary), total = summary();
const totals = Object.fromEntries(headers.map((h, i) => [h, total[i]]));
for (const h of ['Wall s', 'Run active s', 'Idle gaps >15m s', 'Outside run log s', 'Raw tokens', 'Codex responses', 'Matched device actions']) {
  const index = headers.indexOf(h);
  if (Math.abs(sum(records.map(r => +r[index])) - +total[index]) > 0.0001) throw new Error('Unreconciled total for ' + h);
}
const output = 'usage-baselines.json', prior = JSON.parse(read(output) || '{"samples":[]}');
const snapshot = { through: iso(end), threads: owned.size, responses: messages.size, rawTokens: +totals['Raw tokens'],
  wallS: +totals['Wall s'], activeS: +totals['Run active s'], idleS: +totals['Idle gaps >15m s'], outsideS: +totals['Outside run log s'],
  measuredDeviceS: device.length ? union(device) / 1000 : null, matched: device.length, unmatched,
  waitS: closed.length ? union(closed) / 1000 : null, closed: closed.length, open: waits.length - closed.length, windows };
const last = prior.samples.at(-1);
if (!check) {
  if (last && (last.through > snapshot.through || last.responses > snapshot.responses || last.rawTokens > snapshot.rawTokens))
    throw new Error('Earlier cutoff or missing usage records. Retain the previous baseline and use --check to inspect.');
  if (last?.through !== snapshot.through) prior.samples.push(snapshot);
  writeFileSync(file('usage-by-case.csv'), toCsv([headers, ...records, total]));
  writeFileSync(file(output), JSON.stringify({ start: iso(start), notes: [
    'Cumulative snapshots. Never sum snapshots. Raw tokens count unique responses in this run’s root and descendants.',
    'Time and tokens follow case switches and result records, including repeat visits. Intervals can be disjoint. Overlapping workers share the same timeline.',
    'Run active uses the 15-minute gap rule. Outside covers setup and wrap-up beyond the activity log. Wait and partial device seconds overlap wall and each other.',
    'Account readings are shared, as observed at or before each boundary, starting at the first available sample. Changes count once at observation, separately per reset window. NA means no measurement.'
  ], samples: prior.samples }, null, 1) + '\n');
}
console.log(JSON.stringify(snapshot));
