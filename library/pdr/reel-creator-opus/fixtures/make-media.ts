// Makes the Reel Creator — Opus5.5 gallery fixture set the Add Media rows name (TC-024 – TC-049, TC-038), with ffmpeg
// and sips, into ~/.spec-agent-v2/reel-creator-opus/media/ (outside the repo: media are never committed), prints each
// video's ffprobe length, then pushes the set with --push <adb serial> to /sdcard/Movies/rc-opus/ and
// /sdcard/Pictures/rc-opus/ and asks MediaStore to scan each file.
//
//   node library/pdr/reel-creator-opus/fixtures/make-media.ts [--m <video total s>] [--photos <count>] [--push <serial>] [--only <name,…>]
//
// --photos (default 14) sets how many numbered photos are made: the rows need at least {N} + 2 (R1-b 2026-12-04: {N} = 40,
// so --photos 42 --only rc-photo-15,…,rc-photo-42 adds the missing ones).
//
// {M} is the template's video total, read from its empty Add Media counter (TC-024). The Design sample is 0:20, so the
// default is 20; when the app shows another total, run again with --m <s> --only rc-vid-m-minus10,rc-vid-m,rc-vid-m-plus1
// (the three files are remade for the new M) and push. Every clip shows a running counter (ffmpeg testsrc) and its
// own hue, so a result can tell the clips apart; photos carry their number in a distinct colour.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = (k: string) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
const M = Number(opt('--m') ?? 20);
const serial = opt('--push');
const only = opt('--only') ? new Set(opt('--only')!.split(',')) : null;
const OUT = join(homedir(), '.spec-agent-v2', 'reel-creator-opus', 'media');
mkdirSync(OUT, { recursive: true });

type V = { name: string; secs: number; w: number; h: number; fps: number; hue: number };
const V = (name: string, secs: number, w = 720, h = 1280, fps = 30, hue = 0): V => ({ name, secs, w, h, fps, hue });
const VIDEOS: V[] = [
  ...Array.from({ length: 12 }, (_, i) => V(`rc-vid-5s-${String(i + 1).padStart(2, '0')}`, 5, 720, 1280, 30, i * 30)),
  V('rc-vid-3s', 3, 720, 1280, 30, 200),
  V('rc-vid-6s', 6, 720, 1280, 30, 250),
  V('rc-vid-1s', 1, 720, 1280, 30, 300),
  V('rc-vid-0.5s', 0.5, 720, 1280, 30, 330),
  V('rc-vid-m-minus10', M - 10, 720, 1280, 30, 60),
  V('rc-vid-m', M, 720, 1280, 30, 120),
  V('rc-vid-m-plus1', M + 1, 720, 1280, 30, 180),
  V('rc-vid-30min', 1800, 640, 360, 15, 90),
  V('rc-vid-4k30', 5, 3840, 2160, 30, 150),
  V('rc-vid-4k60', 5, 3840, 2160, 60, 210),
];
const PHOTOS = Array.from({ length: Number(opt('--photos') ?? 14) }, (_, i) => `rc-photo-${String(i + 1).padStart(2, '0')}`);
const ff = (a: string[]) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
const want = (n: string) => !only || only.has(n);
const remake = (f: string) => { if (only && existsSync(f)) rmSync(f); return !existsSync(f); };

for (const x of VIDEOS) {
  if (!want(x.name)) continue;
  const f = join(OUT, `${x.name}.mp4`);
  if (remake(f)) {
    const frames = Math.round(x.secs * x.fps);
    ff(['-f', 'lavfi', '-i', `testsrc=size=${x.w}x${x.h}:rate=${x.fps}`,
      '-f', 'lavfi', '-t', x.secs.toFixed(6), '-i', `sine=frequency=${300 + x.hue}:sample_rate=48000`,
      '-vf', `hue=h=${x.hue}`, '-frames:v', String(frames), '-c:v', 'libx264', '-preset', 'veryfast',
      '-crf', x.secs > 600 ? '38' : '28', '-pix_fmt', 'yuv420p', '-r', String(x.fps), '-c:a', 'aac', '-b:a', '64k', '-shortest', f]);
  }
  const d = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height,r_frame_rate:format=duration',
    '-select_streams', 'v:0', '-of', 'csv=p=0:s=,', f]).toString().trim().replace(/\n/g, ' | ');
  console.log(`${x.name.padEnd(20)} ${d}`);
}
PHOTOS.forEach((n, i) => {
  if (!want(n)) return;
  const f = join(OUT, `${n}.jpg`);
  if (remake(f)) ff(['-f', 'lavfi', '-i', `color=c=0x${((i * 2654435761) >>> 8 & 0xffffff).toString(16).padStart(6, '0')}:s=1080x1920`,
    '-f', 'lavfi', '-i', 'testsrc=size=540x540:rate=1', '-filter_complex', `[0][1]overlay=270:690:shortest=1,hue=h=${i * 25}`,
    '-frames:v', '1', f]);
});
if (want('rc-photo-9000px')) {
  const f = join(OUT, 'rc-photo-9000px.jpg');
  if (remake(f)) ff(['-f', 'lavfi', '-i', 'testsrc2=size=9000x6000:rate=1', '-frames:v', '1', '-q:v', '8', f]);
}
if (want('rc-photo-heic')) {
  const f = join(OUT, 'rc-photo-heic.heic');
  // sips is macOS only; elsewhere (Windows, 2026-12-10) the HEIC is skipped and not pushed, and TC-038 says the phone has none.
  if (remake(f)) {
    try { execFileSync('sips', ['-s', 'format', 'heic', join(OUT, 'rc-photo-01.jpg'), '--out', f], { stdio: 'ignore' }); }
    catch { console.warn('rc-photo-heic: no sips on this computer, HEIC skipped'); }
  }
}
console.log(`made in ${OUT} (M = ${M} s)`);

if (serial) {
  const adb = (...a: string[]) => execFileSync('adb', ['-s', serial, ...a]).toString();
  adb('shell', 'mkdir', '-p', '/sdcard/Movies/rc-opus', '/sdcard/Pictures/rc-opus');
  const files = [
    ...VIDEOS.filter(x => want(x.name)).map(x => [`${x.name}.mp4`, '/sdcard/Movies/rc-opus/']),
    ...PHOTOS.filter(want).map(n => [`${n}.jpg`, '/sdcard/Pictures/rc-opus/']),
    ...(want('rc-photo-9000px') ? [['rc-photo-9000px.jpg', '/sdcard/Pictures/rc-opus/']] : []),
    ...(want('rc-photo-heic') && existsSync(join(OUT, 'rc-photo-heic.heic')) ? [['rc-photo-heic.heic', '/sdcard/Pictures/rc-opus/']] : []),
  ];
  for (const [name, dest] of files) {
    adb('push', join(OUT, name), dest);
    adb('shell', 'am', 'broadcast', '-a', 'android.intent.action.MEDIA_SCANNER_SCAN_FILE', '-d', `file://${dest}${name}`);
  }
  console.log(`pushed ${files.length} files to ${serial}: /sdcard/Movies/rc-opus/ and /sdcard/Pictures/rc-opus/`);
}
