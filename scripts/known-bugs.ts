// Known bugs of a product on one platform (user, 2026-12-10), as the Dashboard's 「Crashes & known bugs」 tab lists
// them and by the team's weekly eBug report's rule (lib/known-bugs.ts): valid S1 to S4 eBugs of the product's projects
// that wait for RD, are with RD or are proposed to postpone, without the ones new in the current version.
// Reading only; the reading stays on this computer.
// Usage: node scripts/known-bugs.ts <product> <ios|android|pc|mac> [--json]            read eCL now and print the figures
//        node scripts/known-bugs.ts <product> <platform> --cached [--json]             the last reading, without asking eCL
import { platformName } from './lib/library.ts';
import { LONG_OPEN_DAYS, knownBugs, knownFigures, refreshKnownBugs } from './lib/known-bugs.ts';

const [product, platform] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const fail = (msg: string): never => { console.error(msg); process.exit(1); };
if (!product || !platform) fail('Usage: node scripts/known-bugs.ts <product> <ios|android|pc|mac> [--cached] [--json]');

const r = process.argv.includes('--cached') ? knownBugs(product, platform) : await refreshKnownBugs(product, platform);
if (!r) fail(`No reading of ${product} ${platformName(platform)} on this computer yet: run it without --cached.`);
if (r!.error && !r!.at) fail(`Not read: ${r!.error}`);
const f = knownFigures(r);
const asJson = process.argv.includes('--json');
if (asJson) console.log(JSON.stringify({ ...r, figures: f }, null, 2));   // no process.exit: a piped reader would get the output cut
const list = (o: Record<string, number>, name: (k: string) => string) => Object.entries(o).sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true })).map(([k, n]) => `${name(k)} ${n}`).join(' · ') || '–';
if (!asJson) {
console.log(`${r!.ecl_product}: ${f.known} known${r!.current ? ` · current version ${r!.current.name} (from ${r!.current.start}), ${r!.fresh} new in it left out` : ' · no project list (product.json › ecl_projects): bugs new in the current version are not left out'}${r!.unjudged ? ` · ${r!.unjudged} kept without their move read` : ''}${r!.complete ? '' : ` (read back to ${r!.reached} only)`} · read ${new Date(r!.at).toISOString().slice(0, 16)}Z`);
console.log(`  S1+S2 ${f.s1s2} (RD's own ${f.s1s2_rd}) · S3+S4 ${f.s3s4} · proposed to postpone ${f.postpone} · S1+S2 open over ${LONG_OPEN_DAYS} days ${f.long_open}`);
console.log(`  severity: ${list(f.severity as Record<string, number>, k => `S${k}`)}`);
console.log(`  standing: ${list(f.group, k => ({ new: 'waiting for RD', rd: 'RD working', postpone: 'proposed to postpone' } as Record<string, string>)[k] ?? k)}`);
console.log(`  version:  ${list(f.version, k => k === 'none' ? 'no version' : k)}`);
}
if (r!.error) console.error(`The last read failed (${r!.error}); these are the figures of the read before.`);
