// A Design file several features share (user, 2026-12-08). Two features can be drawn in one Design Figma (one
// guideline for a shell and the templates each feature adds), and the figma skill reads and checks it once. That one
// design check lives in a design home: a feature folder with no table of its own whose feature.json names the
// features it serves and which screens belong to each:
//
//   "design_for": { "<product>/<feature A>": "<regex on the screen name>", "<product>/<feature B>": "…" }
//
// A screen whose name matches one feature's pattern belongs to that feature (to every feature it matches); a screen
// that matches no pattern is shared and belongs to them all. An empty pattern takes nothing of its own (every shared
// screen still). Patterns are case-insensitive. The Dashboard's Design column, a feature's Design tab and its Design
// bugs read the home's plan, runs and eBug batches through this, kept to the feature's screens; decisions saved from
// either feature's Design tab go to the home, so a shared screen is decided once.
//
// A feature that has its own <platform>/design/plan.json keeps its own design check: a home never takes over a
// feature that already has one. `sharedDesign` lists, for a Design file key, the features that already name it, so a
// new design check starts in the right place (figma-source.ts init, design.ts).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LIBRARY, featureDir, tableDir } from './library.ts';

export type DesignSource = { feature: string; table: string; fdir: string; home: boolean; keep: (name: string) => boolean };

const json = (f: string) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
const dirs = (d: string) => { try { return readdirSync(d).filter(x => !x.startsWith('.') && statSync(join(d, x)).isDirectory()); } catch { return []; } };
const re = (p: string) => { try { return p ? new RegExp(p, 'i') : null; } catch { return null; } };

/** The homes of one product: feature id → its design_for map. */
export function designHomes(product: string): Map<string, Record<string, string>> {
  const out = new Map<string, Record<string, string>>();
  for (const f of dirs(join(LIBRARY, product))) {
    const m = json(join(LIBRARY, product, f, 'feature.json'))?.design_for;
    if (m && typeof m === 'object') out.set(`${product}/${f}`, m);
  }
  return out;
}

/** Whether a screen of a home belongs to `feature`: its own pattern matches, or no feature's pattern does. */
export function screenFilter(serves: Record<string, string>, feature: string): (name: string) => boolean {
  const own = re(serves[feature] ?? ''), all = Object.values(serves).map(re).filter(Boolean) as RegExp[];
  return (name: string) => (own?.test(name) ?? false) || !all.some(r => r.test(name));
}

/** Where a feature's design check is read from on one platform: its own table, else a home that serves it. */
export function designSource(feature: string, platform: string): DesignSource {
  const own: DesignSource = { feature, table: tableDir(feature, platform), fdir: featureDir(feature), home: false, keep: () => true };
  if (existsSync(join(own.table, 'design', 'plan.json'))) return own;
  for (const [home, serves] of designHomes(feature.split('/')[0])) {
    if (home === feature || !(feature in serves) || !existsSync(join(tableDir(home, platform), 'design', 'plan.json'))) continue;
    return { feature: home, table: tableDir(home, platform), fdir: featureDir(home), home: true, keep: screenFilter(serves, feature) };
  }
  return own;
}

/** Features of a product whose spec sets name this Design file (figma-frames.json › files.design.fileKey), and the
 *  home that already serves them, if any. */
export function sharedDesign(product: string, fileKey: string, except = ''): { features: string[]; homes: string[] } {
  const features: string[] = [], homes: string[] = [];
  for (const f of dirs(join(LIBRARY, product))) {
    const id = `${product}/${f}`; if (id === except) continue;
    const specs = join(LIBRARY, product, f, 'specs');
    if (dirs(specs).some(s => json(join(specs, s, 'extracted', 'figma-frames.json'))?.files?.design?.fileKey === fileKey))
      (json(join(LIBRARY, product, f, 'feature.json'))?.design_for ? homes : features).push(id);
  }
  return { features, homes };
}
