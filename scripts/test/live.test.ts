// The Dashboard's 「Crashes & known bugs」 tab: what a crash reading must hold and how it is shown (lib/crash.ts),
// and which eBugs count as known and where each stands (lib/known-bugs.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkCrash, crashView, saveCrash } from '../lib/crash.ts';
import { forecastAt, groupOf, knownBugs, knownFigures, nextRelease, projectOf, refreshKnownBugs, versionOf, weekDue, weekOf } from '../lib/known-bugs.ts';

const now = new Date('2026-12-10T04:00:00Z');
const draft = (over: object = {}) => ({ period: { from: '2026-12-03', to: '2026-12-09' }, source: 'test.table', rows: [{ version: '17.0.0', sessions: 1000, crashes: 10 }], ...over });

test('a crash rate is crashes ÷ sessions, or the rate the source gives', () => {
  const r = checkCrash(draft({ rows: [{ version: '17.0.0', sessions: 175463, crashes: 1656, users: 56923 }, { version: '16.9.0', rate: 0.5 }] }), 'Claude', now);
  assert.equal(r.rows[0].rate, 0.944);
  assert.deepEqual(r.rows[1], { version: '16.9.0', rate: 0.5 });
  assert.equal(r.by, 'Claude');
});

test('a draft is refused with every problem named', () => {
  assert.throws(() => checkCrash({ period: { from: '2026-12-09', to: '2026-12-03' }, rows: [{ version: 'latest', sessions: 5, crashes: 9 }, { version: '1.0' }] }, '', now),
    (e: Error) => ['period needs', 'source is missing', '--by is missing', 'rows[0].version', 'more crashes than sessions', 'rows[1] needs "rate"'].every(s => e.message.includes(s)));
  assert.throws(() => checkCrash(draft({ period: { from: '2026-12-20', to: '2026-12-25' } }), 'Claude', now), /in the future/);
  assert.throws(() => checkCrash(draft({ note: { en: 'only English' } }), 'Claude', now), /both languages/);
});

test('the page shows the newest reading, newest version first, with the change since the reading before', () => {
  const dir = mkdtempSync(join(tmpdir(), 'crash-'));
  saveCrash('pdr', 'android', checkCrash(draft({ period: { from: '2026-11-26', to: '2026-12-02' }, rows: [{ version: '17.0.0', sessions: 1000, crashes: 8 }, { version: '16.9.0', rate: 0.6 }] }), 'Claude', now), dir);
  saveCrash('pdr', 'android', checkCrash(draft({ rows: [{ version: '16.9.0', rate: 0.6 }, { version: '17.0.0', sessions: 1000, crashes: 10 }, { version: '17.1.0', rate: 2 }] }), 'Claude', now), dir);
  const v = crashView('pdr', 'android', dir, now.getTime())!;
  assert.deepEqual(v.rows.map(r => [r.version, r.rate, r.change]), [['17.1.0', 2, undefined], ['17.0.0', 1, 0.2], ['16.9.0', 0.6, 0]]);
  assert.deepEqual(v.total, { sessions: 1000, crashes: 10, rate: 1, partial: true });
  assert.equal(v.before?.period.to, '2026-12-02');
  assert.equal(v.stale, false);
  assert.equal(crashView('pdr', 'android', dir, now.getTime() + 10 * 86_400_000)!.stale, true);
  // the same period and source saved again replaces the reading, never doubles it
  assert.equal(saveCrash('pdr', 'android', checkCrash(draft(), 'Codex', now), dir).length, 2);
  // each platform is its own
  assert.equal(crashView('pdr', 'ios', dir), null);
});

test('crash-free users, share of sessions, the version most users are on, and the releases by day since launch', () => {
  const dir = mkdtempSync(join(tmpdir(), 'crash-'));
  const d = (date: string, users: number, affected_users: number) => ({ date, sessions: users * 2, crashes: affected_users * 2, users, affected_users });
  saveCrash('pdr', 'android', checkCrash(draft({ rows: [{ version: '17.0.0', sessions: 2400, crashes: 12, users: 1000, affected_users: 5 }, { version: '16.9.0', sessions: 7000, crashes: 14, users: 4000, affected_users: 8 }, { version: '16.3.0', sessions: 50, crashes: 5, users: 20, affected_users: 2 }],
    app: { sessions: 10000, crashes: 40, users: 5000, affected_users: 20 }, daily: [d('2026-12-09', 3000, 6), d('2026-12-08', 500, 1)],
    releases: [{ version: '17.0.0', launched: '2026-12-08', days: [d('2026-12-07', 20, 0), d('2026-12-08', 1000, 4), d('2026-12-09', 2000, 4)] }, { version: '16.9.0', launched: '', days: [d('2026-11-01', 4000, 8)] }] }), 'Claude', now), dir);
  const v = crashView('pdr', 'android', dir, now.getTime())!;
  assert.deepEqual([v.app!.crash_free_users, v.app!.rate, v.lead, v.current], [99.6, 0.4, '16.9.0', '17.0.0']);
  assert.deepEqual(v.rows.map(r => [r.version, r.share, r.crash_free_users, r.minor]), [['17.0.0', 24, 99.5, undefined], ['16.9.0', 70, 99.8, undefined], ['16.3.0', 0.5, 90, true]]);
  // a day under 1,000 users has no percentage; days are oldest first
  assert.deepEqual(v.daily.map(x => [x.date, x.crash_free_users]), [['2026-12-08', undefined], ['2026-12-09', 99.8]]);
  // a release's days count from its launch; one that began before the days read has none to compare
  assert.deepEqual(v.releases.map(r => [r.version, r.days.map(x => [x.n, x.crash_free_users])]), [['17.0.0', [[0, 99.6], [1, 99.8]]], ['16.9.0', []]]);
  // the trend keeps the days and weeks of every reading of the source: an earlier reading's stay, the newest wins
  saveCrash('pdr', 'android', checkCrash(draft({ period: { from: '2026-12-04', to: '2026-12-10' }, daily: [d('2026-12-09', 3000, 30), d('2026-12-10', 2000, 2)], weekly: [{ week: '2026W49', sessions: 10, crashes: 1, users: 5000, affected_users: 50 }] }), 'Claude', now), dir);
  const w = crashView('pdr', 'android', dir, now.getTime())!;
  assert.deepEqual(w.daily.map(x => [x.date, x.crash_free_users]), [['2026-12-08', undefined], ['2026-12-09', 99], ['2026-12-10', 99.9]]);
  assert.deepEqual(w.weekly.map(x => [x.week, x.monday, x.crash_free_users]), [['2026W49', '2026-11-30', 99]]);
  assert.throws(() => checkCrash(draft({ rows: [{ version: '17.0.0', sessions: 10, crashes: 1, users: 5, affected_users: 9 }], app: { users: 5, affected_users: 9 }, daily: [{ date: 'soon' }], releases: [{}, {}, {}] }), 'Claude', now),
    (e: Error) => ['rows[0].affected_users', 'app.affected_users', 'daily[0].date', 'at most two'].every(x => e.message.includes(x)));
});

test('where an open eBug stands, and the version its title names', () => {
  assert.deepEqual(['NewCreated', 'Resume', 'Assigned', 'Investigating', 'Fail', 'Need Rework', 'Need+Rework', 'Propose Postpone', 'QA Propose Postpone', 'RDResolved', 'QANeedRework', 'QA Propose Wont Fix', 'Postpone', 'Close'].map(groupOf),
    ['new', 'new', 'rd', 'rd', 'rd', 'rd', 'rd', 'postpone', 'postpone', null, null, null, null, null]);
  assert.equal(versionOf('PDR-A 17.0.0 - [AIAgent] Reel Creator: no reel'), '17.0.0');
  assert.equal(versionOf('[AT Found] crash on launch'), '');
});

test('known bugs: the open bugs in the project of the version shipped next, each ticket once', async () => {
  assert.deepEqual([projectOf('Generic v17.0', '17.0.0'), projectOf('Generic v17.0', '17.0.5'), projectOf('Generic v17.0', '17.1.0'), projectOf('Generic v1', '17.0.0'), projectOf('AIFound eBugs pool', '17.0.0')], [true, true, false, false, false]);
  assert.deepEqual(nextRelease('pdr', 'android', '2099-01-01'), null);
  const row = (BugCode: string, Status: string, over: object = {}) => ({ BugCode, Status, ProductName: 'PowerDirector Mobile for Android', ShortDescription: `PDR-A 17.0.0 - ${BugCode}`, EbugSeverity: 2, CreateTime: '2026-12-01T10:00:00', Build: '1', BugBelong: 'RD', ParentTRCode: 'TR1', TemplateID: 1, TemplateName: 'Generic v17.0', ...over });
  const rows = [row('A1', 'Assigned', { EbugSeverity: 1 }), row('A2', 'Close'), row('A3', 'RDResolved'), row('A1', 'Assigned'), row('B1', 'Assigned', { ProductName: 'PowerDirector Mobile for iOS' }), row('A4', 'NewCreated', { IsValid: false }),
    row('A5', 'QA Propose Postpone', { ShortDescription: 'no version here', EbugSeverity: 3, BugBelong: 'QA' }), row('A6', 'NewCreated', { EbugSeverity: 5 }), row('A7', 'Resume', { CreateTime: '2026-06-01T10:00:00', BugBelong: 'QA' }),
    row('O1', 'Assigned', { TemplateName: 'Generic v16.9' }), row('O2', 'Assigned', { TemplateName: 'Generic v17' }), row('O3', 'Assigned', { TemplateName: 'AIFound eBugs pool' })];
  const r = await refreshKnownBugs('pdr', 'android', { search: async (_c, page) => page === 1 ? rows : [], release: { version: '17.0.0', gm: '2026-12-16' } });
  assert.equal(r.error, undefined);
  // carried over or new, a bug counts when it sits in the version's project; the most exact project name wins
  assert.deepEqual(r.bugs.map(b => b.code), ['A1', 'A5', 'A7']);
  assert.deepEqual([r.current, r.complete], [{ name: '17.0.0', gm: '2026-12-16', project: 'Generic v17.0' }, true]);
  // the report's figures: postponed ones are counted in each, and RD's own is by who the bug belongs to
  assert.deepEqual(knownFigures(r, Date.parse('2026-12-10')), { total: 3, s1_s2: 2, s1_s2_rd: 1, s3_s4: 1, long_open: 1, postpone: 1, severity: { 1: 1, 2: 1, 3: 1 }, group: { rd: 1, postpone: 1, new: 1 }, version: { '17.0.0': 2, none: 1 } });
  // a version with no project of its own holding an open bug counts none, and says which version it looked for
  const none = await refreshKnownBugs('pdr', 'android', { search: async (_c, page) => page === 1 ? rows : [], release: { version: '18.0.0', gm: '2027-01-01' } });
  assert.deepEqual([none.bugs.length, none.current.project], [0, '']);
});

test('known bugs: one point a week with the list as it stood, as the team\'s report keeps them', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'known-'));
  assert.deepEqual([weekOf('2026-12-10'), weekOf('2026-12-13'), weekOf('2027-01-01'), weekOf('2024-12-30')], [{ week: '2026W50', monday: '2026-12-07' }, { week: '2026W50', monday: '2026-12-07' }, { week: '2026W53', monday: '2026-12-28' }, { week: '2025W01', monday: '2024-12-30' }]);
  const row = (BugCode: string, sev = 2) => ({ BugCode, Status: 'Assigned', ProductName: 'PowerDirector Mobile for Android', ShortDescription: BugCode, EbugSeverity: sev, CreateTime: '2026-06-01T00:00:00', BugBelong: 'RD', TemplateID: 1, TemplateName: 'Generic v17.0' });
  const read = (codes: string[], today: string) => refreshKnownBugs('pdr', 'android', { search: async (_c, page) => page === 1 ? codes.map(c => row(c)) : [], release: { version: '17.0.0', gm: '2026-12-16' }, today, dir });
  await read(['A1', 'A2', 'A3'], '2026-12-03');
  await read(['A1', 'A2'], '2026-12-08');
  const r = await read(['A1'], '2026-12-10');   // the same week again: its point and its list are replaced
  assert.deepEqual(r.points.map(p => [p.week, p.figures.s1_s2, p.figures.long_open]), [['2026W49', 3, 3], ['2026W50', 1, 1]]);
  assert.deepEqual(knownBugs('pdr', 'android', '', dir)!.bugs.map(b => b.code), ['A1']);
  // an earlier week's list is the snapshot kept with its point
  const old = knownBugs('pdr', 'android', '2026W49', dir)!;
  assert.deepEqual([old.week, old.bugs.map(b => b.code)], ['2026W49', ['A1', 'A2', 'A3']]);
  assert.equal(weekDue('pdr', 'android', dir, Date.parse('2026-12-12T00:00:00+08:00')), false);
  assert.equal(weekDue('pdr', 'android', dir, Date.parse('2026-12-14T09:00:00+08:00')), true);
  // the report's forecast: a straight line over its weeks, whole numbers, nothing outside them
  const rep = { start_s1_s2: 40, final_s1_s2: 30, weeks: 11, start_day: '2026-11-30' };
  assert.deepEqual(['2026-11-23', '2026-11-30', '2026-12-07', '2027-02-08', '2027-02-15'].map(d => forecastAt(rep, d)), [null, 40, 39, 30, null]);
});
