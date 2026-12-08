// The AT reference of a product on one platform: what the team's existing automated tests already do, read from a
// checkout of their AT repo, so a conversion (at-conversion skill) reuses the walks and locators that already run
// instead of guessing them. One reference per product and platform, and inside it one slice per feature.
// Kept in library/<product>/profile/at/<platform>/ (the product's own; the skills stay product-neutral):
//   suite.json      generated: where it was read from (repo, commit, date) and every test: file, function, whether
//                   pytest collects it, the known-issue reason in its name, and its steps in order, each with the
//                   helper calls it makes (method, locator strategy, value, scroll container)
//   locators.md     generated: every locator the suite uses, most used first, with the step labels it serves and the
//                   scroll container it sits in: the catalogue a new test picks from
//   features.json   kept by hand (never overwritten): feature → the tests that are its reference, where the words of
//                   the feature's name do not find them ("tests", "words"), or find a look-alike ("not")
// Nothing but those digests is copied: no test file, no test data, no credential (the AT repo keeps accounts and report
// tokens in its own files; this script reads only pytest/tests/*.py step labels and helper calls).
// Usage:
//   node scripts/at-reference.ts <product> <platform> harvest <AT checkout>   read the checkout, write suite.json + locators.md
//   node scripts/at-reference.ts <product> <platform> status                 what is stored and from which commit
//   node scripts/at-reference.ts <product>/<feature> <platform> [--words "a,b"] [--limit N] [--full]
//                                                                             the feature's slice: the tests that walk
//                                                                             it, their steps and locators
//   node scripts/at-reference.ts <product> <platform> locator <text>          where a locator value is used
// The layout read is the recorder suite's (one flat test function per file under pytest/tests/, `with step(...)` blocks,
// `actions.<helper>(AppiumBy.X, 'value', …)` calls); a product's layout is named in product.json › at.<platform>[].framework.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { LIBRARY, PLATFORMS, ROOT, arg } from './lib/library.ts';
import { productJson, products } from './lib/profile.ts';

type Call = { m: string; by?: string; v?: string; in?: string };
type StepRec = { label: string; calls: Call[] };
type TestRec = { file: string; fn: string; seq: string; collected: boolean; reason?: string; recorded?: string; steps: StepRec[] };
type Suite = { repo: string; commit: string; read: string; framework: string; tests: TestRec[] };

const BY: Record<string, string> = { ACCESSIBILITY_ID: 'aid', NAME: 'name', XPATH: 'xpath', IOS_CLASS_CHAIN: 'chain', IOS_PREDICATE: 'predicate', CLASS_NAME: 'class', ID: 'id' };
const argv = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && !['--words', '--limit'].includes(all[i - 1]));
const [id, platform, cmd, target] = argv;
const fail = (m: string): never => { console.error(m); process.exit(1); };
const product = (id ?? '').split('/')[0], feature = (id ?? '').split('/').slice(1).join('/');
if (!product || !products().includes(product) || !PLATFORMS.includes(platform ?? ''))
  fail('Usage: node scripts/at-reference.ts <product>[/<feature>] <platform> [harvest <AT checkout> | status | locator <text>] [--words "a,b"] [--limit N] [--full]');
const DIR = join(LIBRARY, product, 'profile', 'at', platform), SUITE = join(DIR, 'suite.json'), FEATURES = join(DIR, 'features.json');
const rel = (p: string) => relative(ROOT, p);
const suite = (): Suite => existsSync(SUITE) ? JSON.parse(readFileSync(SUITE, 'utf8')) : fail(`No AT reference for ${product} ${platform} yet (${rel(SUITE)}): node scripts/at-reference.ts ${product} ${platform} harvest <AT checkout>`);

/** A Python string literal starting at text[i] (a quote): its value and the index after it. */
function literal(text: string, i: number): { value: string; end: number } {
  const q = text[i]; let j = i + 1, out = '';
  for (; j < text.length && text[j] !== q; j++) { if (text[j] === '\\' && j + 1 < text.length) { j++; out += text[j] === 'n' ? '\n' : text[j]; } else out += text[j]; }
  return { value: out, end: j + 1 };
}
/** The text of a call's arguments from the index after its opening parenthesis to the matching close. */
function argsFrom(text: string, i: number): string {
  let depth = 1, j = i;
  for (; j < text.length && depth; j++) {
    const c = text[j];
    if (c === '"' || c === "'") { j = literal(text, j).end - 1; continue; }
    if (c === '(') depth++; else if (c === ')') depth--;
  }
  return text.slice(i, j - 1);
}
/** The locators of one helper call: the first `AppiumBy.X, '…'` pair is its target, a `container_by=` pair its scroll container. */
function callOf(method: string, args: string): Call {
  const call: Call = { m: method };
  for (const m of args.matchAll(/(container_by\s*=\s*|scroll_by\s*=\s*)?AppiumBy\.([A-Z_]+)\s*,\s*(?:container_value\s*=\s*)?(?=['"])/g)) {
    const { value } = literal(args, m.index! + m[0].length), by = BY[m[2]] ?? m[2].toLowerCase();
    if (m[1]) call.in = `${by}=${value}`; else if (call.by === undefined) { call.by = by; call.v = value; }
    else if (method === 'scroll_until' && !call.in) { call.in = `${call.by}=${call.v}`; call.by = by; call.v = value; }   // scroll_until(container…, target…)
  }
  return call;
}
function readTest(path: string): TestRec {
  const text = readFileSync(path, 'utf8'), file = basename(path), stem = file.replace(/\.py$/, '');
  const fn = /^def (test_\w+)\(/m.exec(text)?.[1] ?? '';
  // the reason a case is known to fail is part of the file name: everything from its need… / should… segment on
  const parts = stem.split('_'), at = parts.findIndex(p => /^(need|should)/i.test(p));
  const steps: StepRec[] = []; let current: StepRec = { label: '(before the first step)', calls: [] };
  const marks = [...text.matchAll(/with step\(\s*[fFrR]?(?=['"])|\bactions\.(\w+)\(/g)];   // a label may be an f-string
  for (const m of marks) {
    if (m[1] === undefined) { const lit = literal(text, m.index! + m[0].length); if (current.calls.length || current.label !== '(before the first step)') steps.push(current); current = { label: lit.value, calls: [] }; }
    else current.calls.push(callOf(m[1], argsFrom(text, m.index! + m[0].length)));
  }
  if (current.calls.length || steps.length) steps.push(current);
  return { file, fn, seq: /^(?:defeature_)?test_(\d+(?:_\d)?)_/.exec(file)?.[1] ?? '', collected: file.startsWith('test_'), ...(at > 0 ? { reason: parts.slice(at).join('_') } : {}),
    ...(/_(\d{8}_\d{6})/.exec(stem) ? { recorded: /_(\d{8}_\d{6})/.exec(stem)![1] } : {}), steps: steps.filter(s => s.label !== '(before the first step)' || s.calls.length) };
}
const loc = (c: Call) => c.by ? `${c.by}=${c.v}` : '';
const short = (t: string, n = 110) => t.length > n ? `${t.slice(0, n - 1)}…` : t;
const nameOf = (t: TestRec) => t.file.replace(/\.py$/, '').replace(/^(defeature_)?test_/, '$1');

function locatorsPage(s: Suite): string {
  const all = new Map<string, { n: number; tests: Set<string>; methods: Set<string>; labels: Set<string>; inside: Set<string> }>();
  for (const t of s.tests) for (const st of t.steps) for (const c of st.calls) {
    const k = loc(c); if (!k) continue;
    const e = all.get(k) ?? all.set(k, { n: 0, tests: new Set(), methods: new Set(), labels: new Set(), inside: new Set() }).get(k)!;
    e.n++; e.tests.add(t.file); e.methods.add(c.m); if (e.labels.size < 2 && !st.label.includes(c.v ?? '\0')) e.labels.add(short(st.label, 60)); if (c.in && e.inside.size < 2) e.inside.add(short(c.in, 70));
  }
  const rows = [...all].sort((a, b) => b[1].tests.size - a[1].tests.size || b[1].n - a[1].n);
  const stable = rows.filter(([k]) => /^(aid|name|id)=/.test(k)), other = rows.filter(([k]) => !/^(aid|name|id)=/.test(k));
  const cell = (t: string) => t.replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const table = (list: typeof rows) => ['| Locator | Tests | Uses | Inside (scroll container) | Step labels it serves |', '|---|---:|---:|---|---|',
    ...list.map(([k, e]) => `| \`${cell(short(k, 150))}\` | ${e.tests.size} | ${e.n} | ${[...e.inside].map(x => `\`${cell(x)}\``).join(' ')} | ${cell([...e.labels].join(' · '))} |`)];
  return [`# AT locators: ${productJson(product)?.name ?? product} ${platform}`, '',
    `Generated by \`node scripts/at-reference.ts ${product} ${platform} harvest\` from ${s.repo} @ ${s.commit} (read ${s.read}); do not edit.`,
    `Every locator the suite's ${s.tests.length} tests use. A locator here has run on the AT phone; one that several tests share is the`,
    'safest to reuse. Strategy prefixes: `aid` accessibility id, `name`, `xpath`, `chain` iOS class chain, `predicate`, `class`.', '',
    `## Accessibility ids and names (${stable.length})`, '', ...table(stable), '',
    `## XPath, class chain and other structural locators used by two or more tests (${other.filter(([, e]) => e.tests.size > 1).length} of ${other.length})`, '',
    'Structural locators break when the screen is rearranged: reuse one only where the suite has no id for the element.', '',
    ...table(other.filter(([, e]) => e.tests.size > 1)), ''].join('\n');
}

switch (cmd) {
  case 'harvest': {
    const tests = target && join(target, 'pytest', 'tests');
    if (!tests || !existsSync(tests)) fail('harvest <AT checkout>: the folder of the AT repo (it holds pytest/tests/test_*.py).');
    const git = (...a: string[]) => { try { return execFileSync('git', ['-C', target, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
    const repo = basename(git('remote', 'get-url', 'origin').replace(/\.git$/, '')) || basename(target);
    const s: Suite = { repo, commit: git('rev-parse', '--short', 'HEAD') || 'unknown', read: new Date().toISOString().slice(0, 10), framework: 'recorder',
      tests: readdirSync(tests!).filter(f => /^(defeature_)?test_.*\.py$/.test(f)).sort().map(f => readTest(join(tests!, f))).filter(t => t.fn) };
    mkdirSync(DIR, { recursive: true });
    writeFileSync(SUITE, JSON.stringify(s) + '\n'); writeFileSync(join(DIR, 'locators.md'), locatorsPage(s));
    if (!existsSync(FEATURES)) writeFileSync(FEATURES, JSON.stringify({ _note: 'Feature → the AT tests that are its reference, where the words of the feature\'s name do not find them (kept by hand; at-reference.ts never overwrites it). "words": extra search words; "tests": file names, tried first.' }, null, 2) + '\n');
    const calls = s.tests.reduce((n, t) => n + t.steps.reduce((k, st) => k + st.calls.length, 0), 0);
    console.log(`${s.repo} @ ${s.commit}: ${s.tests.length} tests (${s.tests.filter(t => !t.collected).length} not collected, ${s.tests.filter(t => t.reason).length} with a known-issue reason), ${calls} helper calls → ${rel(SUITE)}, ${rel(join(DIR, 'locators.md'))}`);
    break;
  }
  case 'status': {
    const s = suite(); console.log(`${product} ${platform}: ${s.tests.length} tests from ${s.repo} @ ${s.commit}, read ${s.read} (${rel(DIR)}/)`);
    const methods = new Map<string, number>(); for (const t of s.tests) for (const st of t.steps) for (const c of st.calls) methods.set(c.m, (methods.get(c.m) ?? 0) + 1);
    console.log(`  helpers used: ${[...methods].sort((a, b) => b[1] - a[1]).map(([m, n]) => `${m} ${n}`).join(', ')}`);
    const reasons = new Map<string, number>(); for (const t of s.tests) if (t.reason) reasons.set(t.reason.replace(/_o$/, ''), (reasons.get(t.reason.replace(/_o$/, '')) ?? 0) + 1);
    console.log(`  known-issue reasons in file names: ${[...reasons].map(([r, n]) => `${r} ${n}`).join(', ') || 'none'}`);
    break;
  }
  case 'locator': {
    const s = suite(), want = (target ?? '').toLowerCase(); if (!want) fail('locator <text>');
    for (const t of s.tests) for (const st of t.steps) for (const c of st.calls) if (loc(c).toLowerCase().includes(want)) console.log(`${nameOf(t)} · ${short(st.label, 70)} · ${c.m}(${short(loc(c), 120)})${c.in ? ` in ${short(c.in, 80)}` : ''}`);
    break;
  }
  case undefined: {
    if (!feature) fail(`Name the feature: node scripts/at-reference.ts ${product}/<feature> ${platform}`);
    const s = suite(), map = (existsSync(FEATURES) ? JSON.parse(readFileSync(FEATURES, 'utf8')) : {})[feature] as { tests?: string[]; words?: string[]; not?: string[] } | undefined;
    const STOP = new Set(['ai', 'the', 'and', 'for', 'ux', 'phase2', 'custom', 'info', 'new', 'no', 'my', 'list', 'image', 'ref']);
    const words = [...new Set([...(arg('words') ?? '').split(',').map(w => w.trim().toLowerCase()).filter(Boolean), ...(map?.words ?? []).map(w => w.toLowerCase()),
      ...feature.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 1 && !STOP.has(w))])];
    const phrase = feature.toLowerCase().replace(/[^a-z0-9]+/g, ' ');
    const scored = s.tests.map(t => {
      const name = nameOf(t).toLowerCase().replace(/[^a-z0-9]+/g, ' '), labels = t.steps.map(st => st.label).join(' \n ').toLowerCase(), values = t.steps.flatMap(st => st.calls.map(c => c.v ?? '')).join(' \n ').toLowerCase();
      let score = map?.tests?.some(f => t.file.startsWith(f.replace(/\.py$/, ''))) ? 100 : 0;
      if (name.replace(/ /g, '').includes(phrase.replace(/ /g, ''))) score += 20;
      for (const w of words) { if (name.split(' ').includes(w) || name.replace(/ /g, '').includes(w.replace(/ /g, ''))) score += 6; if (labels.includes(w)) score += 2; if (values.includes(w)) score += 1; }
      return { t, score };
    }).filter(x => !(map?.not ?? []).some(n => x.t.file.toLowerCase().includes(n.toLowerCase())))   // look-alike tests of another feature
      .filter(x => x.score >= (words.length > 1 ? 7 : 6)).sort((a, b) => b.score - a.score || a.t.file.localeCompare(b.t.file));
    const limit = +(arg('limit') ?? 6), full = process.argv.includes('--full');
    console.log(`# AT reference: ${id} ${platform} (${s.repo} @ ${s.commit}, read ${s.read})`);
    console.log(`Search words: ${words.join(', ') || '(none)'}${map?.tests?.length ? ` · tests named in features.json: ${map.tests.join(', ')}` : ''}`);
    if (!scored.length) { console.log(`\nNo test of the suite walks this feature by name or step label. Its entry and screens are new to AT: take every locator from the run's record, and read ${rel(join(DIR, 'locators.md'))} for the shared screens (launcher, photo picker, editor bars). When a test does cover it under another name, add it to ${rel(FEATURES)}.`); break; }
    console.log(`${scored.length} test(s) match; the best ${Math.min(limit, scored.length)} below${scored.length > limit ? ` (the rest: ${scored.slice(limit).map(x => nameOf(x.t)).join(', ')})` : ''}.\n`);
    for (const { t } of scored.slice(0, limit)) {
      console.log(`## ${t.file}${t.collected ? '' : '  (not collected: defeature)'}${t.reason ? `  · known issue: ${t.reason}` : ''}`);
      for (const st of t.steps) {
        console.log(`- ${short(st.label, 100)}`);
        for (const c of full ? st.calls : st.calls.slice(0, 4)) console.log(`    ${c.m}(${short(loc(c), full ? 400 : 120)})${c.in ? `  in ${short(c.in, full ? 400 : 60)}` : ''}`);
        if (!full && st.calls.length > 4) console.log(`    … ${st.calls.length - 4} more call(s) (--full)`);
      }
      console.log('');
    }
    break;
  }
  default: fail(`Unknown command ${cmd}`);
}
