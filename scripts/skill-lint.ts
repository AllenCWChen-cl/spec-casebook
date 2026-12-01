// Keeps the skills product-neutral: a skill file names no product, feature, ticket or request, so every product's team
// can use it as written; a product's own rules go in library/<product>/profile/<skill>.md (node scripts/profile.ts).
// The skills were written on PowerDirector and PhotoDirector, so each file has a baseline of the product-specific lines
// it still holds (scripts/skill-lint-baseline.json). The count may only go down: a new mention fails here, and
// check.ts warns.
// Usage:
//   node scripts/skill-lint.ts              fail (exit 1) when a file holds more product-specific lines than its baseline
//   node scripts/skill-lint.ts --report     every file's count against its baseline, and the total
//   node scripts/skill-lint.ts --show <file>   the product-specific lines of one file (path under .claude/skills/)
//   node scripts/skill-lint.ts --update     lower the baseline to today's counts (after moving rules to a profile);
//                                           it never raises one: a raise is an edit of the baseline file, in review
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CLAUDE_SKILLS, LINT_BASELINE, lintRegressions, skillMentions, specificLines } from './lib/skills.ts';

const argv = process.argv.slice(2);
const now = skillMentions();
const base: Record<string, number> = existsSync(LINT_BASELINE) ? JSON.parse(readFileSync(LINT_BASELINE, 'utf8')) : {};
const total = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

if (argv[0] === '--show') {
  const f = argv[1];
  if (!f || !existsSync(join(CLAUDE_SKILLS, f))) { console.error('--show <file under .claude/skills/>'); process.exit(2); }
  for (const l of specificLines(readFileSync(join(CLAUDE_SKILLS, f), 'utf8'))) console.log(`${f}:${l.line}: ${l.text.trim().slice(0, 160)}`);
} else if (argv[0] === '--update') {
  const first = !existsSync(LINT_BASELINE);
  const next: Record<string, number> = {};
  for (const [f, n] of Object.entries(now)) next[f] = first ? n : Math.min(n, base[f] ?? 0);
  const kept = Object.fromEntries(Object.entries(next).filter(([, n]) => n > 0).sort());
  writeFileSync(LINT_BASELINE, JSON.stringify(kept, null, 2) + '\n');
  console.log(`${LINT_BASELINE}: ${total(kept)} product-specific line(s) allowed in ${Object.keys(kept).length} file(s)${first ? '' : ` (was ${total(base)})`}.`);
} else if (argv[0] === '--report') {
  for (const f of [...new Set([...Object.keys(now), ...Object.keys(base)])].sort())
    console.log(`${String(now[f] ?? 0).padStart(4)} / ${String(base[f] ?? 0).padEnd(4)} ${f}`);
  console.log(`${total(now)} product-specific line(s) now, ${total(base)} allowed.`);
} else {
  const bad = lintRegressions();
  for (const b of bad) {
    console.log(`${b.file}: ${b.now} product-specific line(s), ${b.allowed} allowed`);
    console.log(`  node scripts/skill-lint.ts --show ${b.file}`);
  }
  console.log(bad.length
    ? `Move the new product, feature or ticket mentions to library/<product>/profile/<skill>.md (or write the rule without them).`
    : `Skills product-neutral within the baseline (${total(now)} of ${total(base)} allowed line(s) left to move).`);
  process.exit(bad.length ? 1 : 0);
}
