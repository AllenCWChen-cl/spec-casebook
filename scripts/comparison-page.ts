// A manager's comparison of completed runs. See templates/comparison.example.json and
// spec-agent-v2/references/run-comparison.md. No phone, account access or publication.
// Usage: node scripts/comparison-page.ts <comparison.json> <report.html>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { sharedCss } from './lib/page-shared.ts';

type Copy = { en: string; zh: string };
type Run = {
  plan: string;
  weeklyPct: number | null;  // Progress estimate in percentage points, before any scenario adjustment
  activeMinutes: number | null;
  adjustment?: { factor: number; reason: Copy };
};
type Pair = { workflow: string; label: Copy; before: string; after: string; project?: boolean };
export type Comparison = {
  scope: string[]; period: string; headline: Copy; summary: Copy;
  runs: Record<string, Run>; comparisons: Pair[];
  methods: { name: Copy; detail: Copy }[];
  monthlyUSD?: Record<string, number>;
  annual?: { currency: string; spend: number; testingPct: number };
  notes?: Copy[];
};

function esc(value: string) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Expected non-empty text in both languages');
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
const bi = ({ en, zh }: Copy) => `<span lang="en">${esc(en)}</span><span lang="zh-Hant">${esc(zh)}</span>`;
const tx = (en: string, zh: string) => bi({ en, zh });
const sign = (n: number) => n < 0 ? '−' : n > 0 ? '+' : '';
const tone = (n: number) => n < 0 ? 'down' : n > 0 ? 'up' : '';
const usd = (n: number) => `US$${n.toFixed(2)}`;
const pct = (n: number) => `${n.toFixed(1)}%`;
const minutes = (n: number) => `${+n.toFixed(1)}&nbsp;min`;
const signedPct = (n: number) => sign(+n.toFixed(1)) + pct(Math.abs(n));
const cell = (title: string, detail = '', style = '') =>
  `<td><b class="${style}">${title}</b>${detail ? `<small>${detail}</small>` : ''}</td>`;
const missing = () => cell(tx('Unavailable', '無資料'));

function amount(value: number, field: string) {
  if (!Number.isFinite(value) || value < 0) throw new Error(`Invalid ${field}`);
  return value;
}

// Keep full precision until display. Plan percentages do not share a denominator across plans.
function measures(run: Run, fee?: number) {
  const factor = run.adjustment ? amount(run.adjustment.factor, 'adjustment factor') : 1;
  if (!factor) throw new Error('Adjustment factor must be positive');
  const weekly = run.weeklyPct === null ? null : amount(run.weeklyPct, 'weeklyPct') * factor;
  const time = run.activeMinutes === null ? null : amount(run.activeMinutes, 'activeMinutes');
  const cost = weekly === null || fee === undefined ? null : weekly / 100 * amount(fee, 'monthlyUSD') * 12 / 52;
  return { weekly, time, cost };
}

function metric(a: number | null, b: number | null, kind: 'weekly' | 'time' | 'cost', samePlan: boolean) {
  if (a === null || b === null) return missing();
  const unit = { weekly: pct, time: minutes, cost: usd }[kind];
  const change = +(b - a).toFixed(kind === 'cost' ? 2 : 1);
  const relative = a > 0 ? signedPct((b - a) / a * 100) : '';
  const delta = sign(change) + unit(Math.abs(change));
  const timeDelta = relative ? `${delta} (${relative})` : delta;
  if (!samePlan) {
    return cell(`${unit(a)} vs ${unit(b)}`, kind === 'time' ? timeDelta : '', kind === 'weekly' ? '' : tone(change));
  }
  const pair = `${unit(a)} → ${unit(b)}`;
  if (kind === 'weekly') return relative ? cell(relative, pair, tone(b - a)) : cell(pair);
  return cell(kind === 'time' ? timeDelta : delta, pair, tone(change));
}

function impact(reductions: number[], annual: Comparison['annual'], notes: string[]) {
  if (!reductions.length) {
    if (annual) throw new Error('Annual impact needs at least one comparable pair marked project');
    return '';
  }
  const lo = Math.min(...reductions), hi = Math.max(...reductions);
  const range = (fmt: (r: number) => string) => fmt(lo) === fmt(hi) ? fmt(lo) : `${fmt(lo)}–${fmt(hi)}`;
  const savings = range(r => pct(r * 100));
  const cards: string[] = [];
  if (annual) {
    const { currency, spend, testingPct } = annual;
    if (amount(testingPct, 'testingPct') > 100) throw new Error('testingPct must be at most 100');
    const budget = amount(spend, 'annual spend') * testingPct / 100;
    const money = new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 });
    const estimate = new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumSignificantDigits: 2 });
    cards.push(`<div>${tx('Potential annual savings', '全年可省成本')}<b>${range(r => estimate.format(budget * r))}</b>
      <small>${tx('Annual testing spend', '全年測試費用')} ${money.format(budget)} × ${savings}</small></div>`);
    notes.push(tx(`Testing accounts for ${testingPct}% of an assumed ${money.format(spend)} annual AI budget. Fixed fees may stay the same.`,
      `假設每年 AI 預算為 ${money.format(spend)}，其中 ${testingPct}% 用於測試。固定月費可能不變。`));
  }
  const capacity = (r: number) => 1 / (1 - r);
  cards.push(`<div>${tx('Test volume at the same usage', '同樣用量可執行的測試量')}<b>${range(r => capacity(r).toFixed(1) + '×')}</b>
    <small>${range(r => '+' + pct((capacity(r) - 1) * 100))} ${tx('more rounds', '額外測試輪次')}</small></div>`);
  notes.push(tx(`If these reductions hold across tests, volume scales by 1 ÷ (1 − reduction). Choose savings or extra runs.`,
    '若所有測試達到相同降幅，測試量倍數為 1 ÷（1 − 降幅）。節省成本與增加測試量是兩種替代情境。'));
  return `<section><h2>${annual ? tx('Annual impact (estimate)', '全年效益（估算）') : tx('Capacity estimate', '測試量估算')}</h2>
    <div class="impact">${cards.join('')}</div></section>`;
}

export function comparisonPage(data: Comparison) {
  if (!data.comparisons.length || !data.methods.length || !data.scope.length) throw new Error('Provide scope, comparisons and methods');
  const used = new Set<string>(), plans = new Set<string>(), notes = new Set<string>();
  const groups = new Map<string, string[]>(), reductions: number[] = [];
  for (const pair of data.comparisons) {
    if (pair.before === pair.after) throw new Error('Choose two different runs');
    const [a, b] = [pair.before, pair.after].map(id => {
      if (!Object.hasOwn(data.runs, id)) throw new Error(`Unknown run: ${id}`);
      const run = data.runs[id];
      if (typeof run.plan !== 'string' || !run.plan.trim()) throw new Error(`Missing plan for ${id}`);
      used.add(id);
      plans.add(run.plan);
      const m = measures(run, data.monthlyUSD?.[run.plan]);
      if (run.adjustment && m.weekly !== null) {
        notes.add(`${bi(run.adjustment.reason)} ${run.weeklyPct!.toFixed(2)}% × ${run.adjustment.factor} ≈ ${pct(m.weekly)}`);
      }
      return { ...m, plan: run.plan };
    });
    const same = a.plan === b.plan;
    if (pair.project) {
      if (!same || a.weekly === null || b.weekly === null || b.weekly <= 0 || b.weekly >= a.weekly)
        throw new Error('Project only a verified same-plan reduction with positive estimates');
      reductions.push(1 - b.weekly / a.weekly);
    }
    const rows = groups.get(pair.workflow) ?? [];
    rows.push(`<tr><th scope="row">${esc(pair.workflow)}<small>${bi(pair.label)}</small></th>
      ${metric(a.weekly, b.weekly, 'weekly', same)}${metric(a.time, b.time, 'time', same)}${metric(a.cost, b.cost, 'cost', same)}</tr>`);
    groups.set(pair.workflow, rows);
  }
  notes.add(tx('Weekly figures use unrounded Progress estimates for each run. Plan limits differ.',
    '每週用量採用進度頁各輪未四捨五入的估計值。不同方案的額度各自計算。'));
  const fees = [...plans].filter(p => data.monthlyUSD?.[p] !== undefined).map(p => `${esc(p)} ${usd(data.monthlyUSD![p])}`);
  if (fees.length) notes.add(tx('Cost per round ≈ weekly share × monthly fee × 12 ÷ 52.', '每輪成本 ≈ 每週用量占比 × 月費 × 12 ÷ 52。') + ' ' + fees.join(' / '));
  if (fees.length < plans.size) notes.add(tx('Cost requires a monthly fee for each plan.', '估算成本需要各方案月費。'));
  const footnotes = [...notes];
  const annual = impact(reductions, data.annual, footnotes);
  const fields: Record<string, string> = {
    TITLE: esc(data.headline.en), SCOPE: data.scope.map(s => `<span><span class="fact">${esc(s)}</span></span>`).join(''),
    HEADLINE: bi(data.headline), SUMMARY: bi(data.summary),
    ROWS: [...groups.values()].flat().join('\n'),
    METHODS: data.methods.map(m => `<li><strong>${bi(m.name)}</strong><small>${bi(m.detail)}</small></li>`).join('\n'),
    IMPACT: annual, NOTES: [...footnotes, ...(data.notes ?? []).map(bi)].map(n => `<li>${n}</li>`).join('\n'),
    COUNT: tx(`${used.size} runs`, `${used.size} 輪測試`), PERIOD: esc(data.period),
  };
  return readFileSync(join(import.meta.dirname, 'comparison-page.tpl'), 'utf8')
    .replace('/*__SHARED_CSS__*/', sharedCss).replace(/__([A-Z]+)__/g, (_, key) => fields[key]);
}

if (import.meta.main) {
  const [input, output, extra] = process.argv.slice(2);
  if (!input?.endsWith('.json') || !output?.endsWith('.html') || extra)
    throw new Error('Usage: node scripts/comparison-page.ts <comparison.json> <report.html>');
  writeFileSync(output, comparisonPage(JSON.parse(readFileSync(input, 'utf8'))));
}
