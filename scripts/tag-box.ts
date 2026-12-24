// Walk the Android generator's open tag box in both directions (TC-017 to TC-019).
// node scripts/tag-box.ts <run dir> TC-017 Genre
// Start on an empty portrait form, with the box closed and files/cms-tags.json fetched today.
// Adapted from tag-box.sh. Stop if the panel or gesture area changes, and leave judgment to QA.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir, id, name] = process.argv.slice(2);
const categories = new Map([['TC-017', 'Genre'], ['TC-018', 'Mood'], ['TC-019', 'Theme']]);
if (!dir || !name || categories.get(id) !== name) {
  console.error('Usage: node scripts/tag-box.ts <run dir> TC-017 Genre | TC-018 Mood | TC-019 Theme');
  process.exit(2);
}
const cms: string[] = JSON.parse(readFileSync(join(dir, 'files/cms-tags.json'), 'utf8'))[name];
if (!Array.isArray(cms) || !cms.length) throw Error('Missing CMS labels for ' + name);
function device(...args: string[]) {
  try {
    return execFileSync(process.execPath, ['scripts/device-android.ts', dir, ...args], { encoding: 'utf8' }).trim();
  } catch (e) {
    process.exit((e as { status?: number }).status || 1);
  }
}
const pill = 'layout_' + name.toLowerCase() + '_pill';
const elements = (key: string) => device('els', key).split('\n').map(line => line.split(' | ')).filter(row => row[1] === key);
const box = (key: string) => elements(key)[0]?.[4];
const labels = () => elements('tv_tag_chip').map(fields => fields[2]).filter(Boolean);
const shot = (suffix: string) => device('shot', id + '-' + suffix, '--settle');
device('case', id);
const initial = box(pill);
if (!initial || box('scroll_tag_chips')) throw Error('Start with the tag box closed and the pill in view');
device('id', pill);
shot('open');
const frame = box('scroll_tag_chips');
if (!frame) throw Error('No open tag panel');
const [x, y, w, h] = frame.split(',').map(Number);
if (!(w > 0 && h > 100)) throw Error('Check the tag panel bounds: ' + frame);
const mid = String(Math.round(x + w / 2)), top = String(Math.round(y + h / 6)), bottom = String(Math.round(y + h * 5 / 6));
const first = labels(), seen = new Set(first);
if (!first.length) throw Error('No visible labels in the panel');
function walk(from: string, to: string, collect: boolean) {
  let prev = labels();
  for (let i = 0; i < 8; i++) {
    device('do', 'fingerdrag ' + mid + ' ' + from + ' ' + mid + ' ' + to + ' 10 ;; wait 1');
    const current = labels();
    if (!current.length || box('scroll_tag_chips') !== frame) throw Error('Tag box disappeared or moved');
    if (collect) for (const label of current) seen.add(label);
    if (JSON.stringify(current) === JSON.stringify(prev)) return current;
    prev = current;
  }
  throw Error('Panel did not settle in eight gestures');
}
const last = walk(bottom, top, true);
shot('end');
const end = box(pill);
const back = walk(top, bottom, false);
shot('top');
device('id', pill);
shot('closed');
console.log(JSON.stringify({ id, frame, initial, end, first, last, back, closed: !box('scroll_tag_chips'),
  count: seen.size, expected: cms.length, sameOrder: JSON.stringify([...seen]) === JSON.stringify(cms),
  missing: cms.filter(label => !seen.has(label)), extra: [...seen].filter(label => !cms.includes(label)) }));
