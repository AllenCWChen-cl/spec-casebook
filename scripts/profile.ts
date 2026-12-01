// Product profile: prints the product's own rules for a skill, so a session reads one text before following the
// product-neutral skill. What the profile says wins over the skill's text.
// Usage:
//   node scripts/profile.ts <product>[/<feature>] [<skill>]   the product's preferences, then its file for that skill
//   node scripts/profile.ts <product>[/<feature>] --list      which profile files and settings the product has
// Files: library/<product>/profile/preferences.md and <skill>.md; settings: library/<product>/product.json.
import { readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { ROOT } from './lib/library.ts';
import { productJson, profileFiles, products } from './lib/profile.ts';

const [id, second] = process.argv.slice(2);
const product = (id ?? '').split('/')[0];
if (!product || !products().includes(product)) {
  console.error(`Usage: node scripts/profile.ts <product>[/<feature>] [<skill>] | --list   (products: ${products().join(', ') || 'none'})`);
  process.exit(2);
}
const rel = (p: string) => relative(ROOT, p);
const json = productJson(product);
if (second === '--list') {
  console.log(`${json?.name ?? product} (library/${product}/)`);
  for (const [platform, v] of Object.entries(json ?? {}))
    if (v && typeof v === 'object' && 'ecl_product' in v) console.log(`  ${platform}: ${Object.entries(v).filter(([, x]) => typeof x !== 'object').map(([k, x]) => `${k}=${x}`).join(', ')}`);
  const files = profileFiles(product);
  for (const f of files) console.log(`  ${rel(f)}`);
  if (!files.length) console.log('  no profile files: the skills apply as written');
  process.exit(0);
}
const skill = second && !second.startsWith('--') ? second : undefined;
const files = profileFiles(product, skill);
if (!files.length) { console.log(`No product profile for ${json?.name ?? product}${skill ? ` (${skill})` : ''}: the skill applies as written.`); process.exit(0); }
console.log(`# Product profile: ${json?.name ?? product}${skill ? ` · ${skill}` : ''}\nThese rules are this product's own; where they differ from the skill, they win.\n`);
for (const f of files) console.log(`<!-- ${rel(f)} -->\n${readFileSync(f, 'utf8').trim()}\n`);
