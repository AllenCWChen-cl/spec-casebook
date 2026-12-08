// Mark a roadmap item as skipped (user, 2026-12-08): a feature that gets no table and no cases, tested by hand and
// filed by hand (small enough, or another reason). The Dashboard then lists it apart under its version and the
// 「To do」 summaries leave it out. The same can be done on the Dashboard (Agentic runs › 「Skip」 on a roadmap item,
// this computer only). The mark is library/<product>/skipped.json (lib/skipped.ts), committed.
// Usage: node scripts/skip.ts [<product>]                                     list the skipped items, and the items still without a table
//        node scripts/skip.ts <product> <ios|android|pc|mac> "<item title>" [--note "<why>"]   skip it on that platform
//        node scripts/skip.ts <product> <ios|android|pc|mac> "<item title>" --off             list it again
// The title is the item's as on the roadmap; a clear part of it is enough when only one item of the platform has it.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { LIBRARY, PLATFORMS, RESERVED, arg, platformName } from './lib/library.ts';
import { listBoards } from './lib/boards.ts';
import { readSkipped, setSkipped, skipOf } from './lib/skipped.ts';

const [product, platform, ...words] = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--note');
const fail = (msg: string): never => { console.error(msg); process.exit(1); };
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date());

/** The roadmap items of one product and platform that no table covers, in releases not past their GM. */
function open(pr: any, pl: string): { version: string; title: string }[] {
  const covered = new Set<string>(pr.features.flatMap((f: any) => f.platforms.filter((p: any) => p.platform === pl).flatMap((p: any) => p.items ?? [])).map((t: string) => t.trim().toLowerCase()));
  return (pr.releases ?? []).filter((r: any) => r.platform === pl && r.gm >= today).flatMap((r: any) => (r.items ?? []).filter((it: any) => !covered.has(String(it.title).trim().toLowerCase())).map((it: any) => ({ version: r.version, title: String(it.title) })));
}

try {
  const boards = listBoards();
  if (!platform) {
    const products = product ? [product] : readdirSync(LIBRARY, { withFileTypes: true }).filter(d => d.isDirectory() && !RESERVED.includes(d.name) && existsSync(join(LIBRARY, d.name, 'product.json'))).map(d => d.name);
    for (const id of products) {
      const pr = boards.find((p: any) => p.id === id) as any, skipped = readSkipped(id);
      for (const pl of PLATFORMS) {
        const items = pr ? open(pr, pl) : [], list = skipped[pl] ?? [];
        if (!items.length && !list.length) continue;
        console.log(`${id} ${platformName(pl)}`);
        for (const s of list) console.log(`  skipped since ${s.since}: ${s.title}${s.note ? ` — ${s.note}` : ''}`);
        for (const it of items.filter(it => !skipOf(list, it.title))) console.log(`  no table yet (${it.version}): ${it.title}`);
      }
    }
    process.exit(0);
  }
  const said = words.join(' ').trim(), off = process.argv.includes('--off');
  if (!said) fail('Usage: node scripts/skip.ts <product> <ios|android|pc|mac> "<item title>" [--note "<why>"] [--off]');
  // the title as the roadmap has it: an item already skipped (for --off), else an item of this platform's roadmap
  const pr = boards.find((p: any) => p.id === product) as any, list = readSkipped(product)[platform] ?? [];
  const all: string[] = [...new Set([...list.map(s => s.title), ...(pr?.releases ?? []).filter((r: any) => r.platform === platform).flatMap((r: any) => (r.items ?? []).map((it: any) => String(it.title)))])];
  const exact = all.filter(t => t.trim().toLowerCase() === said.toLowerCase()), part = all.filter(t => t.toLowerCase().includes(said.toLowerCase()));
  const hits = exact.length ? exact : part;
  if (hits.length > 1) fail(`"${said}" matches ${hits.length} items of ${product} ${platformName(platform)}; give more of the title:\n${hits.map(t => `  ${t}`).join('\n')}`);
  if (!hits.length && off) fail(`No skipped item of ${product} ${platformName(platform)} matches "${said}".`);
  if (!hits.length) console.error(`Note: "${said}" is not an item of ${product} ${platformName(platform)}'s roadmap now; marked by the title as given.`);
  const title = hits[0] ?? said, mark = setSkipped(product, platform, title, !off, { note: arg('note') });
  console.log(mark ? `${product} ${platformName(platform)}: skipped since ${mark.since}: ${mark.title}${mark.note ? ` — ${mark.note}` : ''}` : `${product} ${platformName(platform)}: listed again: ${title}`);
  console.log('The To do summary of this product and platform is now out of date if the item was counted in it (node scripts/summary.ts due).');
} catch (e) { fail((e as Error).message); }
