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
