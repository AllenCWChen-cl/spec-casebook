// QA Report (QR) for a Testing Request: turns a verification run's verdicts into the exact text of an IF3 Standard
// Report and a review page, and uploads each bug's evidence to that eBug (`upload`); the form itself is the qa-report
// skill's browser step.
//
//   node scripts/qa-report.ts check  <qr-draft.json>   validate the draft (exit 1 on errors)
//   node scripts/qa-report.ts text   <qr-draft.json>   print every form field exactly as it will be filled
//   node scripts/qa-report.ts pack   <qr-draft.json>   build <TR>_<version>_evidence.zip next to the draft (old drafts
//                                                      with "attachToBugs": false only; per-bug evidence needs no ZIP)
//   node scripts/qa-report.ts render <qr-draft.json>   write qr-review.html next to the draft
//   node scripts/qa-report.ts upload <qr-draft.json> [--send]
//                                                      attach each OK / Fail row's images and logs to its own eBug
//                                                      (ebug-tr-filer's `ecl_if3.py upload`, public code endpoint); a dry
//                                                      run unless --send; records what is on each page in `uploaded`
//
// Image and log paths in the draft are relative to the draft's folder.
// Evidence on each eBug (user, 2026-11-05, REQ-099/101): each row's files are uploaded to its own eBug before Create
// and its Reason names them like a description (`{file.png}`); no ZIP goes on the QR. `"attachToBugs": false` keeps
// the old ZIP format for drafts filed before (QR261103-0042, QR261105-0035). Uploads cannot be removed,
// so names must be the build's and the bug's (`<version.build>_<BugCode>_…`) and the review page shows them first.
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, basename, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { PYTHON } from './lib/python.ts';
import { productByEcl } from './lib/profile.ts';

// Only OK and Fail go on a QR; a bug not fully verified is Hold: left off the report and left alone (user, 2026-11-03).
type Result = 'OK' | 'Fail' | 'Hold';
type Row = {
  bug: string; title: string; creator?: string; severity?: string; result: Result;
  summary: string;             // one line for the Details list
  observed?: string;           // Fail: what the build does (one or two sentences)
  expected?: string;           // Fail: what the eBug expects
  observedZh?: string; expectedZh?: string; // phd-a Fail: the 摘要 line under Result / Expected Result
  device?: string;             // the phone this bug was verified on, when the QR covers several (else env.device)
  note?: string;               // OK: optional qualifier (e.g. the scenario can no longer be triggered); Hold: why
  reason?: string;             // full override of the generated Reason (avoid; it skips the format)
  images: string[]; logs?: string[];   // phd-a: may be empty (text only)
};
type Draft = {
  tr: string; product: string; tester: string; template: string; testingDate: string;
  version: string; build: string; buildDay: string; os: string; osLanguage?: string;
  shortDescription?: string; testResult?: string;
  env: { device: string; server: string; account: string; testedBy: string; install: string; scope: string };
  observations?: string[];
  rows: Row[];
  // url: the ECL download link the QR form's upload section gives the ZIP (filled after the upload, before Create)
  evidence?: { file: string; sha256: string; files: number; url?: string };
  attachToBugs?: boolean;              // default true (REQ-101): files go on each eBug; false = old ZIP drafts
  textOnly?: boolean;                  // text only (user, 2026-11-13): no files go anywhere, Reasons name none
  // The PhotoDirector Android team's QR (user, 2026-11-13, template QR261102-0081): Short Description = the TR's,
  // Details = the Test Result line, Reason `Verified OK with <build> build.` + one sentence + `Risk test: n/a`, text only.
  style?: 'phd-a';
  uploaded?: Record<string, string[]>; // BugCode → file names `upload --send` confirmed on its page
};

const RESULTS: Result[] = ['OK', 'Fail', 'Hold'];
const FOLDER: Record<Result, string> = { OK: 'OK', Fail: 'Fail', Hold: '' };

const load = (p: string): Draft => JSON.parse(readFileSync(p, 'utf8'));
const full = (d: Draft) => `${d.version}.${d.build}`;
// a row's own device (several phones in one QR, user 2026-12-02) else the report's
const on = (d: Draft, r?: Row) => `with build (v${full(d)}) on ${r?.device ?? d.env.device}`;
const filed = (d: Draft) => d.rows.filter(r => r.result !== 'Hold');
const count = (d: Draft, r: Result) => d.rows.filter(x => x.result === r).length;
const perBug = (d: Draft) => d.attachToBugs !== false;
const rowFiles = (r: Row) => [...(r.images ?? []), ...(r.logs ?? [])];
const MAX_UPLOAD = 5 * 1024 * 1024;

export function testResult(d: Draft): string {
  if (d.testResult) return d.testResult;
  const parts = [`OK=${count(d, 'OK')}`, `Fail=${count(d, 'Fail')}`];
  if (d.style === 'phd-a') return `PHD-A - Bug verification [${parts.join(', ')}]`;
  // the product's prefix (library/<product>/product.json › <platform>.qr_prefix, else short_prefix)
  const set = productByEcl(d.product)?.settings;
  const prefix = set?.qr_prefix ?? set?.short_prefix ?? (d.product.includes('iOS') ? 'PDR-i' : 'PDR-A');
  return `${prefix} - Bug verification [${parts.join(', ')}]`;
}

export function shortDescription(d: Draft): string {
  return d.shortDescription ?? `${full(d)} - Bug verify report (${d.tester})`;
}

export function reason(d: Draft, r: Row): string {
  if (r.reason) return r.reason;
  if (d.style === 'phd-a') return r.result === 'OK'
    ? `Verified OK with ${d.build} build.
${r.summary}
Risk test: n/a`
    : `Verified Fail with ${d.build} build.

Result:
${r.observed}
摘要：${r.observedZh}

Expected Result:
${r.expected}
摘要：${r.expectedZh}

Risk test: n/a`;
  // Text only (user, 2026-11-13): the Reason names no files.
  if (d.textOnly) return r.result === 'OK' ? [`Verified OK ${on(d, r)}`, ...(r.note ? [`Note: ${r.note}`] : [])].join('\n')
    : `Verify Fail ${on(d, r)}\n\nResult:\n${r.observed}\n\nExpected Result:\n${r.expected}`;
  const named = `Evidence: ${rowFiles(r).map(f => `{${basename(f)}}`).join(' ')}`;
  const ev = perBug(d) ? named
    : `Evidence: ${d.evidence?.url ?? '{{ZIP_URL}}'}\nFolder: ${FOLDER[r.result]}/${r.bug}/ (unzip and open index.html)`;
  if (r.result === 'OK') return [`Verified OK ${on(d, r)}`, ...(r.note ? [`Note: ${r.note}`] : []),
    ...(perBug(d) ? [named] : [])].join('\n');
  return `Verify Fail ${on(d, r)}\n\nResult:\n${r.observed}\n\nExpected Result:\n${r.expected}\n\n${ev}`;
}

export function details(d: Draft): string {
  if (d.style === 'phd-a') return testResult(d);
  const L = 'abcdefghijklmnopqrstuvwxyz';
  const blocks: string[] = [];
  const add = (s: string) => blocks.push(`${L[blocks.length]}. ${s}`);
  add(`Device: ${d.env.device}`);
  add(`Build: ${full(d)} (${d.tr}), ${d.env.install}`);
  add(`Server: ${d.env.server}`);
  add(`Account: ${d.env.account}`);
  add(`Tested by: ${d.env.testedBy}`);
  add(`Scope: ${d.env.scope}`);
  for (const [res, label] of [['OK', 'OK'], ['Fail', 'FAIL']] as [Result, string][]) {
    const rows = d.rows.filter(r => r.result === res);
    const k = L[blocks.length];
    add(`${label} (${rows.length})` + rows.map((r, i) => `\n${k}${i + 1}. ${r.bug} - ${r.summary}`).join(''));
  }
  if (d.observations?.length) {
    const k = L[blocks.length];
    add(`Other observations, not filed (${d.observations.length})` + d.observations.map((o, i) => `\n${k}${i + 1}. ${o}`).join(''));
  }
  if (d.textOnly) { /* text only: no evidence line */ }
  else if (perBug(d)) add('Evidence: screenshots and logs are attached to each eBug and named in its Reason.');
  else add(`Evidence: ${d.evidence?.url ?? '{{ZIP_URL}}'}\nOne folder per eBug under OK/ and Fail/; unzip and open index.html.`);
  return blocks.join('\n\n');
}

export function check(d: Draft, base: string): string[] {
  const e: string[] = [];
  for (const k of ['tr', 'product', 'tester', 'template', 'testingDate', 'version', 'build', ...(d.style === 'phd-a' ? [] : ['buildDay', 'os'])] as (keyof Draft)[])
    if (!d[k]) e.push(`missing ${k}`);
  if (d.style === 'phd-a' && !d.shortDescription) e.push('phd-a: shortDescription must be the TR Short Description');
  if (d.style === 'phd-a' && !d.textOnly) e.push('phd-a QRs are text only ("textOnly": true)');
  if (!/^TR\d{6}-\d{4}$/.test(d.tr ?? '')) e.push(`TR code looks wrong: ${d.tr}`);
  // The Account line names the phone's signed-in account as the app's menu shows it (user, 2026-11-05, REQ-100), or
  // says the app is not signed in, with its tier, when the bugs need no account (user, 2026-11-13).
  if (perBug(d) && d.style !== 'phd-a' && !/[^\s@]+@[^\s@]+\.[a-z]+|^Not signed in \(.+\)$/i.test(d.env?.account ?? '')) e.push('env.account must name the signed-in account (read it from the app menu), or read "Not signed in (<tier>)"');
  const seen = new Set<string>();
  for (const r of d.rows) {
    const w = (m: string) => e.push(`${r.bug}: ${m}`);
    if (seen.has(r.bug)) w('listed twice'); seen.add(r.bug);
    if (!RESULTS.includes(r.result)) w(`result must be one of ${RESULTS.join(', ')}`);
    if (!r.summary) w('no summary line');
    if (r.result === 'Fail' && !(r.reason || (r.observed && r.expected))) w('Fail needs observed and expected');
    if (d.style === 'phd-a' && r.result === 'Fail' && !r.reason && !(r.observedZh && r.expectedZh)) w('phd-a Fail needs observedZh and expectedZh (摘要)');
    if (d.style === 'phd-a' && r.result === 'OK' && !/[.。]$/.test(r.summary ?? '')) w('phd-a: summary is the Reason sentence; end it with a full stop');
    if (r.result === 'Hold' && !r.note) w('Hold needs a note saying what is left to verify');
    if (r.result !== 'Hold' && d.style !== 'phd-a' && !r.images?.length) w('no evidence image');
    for (const f of rowFiles(r)) if (!existsSync(join(base, f))) w(`file not found: ${f}`);
    if (perBug(d) && !d.textOnly && r.result !== 'Hold') {
      const names = rowFiles(r).map(f => basename(f));
      for (const n of names) if (!n.startsWith(`${full(d)}_${r.bug}`)) w(`file to upload must be named ${full(d)}_${r.bug}_…: ${n}`);
      if (new Set(names).size !== names.length) w('two files with the same name');
      for (const f of rowFiles(r)) if (existsSync(join(base, f)) && readFileSync(join(base, f)).length > MAX_UPLOAD) w(`over 5 MB: ${f}`);
    }
    const text = reason(d, r);
    // ECL turns "name.zip" into a broken link and must never see local paths.
    if (/\.zip\b/i.test(text.replace(/https:\/\/\S+/g, ''))) w('Reason names a .zip file; ECL links it as a domain (use the download link)');
    if (/\/Users\/|[A-Z]:\\|screenshots\//.test(text)) w('Reason holds a local path');
    for (const line of [r.observed, r.expected]) if (line && line.length > 240) w('observed / expected over 240 characters; shorten');
  }
  if (!filed(d).length) e.push('no rows to report');
  if (d.evidence?.url && !/^https:\/\/ecl\.cyberlink\.com\/IF3\/Data\/Download\?o=/.test(d.evidence.url)) e.push(`evidence url is not an ECL download link: ${d.evidence.url}`);
  return e;
}

function printText(d: Draft) {
  const out = [
    ['Template', d.template], ['Short Description', shortDescription(d)], ['Test Result', testResult(d)],
    ['Testing Date', d.testingDate],
    // phd-a: the team template leaves Product Version, Build Day, Build No., OS and OS Language empty
    ...(d.style === 'phd-a' ? [] : [['Product Version', d.version], ['Build Day', d.buildDay], ['Build No.', d.build],
      ['Operation System', d.os], ...(d.osLanguage ? [['OS Language', d.osLanguage]] : [])]),
    ['Test Result Details', details(d)],
  ];
  if (!perBug(d) && !d.evidence?.url) console.log('!!! {{ZIP_URL}} unresolved: upload the ZIP in the form first and put its link in evidence.url\n');
  const missing = perBug(d) && !d.textOnly ? filed(d).filter(r => rowFiles(r).some(f => !d.uploaded?.[r.bug]?.includes(basename(f)))) : [];
  if (missing.length) console.log(`!!! not on their eBugs yet (run upload --send before Create): ${missing.map(r => r.bug).join(', ')}\n`);
  for (const [k, v] of out) console.log(`=== ${k}\n${v}\n`);
  for (const r of filed(d)) console.log(`=== ${r.bug}  [${r.result}]\n${reason(d, r)}\n`);
  const held = d.rows.filter(r => r.result === 'Hold');
  if (held.length) console.log(`=== Held, left unchanged on the form: ${held.map(r => r.bug).join(', ')}`);
}

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const sha = (p: string) => createHash('sha256').update(readFileSync(p)).digest('hex');

function pack(d: Draft, draftPath: string) {
  if (perBug(d)) { console.error('No ZIP for per-bug evidence (REQ-101): the files go on each eBug with `upload`.'); process.exit(1); }
  const base = dirname(draftPath);
  const name = `${d.tr}_${full(d)}_evidence`;
  const stage = join(base, '.qr-pack', name);
  rmSync(join(base, '.qr-pack'), { recursive: true, force: true });
  const manifest: { bug: string; result: Result; file: string; sha256: string }[] = [];
  for (const r of filed(d)) {
    const dir = join(stage, FOLDER[r.result], r.bug);
    mkdirSync(dir, { recursive: true });
    for (const f of [...r.images, ...(r.logs ?? [])]) {
      copyFileSync(join(base, f), join(dir, basename(f)));
      manifest.push({ bug: r.bug, result: r.result, file: `${FOLDER[r.result]}/${r.bug}/${basename(f)}`, sha256: sha(join(base, f)) });
    }
  }
  const cards = filed(d).map(r => `<section id="${r.bug}"><h2>${r.bug} <span class="${r.result}">${r.result}</span></h2><p>${esc(r.title)}</p>
<pre>${esc(reason(d, r))}</pre>${manifest.filter(m => m.bug === r.bug).map(m => /\.(png|jpe?g)$/i.test(m.file)
    ? `<figure><img src="${m.file}" alt="${esc(basename(m.file))}" loading="lazy"><figcaption>${esc(basename(m.file))}</figcaption></figure>`
    : `<p><a href="${m.file}">${esc(basename(m.file))}</a></p>`).join('')}</section>`).join('\n');
  writeFileSync(join(stage, 'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${d.tr} evidence</title><style>body{font:var(--fs-md, 15px) system-ui;margin:16px;max-width:1100px}nav a{margin-right:10px}section{border-top:1px solid #ccc;padding:8px 0}
img{max-height:520px;max-width:100%;border:1px solid #ddd}figure{display:inline-block;margin:6px}pre{white-space:pre-wrap;background:#f4f4f4;padding:8px}
.OK{color:#17803d}.Fail{color:#c62828}</style>
<h1>${d.tr} · ${full(d)} · ${esc(d.env.device)}</h1><nav>${filed(d).map(r => `<a href="#${r.bug}">${r.bug}</a>`).join('')}</nav>\n${cards}`);
  writeFileSync(join(stage, 'manifest.json'), JSON.stringify({ tr: d.tr, build: full(d), files: manifest }, null, 2));
  const zip = join(base, `${name}.zip`);
  rmSync(zip, { force: true });
  execFileSync('zip', ['-qrX', zip, '.'], { cwd: stage });
  rmSync(join(base, '.qr-pack'), { recursive: true, force: true });
  d.evidence = { file: basename(zip), sha256: sha(zip), files: manifest.length };
  writeFileSync(draftPath, JSON.stringify(d, null, 2) + '\n');
  console.log(`${zip}\n${manifest.length} files · sha256 ${d.evidence.sha256}`);
}

// One `ecl_if3.py upload` per row: it skips names already on the page and reads the page's list back after sending.
function upload(d: Draft, draftPath: string, send: boolean) {
  const base = dirname(draftPath);
  const errs = check(d, base);
  if (!perBug(d)) errs.push('this draft uses the old ZIP format ("attachToBugs": false)');
  if (d.textOnly) errs.push('this draft is text only ("textOnly": true): nothing to upload');
  if (errs.length) { console.error(errs.map(x => `✗ ${x}`).join('\n')); process.exit(1); }
  const script = join(import.meta.dirname, '..', '.claude', 'skills', 'ebug-tr-filer', 'scripts', 'ecl_if3.py');
  let failed = 0;
  for (const r of filed(d)) {
    console.log(`--- ${r.bug} [${r.result}]`);
    try {
      process.stdout.write(execFileSync(PYTHON, ['-I', script, 'upload', r.bug, ...rowFiles(r), ...(send ? [] : ['--dry-run'])],
        { cwd: base, encoding: 'utf8' }));
      if (send) (d.uploaded ??= {})[r.bug] = rowFiles(r).map(f => basename(f));
    } catch (e: any) {
      failed++;
      process.stdout.write(String(e.stdout ?? '')); process.stderr.write(String(e.stderr ?? e.message));
    }
  }
  if (send) writeFileSync(draftPath, JSON.stringify(d, null, 2) + '\n');
  console.log(send ? `\n${filed(d).length - failed} of ${filed(d).length} eBugs have their files${failed ? ' — check the failed ones on their pages before any retry (uploads cannot be removed)' : ''}`
    : '\nDry run: nothing was sent. Add --send once the tester approved the review page.');
  if (failed) process.exit(1);
}

// The review page carries its images inline (user, 2026-11-30): it is opened as a static snapshot in the browser pane
// and sent as a lone file card, where relative paths load nothing. 900 px JPEG copies (sips on macOS, as
// ebug-review.ts does), else the file as it is; the full files stay in the run folder and go to the eBugs unchanged.
function inline(p: string): string {
  if (!existsSync(p)) return '';
  const out = join(tmpdir(), `qr-thumb-${process.pid}.jpg`);
  let buf: Buffer, mime = /\.png$/i.test(p) ? 'image/png' : 'image/jpeg';
  try {
    execFileSync('sips', ['-Z', '900', '-s', 'format', 'jpeg', '-s', 'formatOptions', '70', p, '--out', out], { stdio: 'ignore' });
    buf = readFileSync(out); mime = 'image/jpeg'; rmSync(out, { force: true });
  } catch { buf = readFileSync(p); }
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function render(d: Draft, draftPath: string) {
  const base = dirname(draftPath);
  const data = {
    tr: d.tr, build: full(d), tester: d.tester, template: d.template, shortDescription: shortDescription(d),
    testResult: testResult(d), details: details(d), evidence: d.evidence ?? null, perBug: perBug(d), errors: check(d, base),
    rows: d.rows.map(r => ({ ...r, reason: r.result === 'Hold' ? '' : reason(d, r),
      inline: r.images.map(f => inline(join(base, f))) })),
  };
  const missing = data.rows.flatMap(r => r.images.filter((_, i) => !r.inline[i]));
  if (missing.length) console.error(`✗ images not found (shown as broken on the page): ${missing.join(', ')}`);
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const html = readFileSync(join(import.meta.dirname, 'qa-report-page.tpl'), 'utf8')
    .replace('/*__DATA__*/null', json).replaceAll('__TITLE__', esc(`${d.tr} QA Report`));
  const out = join(base, 'qr-review.html');
  writeFileSync(out, html);
  console.log(out);
}

if (process.argv[1] && resolve(process.argv[1]) === import.meta.filename) {
  const [cmd, p] = process.argv.slice(2);
  if (!cmd || !p) { console.error('usage: qa-report.ts check|text|pack|render|upload <qr-draft.json> [--send]'); process.exit(2); }
  const path = resolve(p), d = load(path);
  if (cmd === 'check') {
    const e = check(d, dirname(path));
    console.log(e.length ? e.map(x => `✗ ${x}`).join('\n') : `✓ ${filed(d).length} rows: ${testResult(d)}`);
    process.exit(e.length ? 1 : 0);
  } else if (cmd === 'text') printText(d);
  else if (cmd === 'pack') pack(d, path);
  else if (cmd === 'render') render(d, path);
  else if (cmd === 'upload') upload(d, path, process.argv.includes('--send'));
  else { console.error(`unknown command ${cmd}`); process.exit(2); }
}
