// Collect only the songs created after a QA case started. Replaces the Android run's pull-songs.sh,
// which could select an earlier row's file if the newest result had not finished downloading.
// node scripts/pull-songs.ts <run dir> <TC-068 or TC-068-b> before
// node scripts/pull-songs.ts <run dir> <same name> pull <expected count>
// Take the baseline before pressing Generate. Use a new suffix for each retry.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir, id, command, count] = process.argv.slice(2);
if (!dir || !/^TC-\d+(?:-[a-zA-Z0-9]+)*$/.test(id) ||
    !(command === 'before' || (command === 'pull' && /^[1-6]$/.test(count)))) {
  console.error('Usage: node scripts/pull-songs.ts <run dir> <case[-attempt]> before|pull <count>');
  process.exit(2);
}
const serial = readFileSync(join(dir, '.serial'), 'utf8').trim();
if (!serial) throw Error('Missing device serial');
const folder = '/sdcard/Music/cyberlink/PowerDirector/AI Music Generator';
const adb = (...args: string[]) => execFileSync('adb', ['-s', serial, ...args], { timeout: 60_000, encoding: 'utf8' });
const files = join(dir, 'files'), baseline = join(dir, 'logs', 'song-lists', id + '.json');
const list = () => adb('shell', '-T', `cd '${folder}' && find . -maxdepth 1 -type f -print0`)
  .split('\0').filter(name => /^\.\/[^/]+\.mp3$/i.test(name)).map(name => name.slice(2)).sort();
if (command === 'before') {
  mkdirSync(join(dir, 'logs', 'song-lists'), { recursive: true });
  const names = list();
  writeFileSync(baseline, JSON.stringify(names), { flag: 'wx' });
  console.log(`${id}: recorded ${names.length} existing songs`);
} else {
  const prior = new Set<string>(JSON.parse(readFileSync(baseline, 'utf8')));
  const added = list().filter(name => !prior.has(name));
  if (added.length !== Number(count)) throw Error(`${id}: found ${added.length} new songs, expected ${count}. Check the current task.`);
  mkdirSync(files, { recursive: true });
  for (const [i, name] of added.entries()) {
    const path = join(files, `${id}-${i + 1}.mp3`);
    if (existsSync(path)) throw Error(`${path} already exists. Keep earlier evidence and use a new attempt name.`);
    adb('pull', folder + '/' + name, path);
    const probe = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_name,sample_rate,channels',
      '-of', 'default=nw=1', path], { encoding: 'utf8' });
    console.log(path, probe.trim().split('\n').join(' '));
  }
}
