// Known bugs (user, 2026-12-10): the eBugs of a product on one platform that the team counts as known issues, for the
// Dashboard's 「Crashes & known bugs」 tab. The rule is the team's own weekly eBug report script (CLeBugReporter,
// given 2026-12-10), not this repo's:
//  - population: valid eBugs of severity S1 to S4 in the product's eBug projects (product.json › <platform> ›
//    ecl_projects, the script's project list; with none, every project of the eCL product, ecl_product);
//  - status: waiting for RD (NewCreated, Resume), RD working (Assigned, Investigating, Fail, Need Rework) or proposed
//    to postpone (Propose Postpone, QA Propose Postpone). A status in no set (fixed and waiting for QA, proposed won't
//    fix, needs more info…) is in no count, as in the script;
//  - not new in the current version (the project whose `start` is the latest not after today). In the current
//    project a bug is known only when it was created before the version's start and moved in from another project.
//    In another project a bug is new, so left out, when it was created on or after that start, was not moved in, its
//    project is not older than the current version, and the version it was found in is its project's version (an old
//    problem filed again keeps another version, so it stays known). A bug whose move could not be read is kept
//    (better an extra bug than a hidden one). With no project list there is no current version: nothing is left out.
// Read from eCL on request with this computer's token (lib/ebug-status.ts). Kept on this computer only
// (~/.spec-agent-v2/known-bugs.json, never committed): the token reads every ticket with no permission filter.
// Reading only: nothing is written to a ticket (AGENTS.md, No comments on existing eBugs).
// Each platform is its own: its own eCL product and projects, its own reading.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { STATE_HOME } from './legacy-names.ts';
import { LIBRARY, PLATFORMS } from './library.ts';
import { eclOldStatusLog, eclQuery, eclSearch, token } from './ebug-status.ts';

const CACHE = join(STATE_HOME, 'known-bugs.json');
const PAGE = 200, MAX_PAGES = 30, SPACING_MS = 300, FRESH_MS = 60_000, BATCH = 40;
export const LONG_OPEN_DAYS = 90;

export type Group = 'new' | 'rd' | 'postpone';
export type KnownBug = { code: string; status: string; group: Group; severity: number; version: string; short: string; build: string; created: string; belong: string; tr: string; project: string };
export type Project = { name: string; start: string };
export type KnownReading = {
  at: number; ecl_product: string;
  /** false when the page limit stopped the read at tickets created on `reached` */
  complete: boolean; reached: string;
  /** the current version (from the project list), or null when the product has no project list */
  current: { name: string; start: string } | null;
  /** open bugs left out as new in the current version, and kept ones whose move could not be read */
  fresh: number; unjudged: number;
  bugs: KnownBug[]; error?: string;
};

const norm = (status: string) => status.replace(/[+'\s]/g, '').toLowerCase();
const SETS: [Group, string[]][] = [
  ['new', ['NewCreated', 'Resume']],
  ['rd', ['Assigned', 'Investigating', 'Fail', 'Need Rework']],
  ['postpone', ['Propose Postpone', 'QA Propose Postpone']],
];
const BY_STATUS = new Map(SETS.flatMap(([g, list]) => list.map(s => [norm(s), g] as [string, Group])));
/** The team's status set a status is in, or null when it is in none (not a known bug). */
export const groupOf = (status: string): Group | null => BY_STATUS.get(norm(status)) ?? null;
// eCL stores some statuses with a space and some without: ask for both spellings
const ASKED = [...new Set(SETS.flatMap(([, list]) => list.flatMap(s => [s, s.replace(/\s+/g, '')])))];
/** The app version a Short Description names (「PDR-A 17.0.0 - …」), else ''. */
export const versionOf = (short: string) => short.match(/^\s*[\w-]+\s+v?(\d+(?:\.\d+){1,3})\b/)?.[1] ?? '';
/** 「PHD_Android_Generic 20.19」 → 「20.19」; '' when the name has no version number. */
export const versionInName = (name: string) => name.match(/\d+(?:\.\d+)+/)?.[0] ?? '';
export function isOlderVersion(version: string, than: string): boolean {
  if (!version || !than) return false;
  const a = version.split('.').map(Number), b = than.split('.').map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) < (b[i] ?? 0);
  return false;
}

const idOk = (product: string, platform: string) => /^[a-z0-9-]+$/.test(product) && PLATFORMS.includes(platform);
const platformJson = (product: string, platform: string): any => { try { return idOk(product, platform) ? JSON.parse(readFileSync(join(LIBRARY, product, 'product.json'), 'utf8'))?.[platform] ?? {} : {}; } catch { return {}; } };
export const eclProduct = (product: string, platform: string): string => String(platformJson(product, platform).ecl_product ?? '');
/** The product's eBug projects by template id, `start` as YYYY-MM-DD ('' when not given); {} when it has no list. */
export function eclProjects(product: string, platform: string): Record<string, Project> {
  const out: Record<string, Project> = {};
  for (const [id, p] of Object.entries<any>(platformJson(product, platform).ecl_projects ?? {})) {
    const m = String(p?.start ?? '').match(/^(\d{2}|\d{4})-?(\d{2})-?(\d{2})$/);
    out[id] = { name: String(p?.name ?? ''), start: m ? `${m[1].length === 2 ? '20' : ''}${m[1]}-${m[2]}-${m[3]}` : '' };
  }
  return out;
}
/** The current version: the project whose start is the latest not after `today` (YYYY-MM-DD). */
export function currentProject(projects: Record<string, Project>, today: string): { id: string; name: string; start: string } | null {
  const started = Object.entries(projects).filter(([, p]) => p.start && p.start <= today).sort((a, b) => b[1].start.localeCompare(a[1].start));
  return started.length ? { id: started[0][0], ...started[0][1] } : null;
}

let cache: Record<string, KnownReading> | null = null;
const load = () => cache ??= (() => { try { return JSON.parse(readFileSync(CACHE, 'utf8')); } catch { return {}; } })();
const save = () => { try { mkdirSync(STATE_HOME, { recursive: true }); writeFileSync(CACHE, JSON.stringify(cache), { mode: 0o600 }); } catch {} };
const key = (product: string, platform: string) => `${product}/${platform}`;

/** What eCL said the last time it was asked, or null (a reading made by the rule before the team's is not shown). */
export function knownBugs(product: string, platform: string): KnownReading | null {
  const r = idOk(product, platform) ? load()[key(product, platform)] : null;
  return r && 'fresh' in r ? r : null;
}

type Row = KnownBug & { projectId: string; at: string };
export function toBug(row: any): Row | null {
  const short = String(row?.ShortDescription ?? ''), status = String(row?.Status ?? ''), group = groupOf(status), sev = Number(row?.EbugSeverity);
  const code = String(row?.BugCode ?? '').toUpperCase();
  if (!code || !group || !(sev >= 1 && sev <= 4) || row?.IsValid === false) return null;
  return { code, status, group, severity: sev, version: versionOf(short), short, build: String(row?.Build ?? ''), created: String(row?.CreateTime ?? '').slice(0, 10), at: String(row?.CreateTime ?? ''),
    belong: String(row?.BugBelong ?? ''), tr: String(row?.ParentTRCode ?? ''), project: String(row?.TemplateName ?? ''), projectId: String(row?.TemplateID ?? '') };
}

const pause = () => new Promise(r => setTimeout(r, SPACING_MS));
const IF3_CODE = /^[A-Za-z]+\d{6}P\d+$/, MOVED = /moved\s+from\s*-/i;
/** Which of these bugs were moved in from another project: true, false, or absent when it could not be read. */
async function movedFrom(bugs: Row[]): Promise<Map<string, boolean>> {
  const out = new Map<string, boolean>(), if3 = bugs.filter(b => IF3_CODE.test(b.code));
  try {
    for (let i = 0; i < if3.length; i += BATCH) {
      const codes = if3.slice(i, i + BATCH).map(b => b.code), moved = new Set<string>();
      for (let page = 1; page <= MAX_PAGES; page++) {
        const rows = await eclQuery('TSR.EbugComments', [{ field: 'BugCode', term: { querys: codes } }], page, PAGE, token(), 'CreateTime', false);
        for (const c of rows) if (c?.IsValid !== false && MOVED.test(String(c?.Comment ?? '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' '))) moved.add(String(c?.BugCode ?? '').toUpperCase());
        if (rows.length < PAGE) break;
      }
      for (const c of codes) out.set(c, moved.has(c));
      await pause();
    }
    // a bug made before IF3: its status history. The 2026-11-12 migration gave each an entry naming its own project
    // under the old id; a move from a project of the same name is not a move.
    for (const b of bugs.filter(b => !IF3_CODE.test(b.code))) {
      const rows = await eclOldStatusLog(b.code); await pause();
      if (!rows.length) continue;
      const own = b.project.trim().toLowerCase();
      out.set(b.code, rows.some(r => String(r?.Status ?? '').trim().toLowerCase() === 'moved from' && (!own || String(r?.GeneralContent ?? '').trim().replace(/^\(\d+\)\s*/, '').toLowerCase() !== own)));
    }
  } catch { /* the rest stay unjudged, so they are kept */ }
  return out;
}
/** Which of these bugs were found in their own project's version (TSR.EbugSearch tests Version but does not return it). */
async function foundInOwnVersion(bugs: Row[]): Promise<Set<string>> {
  const same = new Set<string>(), by = new Map<string, string[]>();
  for (const b of bugs) { const v = versionInName(b.project); if (v) by.set(v, [...(by.get(v) ?? []), b.code]); else same.add(b.code); }
  for (const [version, codes] of by) try {
    for (let i = 0; i < codes.length; i += BATCH) {
      for (const r of await eclSearch([{ field: 'BugCode', term: { querys: codes.slice(i, i + BATCH) } }, { field: 'Version', match: { query: version } }], 1, PAGE)) same.add(String(r?.BugCode ?? '').toUpperCase());
      await pause();
    }
  } catch { for (const c of codes) same.add(c); }   // not checked: stays as judged (new)
  return same;
}

/** The team's rule: which open bugs are new in the current version (left out), and which could not be judged (kept). */
export async function judge(bugs: Row[], cur: { id: string; name: string; start: string } | null, check: { moved?: typeof movedFrom; sameVersion?: typeof foundInOwnVersion } = {}) {
  if (!cur) return { fresh: new Set<string>(), unjudged: 0 };
  const inCur = (b: Row) => b.projectId === cur.id, after = (b: Row) => !!b.created && b.created >= cur.start;
  const curVersion = versionInName(cur.name);
  // only these need their move read: the current project's bugs created before its start, and other projects' created since
  const ask = bugs.filter(b => inCur(b) ? !after(b) : after(b) && !isOlderVersion(versionInName(b.project), curVersion));
  const moved = await (check.moved ?? movedFrom)(ask), unjudged = ask.filter(b => !moved.has(b.code)).length;
  const fresh = new Set<string>(bugs.filter(b => inCur(b) && after(b)).map(b => b.code));
  for (const b of ask.filter(inCur)) if (moved.get(b.code) === false) fresh.add(b.code);
  const candidates = ask.filter(b => !inCur(b) && moved.get(b.code) === false);
  const same = candidates.length ? await (check.sameVersion ?? foundInOwnVersion)(candidates) : new Set<string>();
  for (const b of candidates) if (same.has(b.code)) fresh.add(b.code);
  return { fresh, unjudged };
}

type Opts = { search?: typeof eclSearch; projects?: Record<string, Project>; today?: string; moved?: typeof movedFrom; sameVersion?: typeof foundInOwnVersion };
const busy = new Map<string, Promise<KnownReading>>();
/** Ask eCL now. One read per product and platform at a time (a second call joins it); a reading under a minute old is
 *  kept. An error keeps the earlier reading and adds the error to it. */
export function refreshKnownBugs(product: string, platform: string, opts: Opts = {}): Promise<KnownReading> {
  const k = key(product, platform), was = knownBugs(product, platform);
  if (was && !was.error && Date.now() - was.at < FRESH_MS && !opts.search) return Promise.resolve(was);
  let run = busy.get(k);
  if (!run) { run = read(product, platform, opts).finally(() => busy.delete(k)); busy.set(k, run); }
  return run;
}
async function read(product: string, platform: string, opts: Opts): Promise<KnownReading> {
  const k = key(product, platform), name = eclProduct(product, platform), search = opts.search ?? eclSearch;
  const failed = (error: string): KnownReading => { const was = knownBugs(product, platform); return (load()[k] = { ...(was ?? { ecl_product: name, complete: false, reached: '', current: null, fresh: 0, unjudged: 0, bugs: [] }), at: was?.at ?? 0, error }); };
  try {
    if (!idOk(product, platform)) throw new Error('No such product or platform.');
    if (!name) throw new Error(`No eCL product name for ${product} ${platform} (library/${product}/product.json › ${platform} › ecl_product).`);
    if (!opts.search && !token()) throw new Error('No eCL token on this computer (ECL_TOKEN or ~/.ecl_token).');
    const projects = opts.projects ?? eclProjects(product, platform), listed = Object.keys(projects).length > 0;
    const cur = currentProject(projects, opts.today ?? new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10));   // Taipei day
    const seen = new Map<string, Row>(); let reached = '', complete = false;
    for (let page = 1; page <= MAX_PAGES; page++) {
      const rows = await search([{ field: 'ProductName', match: { query: name } }, { field: 'Status', term: { querys: ASKED } }], page, PAGE);
      for (const row of rows) {
        // `match` is a word search: 「… for Android」 must not take 「… for iOS」 tickets
        if (String(row?.ProductName ?? '') !== name) continue;
        const b = toBug(row); if (!b || seen.has(b.code) || (listed && !projects[b.projectId])) continue;
        seen.set(b.code, b); if (b.created) reached = b.created;
      }
      if (rows.length < PAGE) { complete = true; break; }
      await pause();
    }
    const all = [...seen.values()], { fresh, unjudged } = await judge(all, cur, { moved: opts.moved ?? (opts.search ? async () => new Map() : undefined), sameVersion: opts.sameVersion ?? (opts.search ? async () => new Set() : undefined) });
    const bugs = all.filter(b => !fresh.has(b.code)).map(({ projectId, at, ...b }) => b);
    load()[k] = { at: Date.now(), ecl_product: name, complete, reached: complete ? '' : reached, current: cur ? { name: cur.name, start: cur.start } : null, fresh: fresh.size, unjudged, bugs };
    return load()[k];
  } catch (e: any) { return failed(String(e?.message ?? e).slice(0, 200)); }
  finally { if (!opts.search) save(); }
}

/** The team report's figures: known bugs by severity, by status set and by version, S1+S2 (all, and RD's own), S3+S4,
 *  proposed to postpone, and S1+S2 open for over 90 days. */
export function knownFigures(r: KnownReading | null, now = Date.now()) {
  const bugs = r?.bugs ?? [], count = <T extends string | number>(of: (b: KnownBug) => T) => bugs.reduce((m, b) => { const v = of(b); m[v] = (m[v] ?? 0) + 1; return m; }, {} as Record<T, number>);
  const high = bugs.filter(b => b.severity <= 2), old = new Date(now - LONG_OPEN_DAYS * 86_400_000).toISOString().slice(0, 10);
  return { known: bugs.length, s1s2: high.length, s1s2_rd: high.filter(b => b.belong === 'RD').length, s3s4: bugs.length - high.length, postpone: bugs.filter(b => b.group === 'postpone').length,
    long_open: high.filter(b => b.created && b.created <= old).length, severity: count(b => b.severity), group: count(b => b.group), version: count(b => b.version || 'none') };
}
