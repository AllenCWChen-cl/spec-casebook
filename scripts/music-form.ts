// Prepare one A53 form only, from My AI Music, the generator, its editor or Launcher, in English.
// node scripts/music-form.ts <run dir> TC-068 [--dry-run]
// node scripts/music-form.ts <run dir> TC-106 <own QA description.txt> [--dry-run]
// Replaces the preparation parts of R1 vocal-song.sh and desc-song.sh. Leave Generate to QA.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { readRecords } from './lib/csv.ts';

const args = process.argv.slice(2), dry = args.at(-1) === '--dry-run';
if (dry) args.pop();
const [dir, id, file] = args, n = Number(id?.slice(3));
const base = 'library/pdr/ai-music-generator/android';
if (!dir || resolve(dir, '../..') !== resolve(base) || !/^TC-\d{3}$/.test(id) || n < 68 || n > 119 || args.length !== (n < 106 ? 2 : 3)) {
  console.error('Usage: node scripts/music-form.ts <Android run dir> TC-068…105 | TC-106…119 <own QA description.txt> [--dry-run]');
  process.exit(2);
}
const read = (path: string) => readFileSync(path, 'utf8').replace(/\r\n/g, '\n').trimEnd();
if (read(join(dir, '.serial')) !== 'R5CTB22S05Y') throw Error('This route requires the QA A53');
const row = readRecords(read(join(base, 'cases.csv'))).find(r => r.ID === id);
const [, instructions, settings] = row?.Precondition.split('\n') ?? [];
const match = /^3\. 「Vocal」 (on|off)(?:, 「Vocal Gender」 (Female|Male))?(?:, 「Language」 ([^,]+))?(?:, length (00:30))?, 1 song$/.exec(settings);
if (!row || (!match && !(n === 119 && settings === '3. length 01:30, 1 song')) ||
    (n < 106 && !(match?.[2] && match[3] && match[4]))) throw Error('Check the approved precondition for ' + id);
const prompt = file ? read(file) : /^2\. Description 「(.+)」 typed$/.exec(instructions)?.[1];
if (!prompt?.trim() || prompt.length > 5000 || prompt.includes(' | ')) throw Error('Missing or unsupported QA description');
const vocal = match?.[1] === 'on', gender = vocal ? match?.[2] ?? 'Female' : '', language = vocal ? match?.[3] ?? 'English' : '';
// R1 kept the default length for eight-line lyrics and the length-conflict row.
const lyrics = instructions.includes('eight lines');
if (lyrics && prompt.split('\n').filter(s => s.trim()).length < 8) throw Error('Supply eight lines of your own QA lyrics for ' + id);
const length = lyrics || n === 119 ? '01:30' : '00:30';

// R1 actions.jsonl: dropdown options are absent from UiAutomator. Check the underlying label
// before a coordinate tap, then verify the actual selection. Each scroll is 400 px.
const positions: Record<string, [number, number, string]> = {
  Japanese: [0, 998, 'Describe your idea'], 'Traditional Chinese': [0, 1111, 'Import Reference Image'],
  German: [0, 1224, 'Add images'], Spanish: [0, 1337, 'Settings'], Persian: [0, 1450, 'Vocal Gender'],
  French: [1, 1202, 'Add images'], Hebrew: [1, 1315, 'Describe your idea'], Hindi: [1, 1428, 'Vocal Gender'],
  Indonesian: [1, 1541, 'Vocal Gender'], Italian: [3, 938, 'Theme'], Korean: [3, 1050, 'Import Reference Image'],
  Malay: [3, 1163, 'Add images'], Dutch: [5, 945, 'Theme'], Polish: [5, 1058, 'Import Reference Image'],
  Thai: [5, 1171, 'Add images'], Ukrainian: [5, 1284, 'Describe your idea'], Vietnamese: [5, 1397, 'Settings'],
  Portuguese: [5, 1510, 'Vocal Gender'],
};
const pick = positions[language];
if (vocal && language !== 'English' && !pick) throw Error('Unknown language ' + language);
const target = { id, vocal, gender, language, length, songs: 1, price: 5 };
if (dry) {
  console.log(JSON.stringify({ ...target, pick, instructions, characters: prompt.length }));
  process.exit(0);
}

function device(...cmd: string[]) {
  return execFileSync(process.execPath, ['scripts/device-android.ts', dir, ...cmd], { encoding: 'utf8' }).trim();
}
const elements = () => device('els').split('\n').map(line => line.split(' | '));
let page: string[][] = [];
const find = (key: string) => page.find(el => el[1] === key);
function need(key: string, text?: string) {
  const el = find(key);
  if (!el || (text !== undefined && el[2] !== text)) throw Error(`${key}: expected ${text ?? 'visible'}, got ${el?.[2] ?? 'absent'}`);
  return el;
}
function checkForm(on: boolean, duration: string, songs: number) {
  need('tv_credit_hint', 'Charge 5 credits per song');
  need('tv_generate_credit', String(5 * songs));
  need('tv_length_value', duration);
  need('tv_song_count_value', String(songs));
  need('layout_reference_image_empty');
  if (!need('switch_vocal')[5]?.split(' ').includes(on ? 'checked' : 'unchecked') ||
      !!find('tv_language_value') !== on || !!find('tv_vocal_gender_value') !== on) throw Error('Unexpected Vocal controls');
}
function slider(name: string, x: number, y: number) {
  const [left, top, width, height] = need('slider_' + name)[4].split(',').map(Number);
  const button = Number(need('btn_generate')[4].split(',')[1]);
  if (!(x >= left && x < left + width && y >= top && y < top + height && y < button)) throw Error(name + ' slider moved');
  device('do', `fingerdrag ${x} ${y} 30 ${y} ;; wait 1`);
  page = elements();
}
let prefix = id;
for (let i = 2; ['form', 'menu', 'stop'].some(s => existsSync(join(dir, 'screenshots', prefix + '-' + s + '.png'))); i++) prefix = id + '-' + i;
const shot = (suffix: string) => device('shot', prefix + '-' + suffix, '--settle');
try {
  device('case', id);
  page = elements();
  if (find('iv_my_music_back')) { device('do', 'id iv_my_music_back ;; wait 2'); page = elements(); }
  if (find('btn_generate')) {
    need('et_prompt'); need('switch_vocal'); need('iv_back');
    device('do', 'id iv_back ;; wait 2'); page = elements();
  }
  if (find('btn_home')?.[3] !== '[AID]TimeLine_Home') need('tv_ai_magic', 'AI Magic');
  const open = read(join(base, 'recipes/open-generator.steps')).split('\n').filter(line => line && !line.startsWith('#'));
  if (open.filter(line => line.startsWith('tap ')).join() !== 'tap 215 1750') throw Error('Check the AI Music Generator card route');
  device('do', open.join(' ;; ').replace('tap 215 1750', 'tap 215 1750 --on "AI Music Generator"'));
  page = elements();
  checkForm(false, '01:30', 2);
  need('et_prompt', 'Describe the music, Instrumentation, mood, BPM, structure, and lyrics direction');
  // Unlike a recipe argument, setval keeps the QA file's line breaks and treats it entirely as data.
  device('setval', 'et_prompt', prompt);
  device('do', vocal ? 'hidekb ;; id switch_vocal ;; waitfor layout_language_dropdown --timeout 10 ;; wait 1' : 'hidekb ;; wait 1');
  page = elements();
  checkForm(vocal, '01:30', 2);
  if (vocal) { need('tv_vocal_gender_value', 'Female'); need('tv_language_value', 'English'); }
  if (length === '00:30') { slider('length', 380, vocal ? 1791 : 1554); need('tv_length_value', length); }
  slider('song_count', 230, vocal ? 1971 : 1735);
  checkForm(vocal, length, 1);
  if (gender === 'Male') {
    need('layout_vocal_gender_dropdown');
    device('do', 'id layout_vocal_gender_dropdown ;; wait 1 ;; tap 641 1388 --on Settings ;; wait 1');
    page = elements(); need('tv_vocal_gender_value', gender);
  }
  if (pick) {
    need('layout_language_dropdown');
    const [scrolls, y, label] = pick;
    device('do', 'id layout_language_dropdown ;; wait 1' + ' ;; fingerdrag 700 1500 700 1100 ;; wait 1'.repeat(scrolls));
    shot('menu');
    device('do', `tap 600 ${y} --on "${label}" ;; wait 1`);
  }
  const screenshot = shot('form');
  page = elements();
  checkForm(vocal, length, 1);
  need('et_prompt', prompt.replace(/\n/g, ' '));
  if (vocal) { need('tv_vocal_gender_value', gender); need('tv_language_value', language); }
  const balance = need('tv_credit')[2];
  if (need('btn_generate')[5]?.includes('disabled') || !(Number(balance.replaceAll(',', '')) >= 5)) throw Error('Check button and balance');
  console.log(JSON.stringify({ ...target, balance, screenshot }));
} catch (error) {
  const status = (error as { status?: number }).status || 1;
  if (status !== 75) try { console.error(shot('stop')); } catch {}
  console.error(String(error));
  process.exitCode = status;
}
