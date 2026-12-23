import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { comparisonPage, type Comparison } from '../comparison-page.ts';

const fixture = (): Comparison => JSON.parse(readFileSync(new URL('../../templates/comparison.example.json', import.meta.url), 'utf8'));

test('management report groups workflows, counts distinct runs and keeps plan estimates separate', () => {
  const draft = fixture();
  const [original, other, exportTest] = draft.comparisons;
  draft.comparisons = [original, exportTest, other];
  const html = comparisonPage(draft);
  assert.deepEqual([...html.matchAll(/<th scope="row">([^<]+)/g)].map(m => m[1]), ['Editing', 'Editing', 'Export']);
  assert.match(html, /5 runs/);
  assert.match(html, /每輪估計成本/);
  assert.match(html, /−40\.0%/);
  assert.match(html, /−12&nbsp;min \(−10\.0%\)/);
  assert.match(html, /3\.0% vs 4\.8%/);
  assert.match(html, /US\$0\.72 vs US\$0\.86/);
  assert.match(html, /NT\$200,000–NT\$320,000/);
  assert.match(html, /1\.3×–1\.7×/);
  assert.doesNotMatch(html, /editOld|editNew|editOther|__SHARED_CSS__/);
});

test('unrounded estimates drive changes, missing costs stay unavailable and draft text stays inert', () => {
  const draft = fixture();
  draft.runs.editNew.weeklyPct = 3.041;
  draft.runs.editOther.activeMinutes = null;
  draft.comparisons[0].workflow = '<script>alert(1)</script>';
  delete draft.monthlyUSD;
  delete draft.annual;
  const html = comparisonPage(draft);
  assert.match(html, /−39\.2%/);
  assert.match(html, /&lt;script&gt;alert/);
  assert.doesNotMatch(html, /<script>alert|Potential annual savings|US\$|NaN|Infinity/);
  assert.equal(html.match(/Unavailable/g)?.length, 4);
});

test('annual scenarios require selected, positive, same-plan reductions', () => {
  const draft = fixture();
  draft.comparisons[1].project = true;
  assert.throws(() => comparisonPage(draft), /same-plan/);
  draft.comparisons[1].project = false;
  for (const value of [0, null, 6]) {
    draft.runs.editNew.weeklyPct = value;
    assert.throws(() => comparisonPage(draft), /same-plan/);
  }
  draft.comparisons.forEach(row => row.project = false);
  assert.throws(() => comparisonPage(draft), /at least one/);
  delete draft.annual;
  assert.doesNotMatch(comparisonPage(draft), /class="impact"/);
});

test('a concise comparison can explain measurement scope without an activity breakdown', () => {
  const d = fixture();
  d.analysis = { title: { en: 'Scope & limits', zh: '範圍與限制' }, findings: [d.methods[0]] };
  const html = comparisonPage(d);
  assert.match(html, /Scope &amp; limits/);
  assert.match(html, /範圍與限制/);
  assert.ok(html.indexOf('class="findings"') < html.indexOf('class="methods"'));
  assert.match(html, /What changed/);
  assert.doesNotMatch(html, /class="breakdown"|id="scope-0"/);
});

function withActivity() {
  const d = fixture();
  const label = { en: 'Setup & execution', zh: '準備與執行' };
  d.analysis = { title: label, findings: d.methods.slice(0, 1), activities: [label], basis: label };
  const activity = (totalM: number, usedM: number, weeklyPct: number, activeMinutes: number) =>
    ({ tokens: totalM * 1e6, parts: [{ tokens: usedM * 1e6, weeklyPct, activeMinutes }] });
  d.runs.editOld.activity = activity(10, 4, 2, 40);
  d.runs.editNew.activity = activity(6, 2, 1, 44);
  d.runs.exportOld.activity = activity(20, 7, 3, 50);
  d.runs.exportNew.activity = activity(14, 6, 2.5, 25);
  return d;
}

test('activity shares use net totals, retain offsets and exclude the cross-plan comparison', () => {
  const html = comparisonPage(withActivity());
  assert.equal(html.match(/aria-controls="scope-/g)?.length, 3);
  const overall = html.split('id="scope-0"')[1].split('</table>')[0];
  assert.match(overall, /10\.0M/);
  assert.match(overall, /30\.0%<\/b><small>3\.0M/);
  assert.match(overall, /37\.5%<\/b><small>1\.50&nbsp;pp/);
  assert.match(overall, /50\.0%<\/b><small>21&nbsp;min/);
  assert.match(overall, /70\.0%<\/b><small>7\.0M/);
  assert.match(overall, /Setup &amp; execution/);
  assert.match(html, /−33\.3%<\/b><small>−4&nbsp;min/);
  assert.match(html, /133\.3%<\/b><small>16&nbsp;min/);
  assert.doesNotMatch(comparisonPage(fixture()), /id="scope-0"/);
});

test('activity breakdown rejects double counting and missing groups, and handles zero savings', () => {
  const d = withActivity();
  d.runs.editNew.activity!.tokens = 10e6;
  assert.doesNotMatch(comparisonPage(d), /Infinity|NaN/);
  d.runs.editNew.activity!.parts[0] = null;
  assert.throws(() => comparisonPage(d), /same activity groups/);
  d.runs.editNew.activity!.parts[0] = { tokens: 11e6, weeklyPct: 1, activeMinutes: 2 };
  assert.throws(() => comparisonPage(d), /exceed the run total/);
  const duplicate = withActivity();
  duplicate.comparisons.push(duplicate.comparisons[0]);
  assert.throws(() => comparisonPage(duplicate), /same run twice/);
});

function agentComparison() {
  const d = withActivity();
  // Editing goes from 4% to 2% and export from 8% to 6% of the same weekly plan.
  d.runs.editOld.testAgents = { weighted: 4, runWeighted: 5 };
  d.runs.editNew.testAgents = { weighted: 2, runWeighted: 3 };
  d.runs.exportOld.testAgents = { weighted: 8, runWeighted: 8 };
  d.runs.exportNew.testAgents = { weighted: 6, runWeighted: 6 };
  return d;
}

test('test-agent comparisons use calibrated shares, aggregate the mix and preserve a separate full-run comparison', () => {
  const html = comparisonPage(agentComparison());
  assert.match(html, /4\.0% → 2\.0%/);
  assert.match(html, /US\$0\.96 → US\$0\.48/);
  assert.match(html, /3\.0% vs 4\.8%/);
  assert.match(html, /NT\$270,000/); // 800,000 × (1 − 8/12), rounded to two significant digits
  assert.match(html, /50% more test rounds/);
  assert.match(html, /NT\$200,000–NT\$400,000/);
  const summary = html.split('id="scope-0"')[1].split('</table>')[0];
  assert.match(summary, /AI usage saved/);
  assert.match(summary, /12\.50%/); // (1 + 0.5) / 12
  assert.match(summary, /20\.83%/); // 2.5 / 12
  assert.match(summary, /7\.78%/);  // 21 / 270
  assert.match(summary, /33\.33%/);
  assert.match(summary, /15\.56%/);
  assert.match(html.split('id="scope-1"')[1].split('</table>')[0], /−3\.33%/);
  assert.match(summary, /Other checks and work shared by several changes/);
  assert.doesNotMatch(summary, /Tokens saved|&nbsp;pp/);
});

test('a tenth of a 59.1% reduction contributes 5.91% of baseline, including in a single-suite view', () => {
  const d = agentComparison();
  d.comparisons = [d.comparisons[0]];
  for (const [key, total, part] of [['editOld', 10, 1], ['editNew', 4.09, 0.409]] as const) {
    const r = d.runs[key];
    r.testAgents = { weighted: 1, runWeighted: 1 };
    r.weeklyPct = total;
    r.activity!.parts[0]!.weeklyPct = part;
  }
  const scope = comparisonPage(d).split('id="scope-0"')[1].split('</table>')[0];
  assert.match(scope, /width:5\.91%/);
  assert.match(scope, />5\.91%</);
  assert.match(scope, />53\.19%</);
  assert.match(scope, />59\.10%</);
});

test('test areas account for the remaining work and keep time increases visible', () => {
  const d = agentComparison();
  d.comparisons = [d.comparisons[0]];
  if (!d.analysis || !('activities' in d.analysis)) assert.fail('Expected activities');
  d.analysis.remainingAreas = [{ en: 'Preview', zh: '預覽' }];
  d.runs.editOld.activity!.parts.push({ tokens: 6e6, weeklyPct: 2, activeMinutes: 80 });
  d.runs.editNew.activity!.parts.push({ tokens: 4e6, weeklyPct: 1, activeMinutes: 64 });
  const html = comparisonPage(d);
  assert.equal(html.match(/class="subtotal"/g)?.length, 2);
  assert.match(html, /Preview/);
  assert.match(html, /預覽/);
  assert.doesNotMatch(html, /Other and shared work/);
  assert.match(html, /−3\.33%/);
  assert.match(html, /13\.33%/);
  assert.match(html, /10\.00%/);
  d.runs.editNew.activity!.parts[1]!.activeMinutes--;
  assert.throws(() => comparisonPage(d), /account for the full run/);
});

test('the manager view shows offsetting results even if the net time saving is zero', () => {
  const d = agentComparison();
  d.comparisons = [d.comparisons[0]];
  d.runs.editNew.activeMinutes = 120;
  const panel = comparisonPage(d).split('id="scope-0"')[1].split('</table>')[0];
  assert.match(panel, /−3\.33%/);
  assert.match(panel, />3\.33%</);
  assert.match(panel, />0\.00%</);
  assert.doesNotMatch(panel, /Infinity|NaN/);
});

test('manager reports can explain the comparison and the residual row in both languages', () => {
  const d = agentComparison();
  if (!d.analysis || !('activities' in d.analysis)) assert.fail('Expected an activity breakdown');
  d.analysis.breakdownTitle = { en: 'Savings by activity', zh: '各項活動節省量' };
  d.analysis.otherWork = { en: 'Screen checks & retries', zh: '畫面檢查與重試' };
  const html = comparisonPage(d);
  const start = html.indexOf('class="findings"');
  assert.ok(start >= 0 && start < html.indexOf('Savings by activity'));
  assert.match(html, /各項活動節省量/);
  assert.equal(html.match(/Screen checks &amp; retries/g)?.length, 3);
  assert.equal(html.match(/畫面檢查與重試/g)?.length, 3);
  assert.doesNotMatch(html, /Other checks and work shared by several changes/);
});

test('test-agent comparisons reject partial or impossible weights and repeated projected runs', () => {
  const d = agentComparison();
  delete d.runs.editNew.testAgents;
  assert.throws(() => comparisonPage(d), /Missing test-agent/);
  for (const [weighted, runWeighted] of [[3, 2], [0, 0], [-1, 3], [NaN, 3]]) {
    d.runs.editNew.testAgents = { weighted, runWeighted };
    assert.throws(() => comparisonPage(d), /weight/);
  }
  const duplicate = agentComparison();
  duplicate.comparisons.push(duplicate.comparisons[0]);
  assert.throws(() => comparisonPage(duplicate), /distinct runs/);
});
