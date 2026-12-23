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
  ${between('function csLabels(', 'function relHtml(')}
  const state = readRelease(new URLSearchParams(query)), url = new URLSearchParams();
  writeRelease(url, state);
  return { html: releasePanel(Q, state), url };
`) as (q: object, query?: string, lang?: string) => { html: string; url: URLSearchParams };

const bug = (code: string, severity: number, fix: string, counted = true) =>
  ({ code, severity, fix, counted, source: code === 'FORUM' ? 'forum' : 'cs', short: '<test>', status: 'Assigned' });
const release = (version: string) => ({
  version, gm: '2026-09-21', released: true, light: 'red', before: 16, escaped: 5, escapes_s12: 4,
  crit_open: 1, crit_hotfix: 1, crit_later: 1, crit_unsaid: 1, hotfixes: ['2.0.1'], dre: 76.2, d7: null, d30: null,
  qa: 5, qa_kinds: { explore: 0, content: 0, other: 5 }, cs: 0, forum: 0, ai_share: null, s12_share: 28.6,
  checks: [{ kpi: 'escapes_s12', value: 4, limit: 2, met: false }, { kpi: 'crash_vs_previous', value: null, limit: null, met: null }],
  escapes: [bug('OPEN', 2, 'open'), bug('HOTFIX', 1, 'hotfix'), bug('LATER', 2, 'later'), bug('UNKNOWN', 1, ''),
    bug('LOW', 3, 'open'), bug('EXCLUDED', 2, 'open', false), bug('FORUM', 1, 'open'), { ...bug('QA', 2, 'open'), source: 'qa' }]
});
const rows = [{ version: '3.0.0', released: false }, ...Array.from({ length: 9 }, (_, i) => release(`2.${8 - i}.0`))];

test('released versions compare seven GMs apart from the next GM, on a shared critical count scale, under a tab per version', () => {
  const q = { rows: [rows[0], { ...release('2.9.0'), escapes_s12: 8, crit_open: 5 }, ...rows.slice(1)] };
  const { html } = render(q);
  assert.equal(html.match(/class="rv-pick" data-release=/g)?.length, 7);
  // the strip: Compare releases is the open one, then a tab per version shown; nothing under the table belongs to one version
  assert.match(html, /class="rel-tabs"[^>]*><button type="button" data-rel-back aria-current="true">/);
  assert.equal(html.match(/<button type="button" data-release="[^"]+" title=/g)?.length, 7);
  assert.doesNotMatch(html, /rel-brief|data-rel-detail|class="chosen"/);
  assert.match(html, /customer service only/);
  assert.doesNotMatch(html, /3\.0\.0/);
  assert.match(html, /Show all 10 releases/);
  assert.match(html, /1 unfixed, 2 with a recorded fix, 1 with no fix version" style="width:50%"/);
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
  assert.match(html, /Release brief[\s\S]*class="rel-rail"/);
  assert.match(html, /data-release="2\.0\.0"[^>]*aria-current="true"/);
  assert.equal(html.match(/data-release=/g)?.length, 7);
  assert.equal(render({ rows }, 'release=2.0.0&brief=1&releases=all').html.match(/data-release=/g)?.length, 9);
  assert.match(render({ rows }, 'release=2.0.0&brief=1&releases=all').html, /Show fewer/);
  assert.equal(html.match(/aria-current=/g)?.length, 1);
  assert.doesNotMatch(html, /class="rlt"/);
  assert.match(html, /limit 2/);
  assert.match(html, /No D\+7 crash-free reading/);
  assert.match(html, /FormView\/OPEN/);
  assert.doesNotMatch(html, /FormView\/(?:HOTFIX|LATER|EXCLUDED|LOW|UNKNOWN|FORUM|QA)|<test>/);
  assert.match(html, /&lt;test&gt;/);
  const metrics = render({ rows }, 'release=2.0.0&brief=1&detail=metrics', 'zh');
  assert.match(metrics.html, /Hotfix 版本<\/dt><dd>2\.0\.1/);
  assert.equal(metrics.url.get('detail'), 'metrics');
  assert.match(render({ rows }, 'release=other&brief=1').html, /data-rel-back aria-current="true"[\s\S]*class="rlt"/);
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
  assert.match(html, /Weekly CS report/);
  assert.match(html, /8 tickets[\s\S]*2 store reviews[\s\S]*?width:25%/);
  assert.match(html, /3 tickets[\s\S]*6 tickets[\s\S]*width:37\.5%/);
  assert.match(html, /Other issue[\s\S]*1 store review/);
  assert.match(html, /CS eBugs \(5\)/);
  assert.match(html, /FormView\/LOW/);
  assert.doesNotMatch(html, /FormView\/(?:QA|FORUM|EXCLUDED)|found after GM|0 tickets|data-csfix|data-esc|data-eadd/i);
  const zh = render({ rows, cs }, 'release=2.8.0&brief=1', 'zh').html;
  assert.match(zh, /客服週報[\s\S]*輸出失敗/);
  assert.doesNotMatch(zh, /GM 後發現/);
});
