// Roadmap items the team skips (user, 2026-12-08): a feature that gets no table and no cases because it is small
// enough, or for another reason, to be tested by hand and its bugs filed by hand. A skipped item is not work for the
// agent: the Dashboard lists it apart, under its version, and the 「To do」 facts leave it out (lib/summary.ts), so
// no summary counts it as a roadmap item without a table or writes a step for it.
// The mark is library/<product>/skipped.json, committed so every computer's Dashboard shows the same:
//   { "<platform>": [ { "title": "<the item's title on the roadmap>", "since": "YYYY-MM-DD", "note"?: "<why>" } ] }
// Each platform is its own: an item skipped on Android is still listed on iOS. The mark follows the item by its
// title, whatever version the roadmap moves it to, and a title the sheet later lengthens still matches (as a
// feature's release.json items do, lib/roadmap.ts). Written by scripts/skip.ts and the Dashboard's Skip button
// (scripts/pages.ts, this computer only).
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { LIBRARY, PLATFORMS, writeJson } from './library.ts';
import { norm } from './roadmap.ts';
import { taipeiToday } from './regression.ts';

export type Skip = { title: string; since: string; note?: string };
const NOTE = 'Roadmap items skipped per platform (user, 2026-12-08): no table and no cases, tested by hand and filed by hand. The Dashboard lists them apart and the To do summaries leave them out. Written by scripts/skip.ts or the Dashboard\'s Skip button.';
const fileOf = (product: string) => join(LIBRARY, product, 'skipped.json');

/** Two titles of the same roadmap item: equal, or one starts with the other (a title the sheet lengthened). */
export function sameItem(a: string, b: string): boolean {
  const x = norm(a), y = norm(b);
  return x === y || (Math.min(x.length, y.length) >= 12 && (x.startsWith(y) || y.startsWith(x)));
}
/** A product's skipped items, per platform. */
export function readSkipped(product: string): Record<string, Skip[]> {
  let all: any = null; try { all = existsSync(fileOf(product)) ? JSON.parse(readFileSync(fileOf(product), 'utf8')) : null; } catch {}
  const out: Record<string, Skip[]> = {};
  for (const p of PLATFORMS) if (Array.isArray(all?.[p]) && all[p].length) out[p] = all[p].filter((s: any) => s && typeof s.title === 'string' && s.title.trim());
  return out;
}
export const skipOf = (list: Skip[] | undefined, title: string) => (list ?? []).find(s => sameItem(s.title, title)) ?? null;

/** Mark a roadmap item as skipped on one platform (`on`), or take the mark off. */
export function setSkipped(product: string, platform: string, title: string, on: boolean, opts: { note?: string; since?: string } = {}): Skip | null {
  if (!/^[a-z0-9-]+$/.test(product) || !existsSync(join(LIBRARY, product, 'product.json'))) throw new Error(`No such product: ${product}`);
  if (!PLATFORMS.includes(platform)) throw new Error(`Platform must be one of ${PLATFORMS.join(', ')} (got "${platform}").`);
  const name = String(title ?? '').replace(/\s+/g, ' ').trim();
  if (!name) throw new Error('Which roadmap item? Give its title as on the roadmap.');
  const since = opts.since ?? taipeiToday();
  if (!/^\d{4}-\d\d-\d\d$/.test(since)) throw new Error('since takes YYYY-MM-DD');
  const all = readSkipped(product), rest = (all[platform] ?? []).filter(s => !sameItem(s.title, name));
  const note = opts.note?.replace(/\s+/g, ' ').trim().slice(0, 200);
  const mark: Skip | null = on ? { title: name, since, ...(note ? { note } : {}) } : null;
  const list = mark ? [...rest, mark].sort((a, b) => a.title.localeCompare(b.title)) : rest;
  if (list.length) all[platform] = list; else delete all[platform];
  if (Object.keys(all).length) writeJson(fileOf(product), { _note: NOTE, ...all }); else rmSync(fileOf(product), { force: true });
  return mark;
}
