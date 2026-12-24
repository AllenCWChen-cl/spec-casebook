// Exercise the Dashboard's own renderer without a browser, a live eCL account or machine-local readings.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const template = (name: string) => readFileSync(join(import.meta.dirname, '..', name), 'utf8');
const page = template('boards-page.tpl');
function between(start: string, end: string) {
  const a = page.indexOf(start), b = page.indexOf(end, a);
  assert.ok(a >= 0 && b > a, start);
  return page.slice(a, b);
}
const helpers = (template('page-shared.js.tpl') + '\n' + page).split('\n')
  .filter(line => /^const (?:cbEsc|cbDate|cbWhen|cbParts|\$|md|metaLine|tt|liveDay|SRC|REASONS|FIX|wk|verKey|platName|signedAs) = /.test(line)).join('\n');
const render = new Function('Q', 'query', 'L', `
  const D = { local: false };
  ${helpers}
  ${between('const REL_VIEWS =', '// The view is also in the address')}
  ${between('function csLabels(', 'function renderRel(')}
  const state = readRelease(new URLSearchParams(query)), url = new URLSearchParams();
  writeRelease(url, state);
  return { html: Q.full ? relHtml(Q, 'Test product', state) : releasePanel(Q, state), url };
`) as (q: object, query?: string, lang?: string) => { html: string; url: URLSearchParams };

const bug = (code: string, severity: number, fix: string, counted = true) =>
  ({ code, severity, fix, counted, source: code === 'FORUM' ? 'forum' : 'cs', short: '<test>', status: 'Assigned' });
const release = (version: string) => ({
  version, gm: '2026-09-21', released: true, light: 'red', before: 16, escaped: 5, escapes_s12: 4,
  crit_open: 1, crit_hotfix: 1, crit_later: 1, crit_unsaid: 1, hotfixes: ['2.0.1'], dre: 76.2, d7: null, d30: null,
  qa: 5, qa_kinds: { explore: 0, content: 0, other: 5 }, cs: 5, forum: 0, ai_share: null, s12_share: 28.6,
  checks: [{ kpi: 'escapes_s1', value: 2, limit: 0, met: false }, { kpi: 'crash_vs_previous', value: null, limit: null, met: null }],
  escapes: [bug('OPEN', 2, 'open'), bug('HOTFIX', 1, 'hotfix'), bug('LATER', 2, 'later'), bug('UNKNOWN', 1, ''),
    bug('LOW', 3, 'open'), bug('EXCLUDED', 2, 'open', false), bug('FORUM', 1, 'open'), { ...bug('QA', 2, 'open'), source: 'qa' }]
});
const rows = [{ version: '3.0.0', released: false }, ...Array.from({ length: 9 }, (_, i) => release(`2.${8 - i}.0`))];

test('CS issues compare seven released GMs with a single picker per row and separate S1 and S2 bars on one scale', () => {
  const latest = release('2.9.0');
  const q = { rows: [rows[0], { ...latest, escaped: 7, escapes_s12: 6, crit_open: 3,
    escapes: [...latest.escapes, bug('NEW1', 1, 'open'), bug('NEW2', 1, 'open')] }, ...rows.slice(1)] };
  const { html } = render(q);
  assert.equal(html.match(/class="rv-pick" data-release=/g)?.length, 7);
  assert.equal(html.match(/data-release=/g)?.length, 7);
  assert.match(html, /data-issue-view="versions" aria-pressed="true">Compare releases/);
  assert.doesNotMatch(html.split('<table')[0], /data-release=/);
  assert.doesNotMatch(html, /rel-brief|data-rel-detail|Escaped|S1\+S2/);
  assert.match(html, />CS eBugs<\/th>.*>S1<\/th>.*>S2<\/th>.*>S3–S4<\/th>/);
  assert.doesNotMatch(html, /3\.0\.0/);
  assert.match(html, /Show all 10 releases/);
  // Ordinary rows have two S1s and two S2s. Only the latest has four S1s.
  assert.match(html, /0 unfixed, 1 with a recorded fix, 1 with no fix version" style="width:50%"/);
  assert.match(html, /1 unfixed, 1 with a recorded fix, 0 with no fix version" style="width:50%"/);
  assert.match(html, /class="rv-crash"><span class="dim">–/);
  const expanded = render(q, 'releases=all');
  assert.equal(expanded.html.match(/class="rv-pick" data-release=/g)?.length, 10);
  assert.match(expanded.html, /aria-expanded="true">Show fewer/);
  assert.match(html, /aria-expanded="false">Show all/);
  assert.doesNotMatch(render({ rows: rows.slice(0, 8) }).html, /data-qall/);
});

test('an older release stays selected in a collapsed release brief, with only customer service\'s unfixed S1 and S2 and its own KPI checks', () => {
  const { html, url } = render({ rows }, 'ver=next2&release=2.0.0&brief=1');
  assert.equal(url.toString(), 'release=2.0.0&brief=1');
  assert.match(html, /<h3>2\.0\.0<\/h3>/);
  assert.match(html, /data-rel-back>‹ Compare releases/);
  assert.match(html, /CS issues by version[\s\S]*class="rel-rail"/);
  assert.match(html, /data-release="2\.0\.0"[^>]*aria-current="true"/);
  assert.equal(html.match(/data-release=/g)?.length, 7);
  assert.equal(render({ rows }, 'release=2.0.0&brief=1&releases=all').html.match(/data-release=/g)?.length, 9);
  assert.match(render({ rows }, 'release=2.0.0&brief=1&releases=all').html, /Show fewer/);
  assert.equal(html.match(/aria-current=/g)?.length, 1);
  assert.doesNotMatch(html, /class="rlt"/);
  assert.match(html, /S1 CS eBugs 2 \(limit 0\)/);
  assert.match(html, /No D\+7 crash-free reading/);
  assert.match(html, /FormView\/OPEN/);
  assert.doesNotMatch(html, /FormView\/(?:HOTFIX|LATER|EXCLUDED|LOW|UNKNOWN|FORUM|QA)|<test>/);
  assert.match(html, /&lt;test&gt;/);
  const metrics = render({ rows }, 'release=2.0.0&brief=1&detail=metrics', 'zh');
  assert.match(metrics.html, /Hotfix 版本<\/dt><dd>2\.0\.1/);
  assert.equal(metrics.url.get('detail'), 'metrics');
  assert.match(render({ rows }, 'release=other&brief=1').html, /data-issue-view="versions" aria-pressed="true"[\s\S]*class="rlt"/);
});

test('a zero is distinct from an unavailable metric and CS records keep their own units', () => {
  const row = { ...release('2.0.0'), crit_open: 0, crit_later: 0, crit_hotfix: 0, crit_unsaid: 0, escapes_s12: 0,
    escaped: 0, qa: 0, before: 0, escapes: [], dre: null, light: 'amber', checks: [] };
  const cs = { reports: [{ id: 'mobile', latest: { period: { from: '2026-10-01', to: '2026-10-07' } } }],
    versions: [{ version: row.version, critical: 1, issues: [{ title: { en: 'Example' }, week: '2026W40', report: 'mobile', versions: [row.version],
      trend: 'new', unit: 'tickets', counts: { cs: 8, store: 2 } }] }] };
  const { html } = render({ rows: [row], cs });
  assert.match(html, /class="rv-total"[^>]*>0<\/td>/);
  assert.match(html, /class="rv-dre"><span class="dim">–/);
  assert.match(html, /data-csv="2.0.0"/);
  const tab = render({ rows: [row], cs }, 'release=2.0.0&brief=1').html;
  assert.match(tab, /CS eBugs \(0\)/);
  assert.match(tab, /8 tickets/);
  assert.match(tab, /2 store reviews/);
  assert.doesNotMatch(html + tab, /NaN|Infinity|data-rel-esc/);
  assert.match(render({ rows: [rows[0]] }).html, /No released versions/);
});

test('reports keep CS issues distinct from eBugs and compare each volume with like readings only', () => {
  const version = '2.8.0';
  const issue = { title: { en: 'Export fails', zh: '輸出失敗' }, week: '2026W50', report: 'mobile', versions: [version],
    trend: 'new', level: 'critical', unit: 'tickets', counts: { cs: 8, store: 2 } };
  const cs = { reports: [{ id: 'mobile', latest: { week: issue.week, period: { from: '2026-12-06', to: '2026-12-12' } } }],
    versions: [{ version, critical: 2, issues: [issue,
      { ...issue, title: { en: 'Paid status lost' }, trend: 'improving', counts: { cs: 3, store: 2 }, was: { cs: 6 } },
      { ...issue, title: { en: 'Other issue' }, level: 'watch', counts: { store: 1 } }] }] };
  const { html } = render({ rows, cs }, 'release=2.8.0&brief=1');
  assert.match(html, /id="bugs-2\.8\.0"[\s\S]*CS eBugs \(5\)[\s\S]*id="csv-2\.8\.0"[\s\S]*Issues linked to 2\.8\.0/);
  assert.doesNotMatch(html, /Weekly CS report|cs-overview|Email source and coverage/);
  assert.match(html, /8 tickets[\s\S]*2 store reviews[\s\S]*?width:25%/);
  assert.match(html, /3 tickets[\s\S]*6 tickets[\s\S]*width:37\.5%/);
  assert.match(html, /Other issue[\s\S]*1 store review/);
  assert.match(html, /CS eBugs \(5\)/);
  assert.match(html, /FormView\/LOW/);
  assert.doesNotMatch(html, /FormView\/(?:QA|FORUM|EXCLUDED)|found after GM|0 tickets|data-csfix|data-esc|data-eadd/i);
  const zh = render({ rows, cs }, 'release=2.8.0&brief=1', 'zh').html;
  assert.match(zh, /客服 eBug \(5\)[\s\S]*與 2\.8\.0 相關的問題[\s\S]*輸出失敗/);
  assert.doesNotMatch(zh, /GM 後發現/);
});

test('16.9.0 counts every CS eBug once and separates the two critical severities from the S3 report', () => {
  const row = { ...release('16.9.0'), escaped: 2, cs: 2, escapes_s12: 1, crit_hotfix: 0, crit_later: 0, crit_unsaid: 0,
    light: 'green', d7: 99.76, checks: [{ kpi: 'escapes_s1', value: 0, limit: 0, met: true },
      { kpi: 'crash_vs_previous', value: 99.76, previous: 99.736, previous_version: '16.8.1', limit: 99.686, met: true }],
    escapes: [bug('SECOND', 2, 'open'), bug('THIRD', 3, 'later'), bug('FORUM', 1, 'open'), bug('REMOVED', 1, 'open', false)] };
  const q = { rows: [row], kpi: { escapes_s1_max: 0, crash_not_below_previous: true, crash_tolerance_pp: 0.05 } };
  const { html } = render(q);
  assert.match(html, /href="#bugs-16\.9\.0"[^>]*>2<\/a>/);
  assert.match(html, /class="rv-s1"><div class="rel-parts">0<\/div>/);
  assert.match(html, /class="rv-s2"><div class="rel-parts">1<span/);
  assert.match(html, /class="rv-other" title="S3 × 1, S4 × 0">1<\/td>/);
  const brief = render(q, 'brief=1&release=16.9.0&detail=metrics').html;
  assert.match(brief, /All met[\s\S]*S1 CS eBugs 0 \(limit 0\)/);
  assert.match(brief, /99\.760%.*99\.686%.*16\.8\.1.*99\.736%.*0\.05\spp/);
  const full = { ...q, full: true, ecl_product: 'Test', read: { at: 1, complete: true }, trend: [] };
  assert.match(render(full).html, /No S1 CS eBugs.*0\.05 percentage points/);
  assert.match(render(full, 'release=16.9.0&brief=1', 'zh').html, /S1 客服 eBug 0 張[\s\S]*門檻\s99\.686%.*0\.05\s個百分點/);
  assert.match(brief, /<dt>Unfixed S1<\/dt><dd>0[\s\S]*<dt>Unfixed S2<\/dt><dd>1/);
  assert.match(brief, /<dt>S3<\/dt><dd>1/);
  assert.doesNotMatch(brief, /Escaped|S1\+S2/);
  const unrated = render({ ...q, rows: [{ ...row, escapes: [...row.escapes, { ...bug('NEW', 3, ''), severity: null }] }] }).html;
  assert.match(unrated, />Other<\/th>/);
  assert.match(unrated, /1 unrated">2<\/td>/);
});

test('weekly issues with no version have a separate, filterable view and each highlighted issue appears just once', () => {
  const base = { key: 'credits', report: 'mobile', unit: 'tickets', week: '2026W50', versions: [], category: 'issue',
    title: { en: 'Credits lost', zh: '點數遺失' }, summary: { en: 'More <details>' }, level: 'critical', counts: { cs: 3, store: 1 } };
  const cs = { product: 'example', platform: 'android', versions: [], incidents: [base],
    concerns: [{ ...base, key: 'refund', title: { en: 'Refund' }, level: 'watch', category: 'purchase', counts: { store: 9 } }, base],
    reports: [{ id: 'mobile', unit: 'tickets', platforms: ['android'], latest: { week: base.week, period: { from: '2026-12-06', to: '2026-12-12' } } }],
    periods: { w4: { weeks: [base.week], of: 4, items: [{ title: { en: 'Crashes' }, report: 'mobile', category: 'issue',
      counts: {}, peak: { customers: 7, week: base.week }, in_weeks: 1, flagged: true }] } } };
  const q = { full: true, rows, cs, ecl_product: 'Example', read: { at: 1, complete: true }, trend: [], kpi: { escapes_s1_max: 0 }, kpi_set: true };
  const compare = render(q).html;
  assert.match(compare, /data-issue-view="unversioned" aria-pressed="false">No version specified/);
  assert.match(compare, /cs-topics[\s\S]*Credits lost/);
  assert.doesNotMatch(compare, /cs-ranking|Refund/);
  const query = 'issues=unversioned';
  const noVersion = render(q, query).html;
  assert.doesNotMatch(noVersion, /class="rlt"|rel-brief|q-open|data-csfix|NaN/);
  assert.equal(noVersion.match(/Credits lost/g)?.length, 1);
  assert.match(noVersion, /Credits lost[\s\S]*Raised by CS[\s\S]*3 tickets[\s\S]*1 store review[\s\S]*Refund/);
  assert.match(noVersion, /More &lt;details&gt;/);
  const filtered = render(q, query + '&cs_cat=issue&cs_src=store&cs_top=0');
  assert.doesNotMatch(filtered.html, /Refund/);
  assert.equal(filtered.url.get('issues'), 'unversioned');
  assert.equal(filtered.url.get('cs_top'), '0');
  assert.equal(filtered.url.get('cs_cat'), 'issue');
  assert.equal(filtered.url.get('cs_src'), 'store');
  const period = render(q, query + '&cs_per=w4');
  assert.match(period.html, /1 of 4 weeks[\s\S]*Crashes[\s\S]*7 customers[\s\S]*Peak in WK50/);
  assert.doesNotMatch(period.html, /Credits lost|Refund|undefined|NaN/);
  assert.match(render({ ...q, rows: [], ecl_product: '' }, '', 'zh').html, /點數遺失/);
});

test('CS summary keeps the email totals outside the brief and opens one source at a time across releases', () => {
  const latest = { week: '2026W50', period: { from: '2026-12-06', to: '2026-12-12' }, source: 'Weekly <mail>', by: 'Reader',
    totals: [{ platform: 'all', cs: 218 }, { platform: 'android', cs: 110, store: 88 }] };
  const reports = [{ id: 'mobile', unit: 'tickets', platforms: ['android', 'ios'], combined: true, latest }];
  const issue = { report: 'mobile', key: 'export', unit: 'tickets', category: 'issue', week: latest.week,
    versions: ['2.8.0', '2.7.0'], title: { en: 'Export failure' }, counts: { cs: 8, store: 2 }, level: 'watch',
    entries: [{ source: 'cs', summary: { en: '<ticket>' } }, { source: 'store', summary: { en: '<review>' } }] };
  const versions = issue.versions.map((version, i) => ({ version, critical: 0, issues: [{ ...issue, under: i ? '2.8.0' : null }] }));
  const base = { ...issue, versions: [], entries: [] };
  const concerns = [{ ...base, key: 'credits', title: { en: 'Credits lost' }, counts: { cs: 60 }, combined: true, own: 43 },
    { ...base, key: 'crash', title: { en: 'Crashes' }, counts: { store: 3 } },
    { ...base, week: '2026W49', key: 'previous', title: { en: 'Older issue' }, trend: 'awaiting' }];
  const cs = { product: 'example', platform: 'android', reports, versions, concerns };
  const q = { full: true, rows, cs, ecl_product: 'Example', read: { at: 1 }, trend: [], kpi: { escapes_s1_max: 0 }, kpi_set: true };
  const initial = render(q);
  assert.match(initial.html, /data-cs-list="mobile\.cs" aria-expanded="true"/);
  assert.match(initial.html, /data-cs-list="mobile\.store" aria-expanded="false"/);
  assert.equal(initial.url.has('cs_list'), false);
  const collapsed = render(q, 'cs_list=closed'), closed = collapsed.html;
  assert.equal(collapsed.url.get('cs_list'), 'closed');
  assert.match(closed, /CS summary[\s\S]*All versions[\s\S]*WK50[\s\S]*110 tickets[\s\S]*88 store reviews/);
  assert.match(closed, /Weekly &lt;mail&gt;[\s\S]*Report total 218 tickets/);
  assert.doesNotMatch(closed, /cs-topics|Credits lost|Export failure/);
  const tickets = render(q, 'cs_list=mobile.cs');
  assert.equal(tickets.html, initial.html);
  assert.equal(tickets.url.get('cs_list'), 'mobile.cs');
  assert.equal(tickets.html.match(/Export failure/g)?.length, 1);
  assert.match(tickets.html, /Android 43 tickets[\s\S]*Android \+ iOS 60 tickets/);
  assert.match(tickets.html, /Read 1 ticket[\s\S]*&lt;ticket&gt;/);
  assert.doesNotMatch(tickets.html, /Crashes|Older issue|&lt;review&gt;|<ticket>|Only group summaries/);
  const reviews = render(q, 'cs_list=mobile.store').html;
  assert.match(reviews, /data-cs-list="mobile\.store" aria-expanded="true"/);
  assert.match(reviews, /Crashes[\s\S]*Export failure[\s\S]*Read 1 store review[\s\S]*&lt;review&gt;/);
  assert.doesNotMatch(reviews, /Credits lost|Older issue|&lt;ticket&gt;/);
  const brief = render(q, 'release=2.8.0&brief=1&cs_list=mobile.cs');
  assert.match(brief.html, /data-cs-list="mobile\.store" data-cs-topic="export"/);
  assert.doesNotMatch(brief.html, /110 tickets|88 store reviews|218 tickets|cs-overview|Weekly &lt;mail/);
  assert.equal(brief.url.has('cs_list'), false);
  const combined = render({ ...q, cs: { ...cs, versions: [], reports: [{ ...reports[0], latest: { ...latest, totals: latest.totals.slice(0, 1) } }] } }, 'cs_list=mobile.cs');
  assert.match(combined.html, /Android \+ iOS<\/span> <strong>218 tickets/);
  assert.match(combined.html, /Only group summaries were saved/);
  const reviewsOnly = render({ ...q, cs: { ...cs, versions: [], concerns: [concerns[1]] } });
  assert.doesNotMatch(reviewsOnly.html, /cs-topics|data-cs-list="mobile\.cs"/);
  assert.match(reviewsOnly.html, /data-cs-list="mobile\.store" aria-expanded="false"/);
});

test('the sheet cutoff applies to cumulative requests independently of the email period', () => {
  const suggestions = { latest_week: '2026W50', read_at: '2026-12-21T07:00:00Z', rows: [{ title: 'New tool', cumulative: 113, week: 1 }] };
  const cs = { product: 'example', platform: 'pc', reports: [], versions: [], concerns: [], suggestions };
  const q = { full: true, rows: [], cs };
  const { html, url } = render(q, 'issues=unversioned&cs_sug=week&cs_per=w4');
  assert.match(html, /Cumulative from the start through WK50[\s\S]*>113<[\s\S]*New tool/);
  assert.doesNotMatch(html, /weekly counts|Newest week|cs-overview|No weekly report/);
  assert.equal(url.has('cs_sug'), false);
  assert.match(render(q, '', 'zh').html, /自開始統計至 WK50 的累計數/);
});
