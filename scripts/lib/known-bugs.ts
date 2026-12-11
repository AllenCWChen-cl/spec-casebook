// Known bugs (user, 2026-12-10): the open eBugs of the version a product ships next on one platform, for the
// Dashboard's 「Crashes & known bugs」 tab, kept in the format of the team's weekly eBug report (CLeBugReporter, given
// 2026-12-10).
//  - which bugs (user, 2026-12-10: "the bugs should be open bugs for this current version"): every open bug sitting
//    in the current version's eBug project, the ones carried over from earlier versions and the ones filed in this
//    one alike. The current version is the next GM on the roadmap (library/<product>/releases.json, the first whose
//    GM is today or later); its project is the eCL project of the product (product.json › <platform> › ecl_product)
//    whose name carries that version (「Generic v17.0」 for 17.0.0; the longest match). This replaced the report's own
//    rule (every project, without the bugs new in the current version, by its Moved-From and found-in checks);
//  - open, as the report counts it: valid, severity S1 to S4, and waiting for RD (NewCreated, Resume), RD working
//    (Assigned, Investigating, Fail, Need Rework) or proposed to postpone (Propose Postpone, QA Propose Postpone). A
//    status in no set (fixed and waiting for QA, proposed won't fix, needs more info…) is in no count;
//  - one point a week ("the list maybe should be a snapshot of when the new point is added on the graph"): as the
//    report keeps one entry per ISO week (「2026W50」: total, s1_s2, s1_s2_rd, s3_s4, long_open), each read writes the
//    week's point and, beside it, the list as it stood then (the snapshot). A second read in the same week replaces
//    both; an earlier week's stay as they were. The report's forecast (a straight line from start_s1_s2 to
//    final_s1_s2 over `weeks` weeks from `start_day`) is product.json › <platform> › ecl_report, copied from the
//    team's configuration; it was made for the report's own count, so it is a reference line, not this count's goal.
// Read from eCL on request with this computer's token (lib/ebug-status.ts). Kept on this computer only
// (~/.spec-agent-v2/known-bugs/, never committed): the token reads every ticket with no permission filter.
// Reading only: nothing is written to a ticket (AGENTS.md, No comments on existing eBugs).
// Each platform is its own: its own eCL product, version and project, its own readings.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { STATE_HOME } from './legacy-names.ts';
import { LIBRARY, PLATFORMS } from './library.ts';
import { eclSearch, token } from './ebug-status.ts';

// (SPEC_AGENT_V2_KNOWN_DIR: another folder, for tests and a look at the page with sample points)
const DIR = process.env.SPEC_AGENT_V2_KNOWN_DIR || join(STATE_HOME, 'known-bugs');
const PAGE = 200, MAX_PAGES = 30, SPACING_MS = 300, FRESH_MS = 60_000;
export const LONG_OPEN_DAYS = 90;

export type Group = 'new' | 'rd' | 'postpone';
export type KnownBug = { code: string; status: string; group: Group; severity: number; version: string; short: string; build: string; created: string; belong: string; tr: string; project: string };
/** The report's weekly figures (postponed ones included in each, as its 「combined」 does). */
export type Figures = { total: number; s1_s2: number; s1_s2_rd: number; s3_s4: number; long_open: number; postpone: number };
/** The version the bugs are of: the next GM on the roadmap, its GM day, and the eBug project found for it ('' when none). */
export type Current = { name: string; gm: string; project: string };
/** One week's point: when it was read and what the list held then. */
export type Point = { week: string; monday: string; at: number; figures: Figures; current: Current;
  /** false when the page limit stopped the read at tickets created on `reached` */
  complete: boolean; reached: string };
export type Report = { start_s1_s2: number; final_s1_s2: number; weeks: number; start_day: string };
export type KnownReading = Omit<Point, 'figures'> & { ecl_product: string;
  /** every week's point, oldest first, and the report's forecast (null when the product has none) */
  points: Point[]; report: Report | null;
  /** the list of the week asked for (the newest by default) */
  bugs: KnownBug[]; error?: string };

/** The ISO week of a day (YYYY-MM-DD) as the report names it (「2026W50」), and that week's Monday. */
export function weekOf(day: string): { week: string; monday: string } {
  const d = new Date(`${day}T00:00:00Z`), dow = (d.getUTCDay() + 6) % 7, monday = new Date(d.getTime() - dow * 86_400_000), thu = new Date(monday.getTime() + 3 * 86_400_000);
  const first = new Date(Date.UTC(thu.getUTCFullYear(), 0, 4)), w1 = first.getTime() - ((first.getUTCDay() + 6) % 7) * 86_400_000;
  return { week: `${thu.getUTCFullYear()}W${String(1 + Math.round((monday.getTime() - w1) / (7 * 86_400_000))).padStart(2, '0')}`, monday: monday.toISOString().slice(0, 10) };
}
const taipeiDay = (at = Date.now()) => new Date(at + 8 * 3_600_000).toISOString().slice(0, 10);

const norm = (status: string) => status.replace(/[+'\s]/g, '').toLowerCase();
const SETS: [Group, string[]][] = [
  ['new', ['NewCreated', 'Resume']],
  ['rd', ['Assigned', 'Investigating', 'Fail', 'Need Rework']],
  ['postpone', ['Propose Postpone', 'QA Propose Postpone']],
];
const BY_STATUS = new Map(SETS.flatMap(([g, list]) => list.map(s => [norm(s), g] as [string, Group])));
/** The report's status set a status is in, or null when it is in none (not counted as open). */
export const groupOf = (status: string): Group | null => BY_STATUS.get(norm(status)) ?? null;
// eCL stores some statuses with a space and some without: ask for both spellings
const ASKED = [...new Set(SETS.flatMap(([, list]) => list.flatMap(s => [s, s.replace(/\s+/g, '')])))];
/** The app version a Short Description names (「PDR-A 17.0.0 - …」), else ''. */
export const versionOf = (short: string) => short.match(/^\s*[\w-]+\s+v?(\d+(?:\.\d+){1,3})\b/)?.[1] ?? '';
/** 「PHD_Android_Generic 20.19」 → 「20.19」; '' when the name has no version number. */
export const versionInName = (name: string) => name.match(/\d+(?:\.\d+)+/)?.[0] ?? '';
/** True when a project's name carries the app version: 「Generic v17.0」 is 17.0.0's and 17.0.5's, not 17.1.0's. */
export const projectOf = (name: string, version: string) => { const v = versionInName(name); return !!v && (version === v || version.startsWith(`${v}.`)); };

const idOk = (product: string, platform: string) => /^[a-z0-9-]+$/.test(product) && PLATFORMS.includes(platform);
const readJson = <T>(file: string, or: T): T => { try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return or; } };
const platformJson = (product: string, platform: string): any => idOk(product, platform) ? readJson<any>(join(LIBRARY, product, 'product.json'), {})?.[platform] ?? {} : {};
export const eclProduct = (product: string, platform: string): string => String(platformJson(product, platform).ecl_product ?? '');
/** The report's forecast settings, or null when the product has none. */
export function eclReport(product: string, platform: string): Report | null {
  const r = platformJson(product, platform).ecl_report;
  return r && Number.isFinite(r.start_s1_s2) && Number.isFinite(r.final_s1_s2) && r.weeks > 1 && /^\d{4}-\d{2}-\d{2}$/.test(String(r.start_day)) ? { start_s1_s2: r.start_s1_s2, final_s1_s2: r.final_s1_s2, weeks: r.weeks, start_day: r.start_day } : null;
}
/** The version a product ships next on a platform: the roadmap's first release whose GM is `today` or later. */
export function nextRelease(product: string, platform: string, today: string): { version: string; gm: string } | null {
  if (!idOk(product, platform)) return null;
  const all = readJson<any>(join(LIBRARY, product, 'releases.json'), {})?.releases ?? [];
  const next = all.filter((r: any) => r?.platform === platform && typeof r.gm === 'string' && r.gm >= today && r.version)
    .sort((a: any, b: any) => a.gm.localeCompare(b.gm) || String(a.version).localeCompare(String(b.version), 'en', { numeric: true }))[0];
  return next ? { version: String(next.version), gm: next.gm } : null;
}

type Index = { ecl_product: string; points: Point[]; error?: string };
const idxFile = (product: string, platform: string, dir = DIR) => join(dir, `${product}.${platform}.json`);
const listFile = (product: string, platform: string, week: string, dir = DIR) => join(dir, `${product}.${platform}.${week}.json`);
const writeJson = (file: string, v: unknown, dir: string) => { mkdirSync(dir, { recursive: true }); writeFileSync(file, JSON.stringify(v), { mode: 0o600 }); };
// a point of the rule before 2026-12-10's (no project in `current`) is not this count: it is not shown
const index = (product: string, platform: string, dir = DIR): Index => { const ix = readJson<Index>(idxFile(product, platform, dir), { ecl_product: '', points: [] }); return { ...ix, points: (ix.points ?? []).filter(p => typeof p?.current?.gm === 'string') }; };
const EMPTY = { week: '', monday: '', at: 0, complete: false, reached: '', current: { name: '', gm: '', project: '' } };

/** What eCL said: every week's point and the list of one week (the newest by default), or null when nothing was read. */
export function knownBugs(product: string, platform: string, week = '', dir = DIR): KnownReading | null {
  if (!idOk(product, platform)) return null;
  const ix = index(product, platform, dir), points = [...ix.points].sort((a, b) => a.week.localeCompare(b.week));
  const p = points.find(x => x.week === week) ?? points.at(-1);
  if (!p) return ix.error ? { ...EMPTY, ecl_product: ix.ecl_product || eclProduct(product, platform), points: [], report: eclReport(product, platform), bugs: [], error: ix.error } : null;
  const { figures, ...rest } = p;
  return { ...rest, ecl_product: ix.ecl_product, points, report: eclReport(product, platform), bugs: readJson<KnownBug[]>(listFile(product, platform, p.week, dir), []), ...(ix.error ? { error: ix.error } : {}) };
}
/** True when this week has no point yet (the pages server then reads eCL once, so the line grows a point a week). */
export function weekDue(product: string, platform: string, dir = DIR, now = Date.now()): boolean {
  const last = index(product, platform, dir).points.map(p => p.week).sort().at(-1);
  return !!eclProduct(product, platform) && (!last || last < weekOf(taipeiDay(now)).week);
}

export function toBug(row: any): KnownBug | null {
  const short = String(row?.ShortDescription ?? ''), status = String(row?.Status ?? ''), group = groupOf(status), sev = Number(row?.EbugSeverity);
  const code = String(row?.BugCode ?? '').toUpperCase();
  if (!code || !group || !(sev >= 1 && sev <= 4) || row?.IsValid === false) return null;
  return { code, status, group, severity: sev, version: versionOf(short), short, build: String(row?.Build ?? ''), created: String(row?.CreateTime ?? '').slice(0, 10),
    belong: String(row?.BugBelong ?? ''), tr: String(row?.ParentTRCode ?? ''), project: String(row?.TemplateName ?? '') };
}

type Opts = { search?: typeof eclSearch; today?: string; /** the version to read, instead of the roadmap's next GM (tests) */ release?: { version: string; gm: string };
  /** where to keep the reading (a test's own folder; with `search` and no `dir` nothing is kept) */ dir?: string };
const busy = new Map<string, Promise<KnownReading>>();
/** Ask eCL now. One read per product and platform at a time (a second call joins it); a reading under a minute old is
 *  kept. An error keeps the earlier readings and adds the error to them. */
export function refreshKnownBugs(product: string, platform: string, opts: Opts = {}): Promise<KnownReading> {
  const k = `${product}/${platform}`, was = opts.search ? null : knownBugs(product, platform);
  if (was && !was.error && Date.now() - was.at < FRESH_MS) return Promise.resolve(was);
  let run = busy.get(k);
  if (!run) { run = read(product, platform, opts).finally(() => busy.delete(k)); busy.set(k, run); }
  return run;
}
async function read(product: string, platform: string, opts: Opts): Promise<KnownReading> {
  const name = eclProduct(product, platform), search = opts.search ?? eclSearch, keep = !opts.search || !!opts.dir, dir = opts.dir ?? DIR;
  const today = opts.today ?? taipeiDay(), { week, monday } = weekOf(today);
  const failed = (error: string): KnownReading => { if (keep) { const ix = index(product, platform, dir); writeJson(idxFile(product, platform, dir), { ...ix, ecl_product: ix.ecl_product || name, error }, dir); }
    return knownBugs(product, platform, '', dir) ?? { ...EMPTY, ecl_product: name, points: [], report: null, bugs: [], error }; };
  try {
    if (!idOk(product, platform)) throw new Error('No such product or platform.');
    if (!name) throw new Error(`No eCL product name for ${product} ${platform} (library/${product}/product.json › ${platform} › ecl_product).`);
    if (!opts.search && !token()) throw new Error('No eCL token on this computer (ECL_TOKEN or ~/.ecl_token).');
    const rel = opts.release ?? nextRelease(product, platform, today);
    if (!rel) throw new Error(`The roadmap has no coming GM for ${product} ${platform} (library/${product}/releases.json), so there is no current version to read.`);
    const seen = new Map<string, KnownBug>(); let reached = '', complete = false;
    for (let page = 1; page <= MAX_PAGES; page++) {
      const rows = await search([{ field: 'ProductName', match: { query: name } }, { field: 'Status', term: { querys: ASKED } }], page, PAGE);
      for (const row of rows) {
        // `match` is a word search: 「… for Android」 must not take 「… for iOS」 tickets
        if (String(row?.ProductName ?? '') !== name) continue;
        const b = toBug(row); if (!b || seen.has(b.code)) continue;
        seen.set(b.code, b); if (b.created) reached = b.created;
      }
      if (rows.length < PAGE) { complete = true; break; }
      await new Promise(r => setTimeout(r, SPACING_MS));
    }
    // the version's project: of the projects that hold an open bug, the one whose name carries the version most exactly
    const project = [...new Set([...seen.values()].map(b => b.project))].filter(p => projectOf(p, rel.version)).sort((a, b) => versionInName(b).length - versionInName(a).length)[0] ?? '';
    const bugs = project ? [...seen.values()].filter(b => b.project === project) : [];
    const at = Date.now(), point: Point = { week, monday, at, figures: figuresOf(bugs, Date.parse(`${today}T00:00:00Z`)), current: { name: rel.version, gm: rel.gm, project }, complete, reached: complete ? '' : reached };
    const points = [...index(product, platform, dir).points.filter(p => p.week !== week), point].sort((a, b) => a.week.localeCompare(b.week));
    if (keep) { writeJson(listFile(product, platform, week, dir), bugs, dir); writeJson(idxFile(product, platform, dir), { ecl_product: name, points }, dir); }
    const { figures, ...rest } = point;
    return { ...rest, ecl_product: name, points: keep ? points : [point], report: eclReport(product, platform), bugs };
  } catch (e: any) { return failed(String(e?.message ?? e).slice(0, 200)); }
}

/** The report's figures of a list: S1+S2 (all, and RD's own), S3+S4, the total, S1+S2 open for over 90 days, and the
 *  ones proposed to postpone (counted in every figure, as the report's 「combined」 does). */
export function figuresOf(bugs: KnownBug[], now = Date.now()): Figures {
  const high = bugs.filter(b => b.severity <= 2), old = new Date(now - LONG_OPEN_DAYS * 86_400_000).toISOString().slice(0, 10);
  return { total: bugs.length, s1_s2: high.length, s1_s2_rd: high.filter(b => b.belong === 'RD').length, s3_s4: bugs.length - high.length, long_open: high.filter(b => b.created && b.created <= old).length, postpone: bugs.filter(b => b.group === 'postpone').length };
}
/** The forecast of a week (its Monday): the report's straight line, or null outside its weeks. */
export function forecastAt(r: Report | null, monday: string): number | null {
  if (!r) return null; const i = Math.round((Date.parse(`${monday}T00:00:00Z`) - Date.parse(`${weekOf(r.start_day).monday}T00:00:00Z`)) / (7 * 86_400_000));
  return i < 0 || i >= r.weeks ? null : Math.trunc(r.start_s1_s2 - (r.start_s1_s2 - r.final_s1_s2) * (i / (r.weeks - 1)));
}
/** The figures a list or a summary needs: the report's, and the list by severity, by status set and by version. */
export function knownFigures(r: KnownReading | null, now = Date.now()) {
  const bugs = r?.bugs ?? [], count = <T extends string | number>(of: (b: KnownBug) => T) => bugs.reduce((m, b) => { const v = of(b); m[v] = (m[v] ?? 0) + 1; return m; }, {} as Record<T, number>);
  return { ...figuresOf(bugs, now), severity: count(b => b.severity), group: count(b => b.group), version: count(b => b.version || 'none') };
}
