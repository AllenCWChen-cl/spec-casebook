// The eBugs of a table's design check, put back on the Design items they came from (user, 2026-12-02: like Results
// shows each failed case's eBugs). Nothing is recorded by hand: once a batch drafted from a design run is filed, its
// files say which finding became which ticket.
//
// A batch is a design batch when its drafts or notes name a run folder that has design/ebug-findings.md (design.ts …
// ebugs). Its numbered findings (「## 3. Recent — copy」 with 「- Finding id: <screen> <item>」 and, for one problem on
// several screens, 「- Same problem on N screens: … <name> <screen> (<item>, image …)」) are matched to the batch's
// entries (「## 1. ISS-RTM-31 — …」 → filed_bugcodes.json `iss` / `key` / `entry` → bug code) by, in this order:
//   1. the entry's 「**Report step:**」: 「design check <screen> <item id>」 (exact; the form drafts write from
//      2026-12-02), 「design check <screen> <kind>」 (every bug of that kind on the screen, older batches), 「+ <kind>」
//      (the same screen), or 「design-check items 4, 32」 (finding numbers);
//   2. the drafts' reconciliation table: a row whose first cell is finding numbers (「| 4, 32 | 4. ISS-RTM-34 |」,
//      「| 1. 1106:5162 position … | 4 — ISS-CRA-16 |」) and that names an entry of the batch.
// A row naming finding numbers and only another ticket (「| 6, 24 | DRA262609-0033 (not drafted) |」, 「not raised
// (DRA262611P0289)」) is that ticket, `known`: the problem was already filed. A matched item carries its group: every
// bug with the same problem_key in that run.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { bugStatus, isOpenStatus } from './ebug-status.ts';

export type DesignBug = { code: string; title: string; tags: string; kind: 'filed' | 'known' };
const CODE = /\b[A-Z]{3}\d{6}[P-]\d{4}\b/g;
const json = (f: string) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
const dirs = (d: string) => { try { return readdirSync(d).filter(x => statSync(join(d, x)).isDirectory()).sort(); } catch { return []; } };
const split = (t = '') => { const rest = t.replace(/^[A-Z][\w-]* [\d.]+ - /, ''), tags = rest.match(/^(\[[^\]]*\])+/)?.[0] ?? '';
  return { tags, title: rest.slice(tags.length).trim() }; };

type Finding = { screen: string; item: string };
/** design/ebug-findings.md: finding number → its items (the finding and every screen of its group). */
function readFindings(file: string): Map<number, Finding[]> {
  const out = new Map<number, Finding[]>();
  for (const part of readFileSync(file, 'utf8').split(/^## /m)) {
    const n = Number(part.match(/^(\d+)\./)?.[1]); if (!n) continue;
    const list: Finding[] = [], id = part.match(/^- Finding id: (\S+) (\S+)/m);
    if (id) list.push({ screen: id[1], item: id[2] });
    const same = part.match(/^- Same problem on \d+ screens[^:]*: (.*)$/m)?.[1] ?? '';
    for (const m of same.matchAll(/(\d+:\d+) \(([^,()]+), image/g)) list.push({ screen: m[1], item: m[2] });
    out.set(n, list);
  }
  return out;
}

/** "<screen> <item>" → the eBugs that came from that Design item, over every batch of the table. */
export function designEbugs(table: string): Map<string, DesignBug[]> {
  const out = new Map<string, DesignBug[]>(), runsDir = join(table, 'runs'), root = join(table, 'ebugs');
  const put = (screen: string, item: string, b: DesignBug) => {
    const k = `${screen} ${item}`, l = out.get(k) ?? out.set(k, []).get(k)!, was = l.find(x => x.code === b.code);
    if (!was) l.push(b); else if (b.kind === 'filed') { was.kind = 'filed'; if (b.title) { was.title = b.title; was.tags = b.tags; } }
  };
  for (const b of dirs(root)) {
    const dir = join(root, b), files = readdirSync(dir).filter(f => /\.(md|txt)$/.test(f));
    const texts = files.map(f => readFileSync(join(dir, f), 'utf8'));
    // the design run the batch was drafted from: the run folder with design findings its files name most
    const named = new Map<string, number>();
    for (const t of texts) for (const m of t.matchAll(/runs\/(20\d\d-\d\d-\d\d[\w-]*)/g)) if (existsSync(join(runsDir, m[1], 'design', 'ebug-findings.md'))) named.set(m[1], (named.get(m[1]) ?? 0) + 1);
    const run = [...named].sort((a, b) => b[1] - a[1])[0]?.[0]; if (!run) continue;
    const findings = readFindings(join(runsDir, run, 'design', 'ebug-findings.md'));
    const verdicts: Record<string, Record<string, any>> = json(join(runsDir, run, 'design', 'findings.json'))?.screens ?? {};
    const fj = json(join(dir, 'filed_bugcodes.json'));
    const filed: any[] = [...(fj?.bugs ?? []), ...(fj?.meta?.later_filings ?? [])].filter(x => x?.bugcode);
    const info = new Map<string, { title: string; tags: string }>(filed.map(f => [String(f.bugcode), split(String(f.short ?? ''))]));
    // an entry's code: its ISS or key, else its number (an `entry` / `key` ending in -01 is entry 1)
    const byId = new Map<string, string>(), byNum = new Map<number, string>();
    for (const f of filed) { for (const k of [f.iss, f.key, f.entry]) if (k) byId.set(String(k), String(f.bugcode)); const n = Number(String(f.entry ?? f.key ?? '').match(/-(\d+)$/)?.[1]); if (n) byNum.set(n, String(f.bugcode)); }
    // every bug of the run on a screen, by kind; and the problem groups
    const bugsOn = (screen: string) => Object.entries(verdicts[screen] ?? {}).filter(([, v]) => v?.verdict === 'bug').map(([id]) => id);
    const group = (f: Finding): Finding[] => { const key = verdicts[f.screen]?.[f.item]?.problem_key; if (!key) return [f];
      return Object.entries(verdicts).flatMap(([s, items]) => Object.entries(items).filter(([, v]) => v?.problem_key === key && v?.verdict === 'bug').map(([i]) => ({ screen: s, item: i }))); };
    const give = (fs: Finding[], code: string, kind: DesignBug['kind']) => { const i = info.get(code) ?? { title: '', tags: '' };
      for (const f of fs) for (const g of group(f)) put(g.screen, g.item, { code, kind, ...i }); };
    const fromNumbers = (s: string) => [...s.matchAll(/\d+/g)].flatMap(m => findings.get(Number(m[0])) ?? []);
    const issOfBatch = new Set<string>();
    for (const f of files.filter(f => /_eBug_drafts_.*\.md$/.test(f))) {
      const text = readFileSync(join(dir, f), 'utf8');
      for (const p of text.split(/^## /m)) {
        const head = p.match(/^(\d+)\.\s+([\w-]+)/); if (!head) continue;
        issOfBatch.add(head[2]);
        const code = byId.get(head[2]) ?? byNum.get(Number(head[1])), step = p.match(/\*\*Report step:\*\*([^\n]*)/)?.[1] ?? '';
        if (!code || !step) continue;
        const items = step.match(/design-check items ([\d,\s]+)/i);
        if (items) give(fromNumbers(items[1]), code, 'filed');
        const dc = step.match(/design check (.*)$/i)?.[1];
        if (dc) {
          let screen = '';
          for (const m of dc.split(/\s*(?:\(|·)/)[0].matchAll(/(\d+:\d+)\s+([a-z]+(?::[^\s,()]+)?)|\+\s*([a-z]+)/g)) {
            if (m[1]) screen = m[1]; if (!screen) continue;
            const tok = m[2] ?? m[3], all = bugsOn(screen);
            const hit = tok.includes(':') ? all.filter(id => id === tok) : all.filter(id => id.startsWith(`${tok}:`));
            give(hit.map(item => ({ screen, item })), code, 'filed');
          }
        }
      }
      // the reconciliation table: finding numbers first, then the entry or the ticket they became
      for (const row of text.split('\n').filter(l => /^\|\s*\d+(?:\s*,\s*\d+)*\s*[.|(\s]/.test(l))) {
        const cells = row.split('|').slice(1, -1), nums = cells[0].match(/^\s*(\d+(?:\s*,\s*\d+)*)/)?.[1] ?? '';
        const rest = cells.slice(1).join('|'), iss = [...rest.matchAll(/\b(ISS-[\w-]+)/g)].map(m => m[1]).filter(x => byId.has(x));
        const fs = cells[0].match(/^\s*\d+\.\s/) ? fromNumbers(nums.split(',')[0]) : fromNumbers(nums);
        if (!fs.length) continue;
        if (iss.length) for (const x of iss) give(fs, byId.get(x)!, 'filed');
        else if (![...rest.matchAll(/\b(ISS-[\w-]+)/g)].some(m => issOfBatch.has(m[1]))) for (const c of rest.match(CODE) ?? []) give(fs, c, 'known');
      }
    }
  }
  return out;
}

export type RunUiBug = { code: string; title: string; tags: string; status: string; open: boolean; cases: string[]; batch: string };
/** The [UI] eBugs filed from spec agent v2 runs rather than from the design check (user, 2026-12-02): the Design page lists
 *  them apart, each with the cases it was filed from (its draft entry's Report step), so the Dashboard's Design bugs
 *  figure, which opens the Design page, finds every one of them there. */
export function uiFromRuns(table: string, fromDesign: Set<string>): RunUiBug[] {
  const root = join(table, 'ebugs'), out = new Map<string, RunUiBug>();
  const status = (code: string, filed: string) => { const s = bugStatus(code)?.status ?? filed; return { status: s, open: isOpenStatus(s) }; };
  for (const b of dirs(root)) {
    const dir = join(root, b), fj = json(join(dir, 'filed_bugcodes.json'));
    const filed: any[] = [...(fj?.bugs ?? []), ...(fj?.meta?.later_filings ?? [])].filter(x => x?.bugcode);
    // the Dashboard's Design bugs: [UI] and not MUI (lib/boards.ts filedBugs: an MUI bug says so in its description)
    const ui = filed.filter(f => (f.problem_type === 'UI' || /\[UI\]/.test(String(f.short ?? ''))) && !/\[MUI\]/.test(String(f.short ?? '')) && !/(^|\n)MUI:/.test(String(f.desc ?? '')) && !fromDesign.has(String(f.bugcode)));
    if (!ui.length) continue;
    const cases = new Map<string, string[]>();
    for (const f of readdirSync(dir).filter(f => /_eBug_drafts_.*\.md$/.test(f))) for (const p of readFileSync(join(dir, f), 'utf8').split(/^## /m)) {
      const head = p.match(/^(\d+)\.\s+([\w-]+)/), step = p.match(/\*\*Report step:\*\*([^\n]*)/)?.[1] ?? '';
      if (head) { const tcs = [...new Set(step.match(/TC-\d+/g) ?? [])]; cases.set(head[2], tcs); cases.set(`#${head[1]}`, tcs); }
    }
    for (const f of ui) {
      const code = String(f.bugcode), n = Number(String(f.entry ?? f.key ?? '').match(/-(\d+)$/)?.[1]);
      const tcs = [f.iss, f.key, f.entry].map(k => k && cases.get(String(k))).find(Boolean) ?? (n ? cases.get(`#${n}`) : undefined) ?? [];
      out.set(code, { code, ...split(String(f.short ?? '')), ...status(code, String(f.status ?? '')), cases: tcs, batch: b });
    }
  }
  return [...out.values()].sort((a, b) => Number(b.open) - Number(a.open) || a.code.localeCompare(b.code));
}
