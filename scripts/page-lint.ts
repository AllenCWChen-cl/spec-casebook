// Holds every page to the shared components (user, 2026-12-03; spec-agent-v2 references/page-checks.md › Shared
// components): links, lines of facts and icon buttons look the same on every page because they come from one place,
// scripts/page-shared.css.tpl, and are never redrawn by a page for itself. It reads the page templates and builders:
//   1. a page may place a shared .cb- class (margin, order, flex, alignment) but never restyle it;
//   2. a button that is only an icon has an aria-label;
//   3. no · typed between elements as a separator: a line of facts is a .cb-meta, which draws its own;
//   4. a page is a standards-mode document: a doctype, <html lang>, a <title>, and a viewport that lets the reader zoom;
//   5. every <img> has an alt (alt="" when it only decorates), a link opening a new tab has rel="noopener", nothing
//      but a button or link is clicked (no onclick on a div, span, li, td or tr), and focus is never hidden without
//      another mark in its place;
//   6. breakpoints from the shared scale only (600 / 760 / 1060 px, or 601 / 761 / 1061 for min-width) and no text
//      smaller than 12px (page-checks.md › Foundations);
//   7. sizes from the shared tokens only (user, 2026-12-04): text in --fs-*, corners in --r-*, a transition's time
//      --dur; never a px, rem or second of the page's own (em and % follow their context and are allowed).
// Rules 3, 6 and 7 count what existed on 2026-12-03 in page-lint-baseline.json: a file may only lower its counts.
// Usage: node scripts/page-lint.ts [--update]   (--update writes the lowered counts back to the baseline;
//        --init records today's counts, only when the baseline is first made)
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = import.meta.dirname, BASE = join(DIR, 'page-lint-baseline.json');
const SHARED = ['cb-link', 'cb-meta', 'cb-iconbtn', 'cb-busy', 'cb-warn'];
const PLACE = new Set(['margin', 'margin-left', 'margin-right', 'margin-top', 'margin-bottom', 'margin-inline', 'margin-block', 'order', 'flex', 'flex-basis', 'flex-grow', 'flex-shrink', 'align-self', 'justify-self', 'grid-area', 'grid-column', 'grid-row', '--warn', '--link', '--focus']);

const TEMPLATES = join(DIR, '..', 'templates');
/** every page source: scripts/*.tpl and page builders, and templates/*.html (the Cases page); paths relative to scripts/ */
export function pageFiles(): string[] {
  const own = readdirSync(DIR).filter(f => f !== 'page-shared.css.tpl' && (f.endsWith('.tpl') || /page\.ts$|^ebug-review\.ts$|^qa-report\.ts$/.test(f)));
  let tpl: string[] = []; try { tpl = readdirSync(TEMPLATES).filter(f => f.endsWith('.html')).map(f => `../templates/${f}`); } catch {}
  return [...own, ...tpl].sort();
}

/** a typed separator: between elements (>·<, '· <a'), opening an element's text (<span>· GM), or joining texts
 *  (.join(' · ')); each can start a wrapped line with a lone dot */
const SEP = /(>\s*·\s*(?:<|\$\{))|((?:["'`]|\}\s)\s*·\s*<)|(>·\s)|(\.join\(\s*(['"`])\s*·\s*\5\s*\))/g;
export const separators = (src: string) => (src.match(SEP) ?? []).length;
const SCALE = new Set([600, 760, 1060, 601, 761, 1061]);
/** a breakpoint off the shared scale: @media (max-width: 720px) */
export const breakpoints = (src: string) => [...src.matchAll(/@media[^{]*?\((?:max|min)-width:\s*(\d+)px\)/g)].filter(m => !SCALE.has(+m[1])).length;
/** text under 12px (px sizes only; a rule written as `font-size: 11px` or in a `font:` shorthand) */
export const tinyText = (src: string) => [...src.matchAll(/font(?:-size)?:\s*(?:[a-z0-9 ]*?\s)?(\d+(?:\.\d+)?)px/g)].filter(m => +m[1] < 12).length;
/** a var() with its fallback, and the 16px floor of a field on a phone, are not sizes of the page's own */
const noTokens = (src: string) => src.replace(/var\([^()]*\)/g, 'V').replace(/max\(16px,\s*1em\)/g, 'V');
/** a text size of the page's own: `font-size: 0.85rem`, or the size in a `font:` shorthand */
export const ownType = (src: string) => (noTokens(src).match(/font-size:\s*\d*\.?\d+(?:px|rem)\b|font:\s*(?:(?:italic|normal|bold|\d{3})\s+)*\d*\.?\d+(?:px|rem)\b/g) ?? []).length;
/** a corner of the page's own: `border-radius: 10px` (0 and 50% are not sizes) */
export const ownRadius = (src: string) => [...noTokens(src).matchAll(/border-radius:\s*([^;}"'`<\n]+)/g)].filter(m => /[1-9]\d*(?:\.\d+)?px|\d*\.\d*[1-9]px/.test(m[1])).length;
/** a transition timed by the page: `transition: opacity .2s` */
export const ownDuration = (src: string) => [...noTokens(src).matchAll(/transition(?:-duration)?:\s*([^;}"'`<\n]+)/g)].filter(m => /\d(?:ms|s)\b/.test(m[1]) && !/0\.01ms/.test(m[1])).length;
/** the counted rules, by name in the baseline */
export const COUNTED: Record<string, { count: (src: string) => number; fix: string }> = {
  separators: { count: separators, fix: 'separators typed between elements: use a .cb-meta line (page-checks.md › Shared components)' },
  breakpoints: { count: breakpoints, fix: 'breakpoints off the shared scale: use 600 / 760 / 1060 px (page-checks.md › Foundations)' },
  tinyText: { count: tinyText, fix: 'text sizes under 12px: use --fs-xs (12px) or larger (page-checks.md › Foundations)' },
  ownType: { count: ownType, fix: 'text sizes of its own: use var(--fs-xs) … var(--fs-2xl) (page-checks.md › Foundations)' },
  ownRadius: { count: ownRadius, fix: 'corner radii of its own: use var(--r-sm), --r-md, --r-lg or --r-pill (page-checks.md › Foundations)' },
  ownDuration: { count: ownDuration, fix: 'transitions timed by the page: use var(--dur) (page-checks.md › Foundations)' },
};

export function lintFile(name: string, raw: string): string[] {
  // comments blanked (lines kept), so a comment naming a class is not a rule
  const src = raw.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
  const errs: string[] = [], line = (i: number) => src.slice(0, i).split('\n').length;
  // 1. a rule whose selector ends on a shared class (it styles that element) may only place it
  for (const m of src.matchAll(/([^{}]*?)\{([^{}]*)\}/g)) {
    const sels = m[1].replace(/:not\([^)]*\)/g, '').split(',').map(x => x.trim()).filter(Boolean);
    const hits = sels.filter(sel => SHARED.some(c => new RegExp(`\\.${c}(?![\\w-])[^\\s>+~]*$`).test(sel)));
    if (!hits.length) continue;
    const bad = m[2].split(';').map(d => d.split(':')[0].trim()).filter(p => p && !PLACE.has(p));
    if (bad.length) errs.push(`${name}:${line(m.index!)}: restyles a shared component (${hits.join(', ')}: ${bad.join(', ')}); change scripts/page-shared.css.tpl instead`);
  }
  // 2. an icon-only button names itself
  for (const m of src.matchAll(/<button\b([^>]*)>\s*<svg(?:(?!<\/svg>)[\s\S])*<\/svg>\s*<\/button>/g))
    if (!/aria-label=/.test(m[1])) errs.push(`${name}:${line(m.index!)}: an icon-only button without an aria-label`);
  // 4. a whole page is a standards-mode document that can be zoomed
  const vp = raw.match(/<meta\s+name="viewport"\s+content="([^"]*)"/i);
  if (vp) {
    if (!/<!doctype html>/i.test(raw)) errs.push(`${name}: no <!doctype html>: the page renders in quirks mode`);
    if (!/<html\s[^>]*lang="/i.test(raw)) errs.push(`${name}: no <html lang="…">: screen readers cannot tell its language`);
    if (!/<title[\s>]/i.test(raw)) errs.push(`${name}: no <title>`);
    if (!/width=device-width/.test(vp[1]) || /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*[0-4](\.\d+)?\b/.test(vp[1])) errs.push(`${name}: viewport "${vp[1]}": use width=device-width, initial-scale=1 and never stop zooming`);
  }
  // 5. images, new tabs, clicks and focus
  for (const m of src.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) errs.push(`${name}:${line(m.index!)}: <img> without alt (alt="" when it only decorates)`);
  for (const m of src.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) errs.push(`${name}:${line(m.index!)}: a link opening a new tab without rel="noopener"`);
  for (const m of src.matchAll(/<(div|span|li|td|tr)\b[^>]*\sonclick=/g)) errs.push(`${name}:${line(m.index!)}: <${m[1]} onclick>: only a button or a link is clicked (keyboard and screen readers)`);
  for (const m of src.matchAll(/([^{}]*:focus[^{}]*)\{([^{}]*outline:\s*(?:none|0)\b[^{}]*)\}/g))
    if (!/box-shadow|border(-color)?\s*:|outline-color|background/.test(m[2]) && !/:not\(:focus-visible\)/.test(m[1])) errs.push(`${name}:${line(m.index!)}: focus hidden (outline: none) with no other mark in its place`);
  return errs;
}

if (import.meta.main) {
  const old = (() => { try { return JSON.parse(readFileSync(BASE, 'utf8')); } catch { return {}; } })();
  const init = process.argv.includes('--init'), update = process.argv.includes('--update');
  // --init records only the rules the baseline does not hold yet (a rule added later starts from what exists then)
  const out: Record<string, Record<string, number>> = Object.fromEntries(Object.keys(COUNTED).map(k => [k, { ...(old[k] ?? {}) }]));
  const errs: string[] = [];
  for (const f of pageFiles()) {
    const src = readFileSync(join(DIR, f), 'utf8'); errs.push(...lintFile(f, src));
    for (const [k, rule] of Object.entries(COUNTED)) {
      const n = rule.count(src), was = old[k]?.[f] ?? 0;
      if (init && !old[k]) { out[k][f] = n; continue; }
      if (n > was) errs.push(`${f}: ${n} ${rule.fix} (baseline ${was})`);
      if (n < was) { out[k][f] = n; console.log(`${f}: ${k} ${was} → ${n}${update ? ' (baseline lowered)' : ' (run with --update to lower the baseline)'}`); }
    }
  }
  if (update || init) writeFileSync(BASE, JSON.stringify({ _note: 'What existed per page file when each rule began (scripts/page-lint.ts): a file may only lower its counts. separators: typed · between elements (use .cb-meta); breakpoints: off the 600 / 760 / 1060 scale; tinyText: text under 12px; ownType, ownRadius, ownDuration: a text size, corner or transition time not from the --fs-, --r- and --dur tokens.',
    ...Object.fromEntries(Object.entries(out).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).filter(([, n]) => n))])) }, null, 1) + '\n');
  for (const e of errs) console.error(e);
  console.log(errs.length ? `page-lint: ${errs.length} problem(s)` : 'page-lint: ok');
  process.exit(errs.length ? 1 : 0);
}
