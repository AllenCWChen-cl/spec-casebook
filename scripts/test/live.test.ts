// The Dashboard's 「Crashes & known bugs」 tab: what a crash reading must hold and how it is shown (lib/crash.ts),
// and which eBugs count as known and where each stands (lib/known-bugs.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkCrash, crashView, saveCrash } from '../lib/crash.ts';
import { currentProject, groupOf, isOlderVersion, knownFigures, refreshKnownBugs, versionOf } from '../lib/known-bugs.ts';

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
  assert.throws(() => checkCrash(draft({ rows: [{ version: '17.0.0', sessions: 10, crashes: 1, users: 5, affected_users: 9 }], app: { users: 5, affected_users: 9 }, daily: [{ date: 'soon' }], releases: [{}, {}, {}] }), 'Claude', now),
    (e: Error) => ['rows[0].affected_users', 'app.affected_users', 'daily[0].date', 'at most two'].every(x => e.message.includes(x)));
});

test('where an open eBug stands, and the version its title names', () => {
  assert.deepEqual(['NewCreated', 'Resume', 'Assigned', 'Investigating', 'Fail', 'Need Rework', 'Need+Rework', 'Propose Postpone', 'QA Propose Postpone', 'RDResolved', 'QANeedRework', 'QA Propose Wont Fix', 'Postpone', 'Close'].map(groupOf),
    ['new', 'new', 'rd', 'rd', 'rd', 'rd', 'rd', 'postpone', 'postpone', null, null, null, null, null]);
  assert.equal(versionOf('PDR-A 17.0.0 - [AIAgent] Reel Creator: no reel'), '17.0.0');
  assert.equal(versionOf('[AT Found] crash on launch'), '');
});

test('known bugs: this product only, the team\'s open statuses, S1 to S4, each ticket once', async () => {
  const row = (BugCode: string, Status: string, over: object = {}) => ({ BugCode, Status, ProductName: 'PowerDirector Mobile for Android', ShortDescription: `PDR-A 17.0.0 - ${BugCode}`, EbugSeverity: 2, CreateTime: '2026-12-01T10:00:00', Build: '1', BugBelong: 'RD', ParentTRCode: 'TR1', TemplateID: 1, TemplateName: 'Generic 17.0', ...over });
  const rows = [row('A1', 'Assigned', { EbugSeverity: 1 }), row('A2', 'Close'), row('A3', 'RDResolved'), row('A1', 'Assigned'), row('B1', 'Assigned', { ProductName: 'PowerDirector Mobile for iOS' }), row('A4', 'NewCreated', { IsValid: false }),
    row('A5', 'QA Propose Postpone', { ShortDescription: 'no version here', EbugSeverity: 3, BugBelong: 'QA' }), row('A6', 'NewCreated', { EbugSeverity: 5 }), row('A7', 'Resume', { CreateTime: '2026-06-01T10:00:00', BugBelong: 'QA' })];
  const r = await refreshKnownBugs('pdr', 'android', { search: async (_c, page) => page === 1 ? rows : [], projects: {} });
  assert.equal(r.error, undefined);
  assert.deepEqual(r.bugs.map(b => b.code), ['A1', 'A5', 'A7']);
  assert.deepEqual([r.current, r.fresh, r.complete], [null, 0, true]);
  assert.deepEqual(knownFigures(r, Date.parse('2026-12-10')), { known: 3, s1s2: 2, s1s2_rd: 1, s3s4: 1, postpone: 1, long_open: 1, severity: { 1: 1, 2: 1, 3: 1 }, group: { rd: 1, postpone: 1, new: 1 }, version: { '17.0.0': 2, none: 1 } });
});

test('known bugs: bugs new in the current version are left out, by the team\'s rule', async () => {
  const projects = { '10': { name: '16.8.0', start: '2026-10-01' }, '11': { name: '16.9.0', start: '2026-11-05' }, '12': { name: '17.0.0', start: '2026-12-20' } };
  assert.deepEqual(currentProject(projects, '2026-12-10'), { id: '11', name: '16.9.0', start: '2026-11-05' });
  assert.equal(isOlderVersion('16.8', '16.9.0'), true); assert.equal(isOlderVersion('16.9', '16.9.0'), false);
  const row = (BugCode: string, TemplateID: number, TemplateName: string, CreateTime: string) => ({ BugCode, Status: 'Assigned', ProductName: 'PowerDirector Mobile for Android', ShortDescription: BugCode, EbugSeverity: 2, CreateTime, TemplateID, TemplateName });
  const rows = [
    row('C1', 11, 'Generic 16.9', '2026-11-20T00:00:00'),   // current project, created in the cycle: new
    row('C2', 11, 'Generic 16.9', '2026-10-20T00:00:00'),   // current project, older, moved in: known
    row('C3', 11, 'Generic 16.9', '2026-10-21T00:00:00'),   // current project, older, not moved: new
    row('O1', 10, 'Generic 16.8', '2026-11-25T00:00:00'),   // older project: known whatever its date
    row('N1', 12, 'Generic 17.0', '2026-11-25T00:00:00'),   // newer project, created in the cycle, found in 17.0: new
    row('N2', 12, 'Generic 17.0', '2026-11-26T00:00:00'),   // same, but found in another version: known
    row('N3', 12, 'Generic 17.0', '2026-11-27T00:00:00'),   // same, but moved in: known
    row('N4', 12, 'Generic 17.0', '2026-11-28T00:00:00'),   // move could not be read: kept
    row('N5', 12, 'Generic 17.0', '2026-09-01T00:00:00'),   // created before the cycle: known
    row('X1', 99, 'Another pool', '2026-09-01T00:00:00'),   // a project outside the list: not counted
  ];
  const r = await refreshKnownBugs('pdr', 'android', { search: async (_c, page) => page === 1 ? rows : [], projects, today: '2026-12-10',
    moved: async bugs => new Map(bugs.filter(b => b.code !== 'N4').map(b => [b.code, ['C2', 'N3'].includes(b.code)] as [string, boolean])),
    sameVersion: async bugs => new Set(bugs.map(b => b.code).filter(c => c !== 'N2')) });
  assert.deepEqual(r.bugs.map(b => b.code).sort(), ['C2', 'N2', 'N3', 'N4', 'N5', 'O1']);
  assert.deepEqual([r.current, r.fresh, r.unjudged], [{ name: '16.9.0', start: '2026-11-05' }, 3, 1]);
});
