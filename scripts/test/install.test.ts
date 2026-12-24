// The installer (scripts/install.ts) and where rsync is found (lib/rsync.ts). Nothing is installed or probed here:
// the plans are made as for a new computer (`real: false`) and the Windows file system is a list of paths.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALIASES, BASE, CHECK_ITEMS, EXTRA, EXTRA_ANDROID, ITEMS, asks, plan, resolveParts, wanted } from '../install.ts';
import { checks } from '../capabilities.ts';
import { CAPS } from '../lib/capabilities.ts';
import { findRsync, rsyncEnv, sshPath, windowsRsyncDirs } from '../lib/rsync.ts';

const ids = ITEMS.map(i => i.id), caps = CAPS.map(c => c.id);
const fresh = (os: 'darwin' | 'win32' | 'linux', accept = false) => ({ os, real: false, accept });

test('every check of capabilities.ts says which tools stand behind it, and every tool named exists', () => {
  assert.deepEqual(Object.keys(checks).filter(k => !(k in CHECK_ITEMS)), [], 'a new check needs its line in CHECK_ITEMS (empty when nothing is installed for it)');
  assert.deepEqual(Object.keys(CHECK_ITEMS).filter(k => !(k in checks)), []);
  for (const list of [...Object.values(CHECK_ITEMS), ...Object.values(EXTRA), ...Object.values(EXTRA_ANDROID), BASE]) for (const id of list) assert.ok(ids.includes(id), id);
  // what readiness() asks for a capability, on each phone it runs on, is a check with a line
  for (const c of CAPS) for (const set of asks(c)) for (const k of [...set.need, ...set.optional]) assert.ok(k in checks && k in CHECK_ITEMS, `${c.id}: ${k}`);
  assert.deepEqual([...Object.keys(EXTRA), ...Object.keys(EXTRA_ANDROID)].filter(k => !caps.includes(k)), []);
  for (const [a, to] of Object.entries(ALIASES)) { assert.ok(!caps.includes(a), a); for (const c of to) assert.ok(caps.includes(c), `${a} → ${c}`); }
});

test('a tool comes after what it needs, and has steps on at least one OS', () => {
  for (const i of ITEMS) {
    for (const n of i.needs ?? []) assert.ok(ids.indexOf(n) >= 0 && ids.indexOf(n) < ids.indexOf(i.id), `${i.id} needs ${n}`);
    assert.ok(Object.values(i.on).some(s => s.length), i.id);
  }
  assert.equal(new Set(ids).size, ids.length);
});

test('a part is a capability id, a skill\'s name or a spoken name; an unknown word is said', () => {
  assert.deepEqual(resolveParts(['hub']), { caps: ['hub'], base: false, unknown: [] });
  assert.deepEqual(resolveParts(['Sync', 'base']), { caps: ['hub'], base: true, unknown: [] });
  assert.deepEqual(resolveParts(['figma']).caps, ['design', 'figma-data']);
  assert.deepEqual(resolveParts(['phones']).caps, ['run-android', 'run-ios']);
  assert.deepEqual(resolveParts(['ebug-tr-filer', 'ebugs']).caps, ['ebugs']);
  assert.deepEqual(resolveParts(['hubb']).unknown, ['hubb']);
});

test('a part gets only its own tools; what a tool needs comes with it', () => {
  assert.deepEqual(wanted(['hub'], 'win32').items.map(i => i.id), ['node', 'git', 'rsync']);
  assert.deepEqual(wanted(['knowledge'], 'darwin').items.map(i => i.id), ['node', 'git']);
  const ebugs = wanted(['ebugs'], 'darwin').items;
  assert.deepEqual(ebugs.map(i => i.id), ['node', 'git', 'python', 'pillow']); assert.ok(ebugs.every(i => !i.optional));
  const android = wanted(['run-android'], 'darwin').items, at = (id: string) => android.findIndex(i => i.id === id);
  for (const id of ['appium', 'adb', 'java', 'android-sdk', 'appium-uiautomator2']) assert.equal(android[at(id)]?.optional, false, id);
  assert.ok(at('appium') < at('appium-uiautomator2') && at('java') < at('android-sdk'));
  assert.equal(android[at('ffmpeg')].optional, true); assert.equal(android[at('pillow')].optional, true);   // used when present
  assert.equal(at('xcode'), -1); assert.equal(at('rsync'), -1);
  assert.deepEqual(wanted([], 'darwin', true).items.map(i => i.id), BASE);
  // needed by one part and optional for another: needed
  assert.equal(wanted(['run-android', 'ebugs'], 'darwin').items.find(i => i.id === 'pillow')?.optional, false);
});

test('what an OS cannot do is left out and said, not installed around', () => {
  const ios = wanted(['run-ios'], 'win32');
  assert.deepEqual(ios.items, []); assert.deepEqual(ios.skipped, [{ id: 'run-ios', why: 'needs a Mac' }]);
  assert.ok(wanted(['run-ios'], 'darwin').items.some(i => i.id === 'appium-xcuitest'));
  const all = wanted(caps, 'win32', true).items.map(i => i.id);
  for (const id of ['xcode', 'xcode-clt', 'appium-xcuitest', 'brew']) assert.ok(!all.includes(id), id);
  assert.ok(all.includes('rsync') && all.includes('appium-uiautomator2'));
});

test('the plan for sending files from Windows is MSYS2\'s rsync and ssh, with no licence accepted unasked', () => {
  const p = plan(['hub'], fresh('win32')), rsync = p.items.find(i => i.id === 'rsync')!;
  assert.equal(rsync.state, 'missing'); assert.equal(rsync.optional, false);
  assert.match(rsync.steps[0].cmd!, /^winget install -e --id MSYS2\.MSYS2 --source winget --disable-interactivity$/);
  assert.match(rsync.steps[1].cmd!, /msys64\\usr\\bin\\bash\.exe -lc "pacman -S --noconfirm --needed rsync openssh"$/);
  assert.match(plan(['hub'], fresh('win32', true)).items.find(i => i.id === 'rsync')!.steps[0].cmd!, /--accept-package-agreements/);
  // every OS's plan for everything: each missing tool has a command or says what the person does, never nothing
  for (const os of ['darwin', 'win32', 'linux'] as const) for (const i of plan(caps, fresh(os), true).items.filter(x => x.state === 'missing')) assert.ok(i.steps.length && i.steps.every(s => s.cmd || s.hand), `${os}: ${i.id}`);
  const sdk = plan(['mui'], fresh('darwin')).items.find(i => i.id === 'android-sdk')!;
  assert.ok(sdk.steps.some(s => s.license && /--licenses/.test(s.cmd!)));                    // marked, so it waits for a yes
  assert.ok(plan(caps, fresh('darwin'), true, ['android-ndk']).items.every(i => i.id !== 'android-ndk'));   // --skip
});

test('a part that runs on either phone gets both phones\' tools on a Mac, Android\'s elsewhere, or the one named', () => {
  const of = (...a: Parameters<typeof wanted>) => wanted(...a).items.map(i => i.id);
  const both = of(['qr'], 'darwin');
  for (const id of ['appium', 'appium-xcuitest', 'xcode', 'adb', 'java', 'android-sdk', 'appium-uiautomator2']) assert.ok(both.includes(id), id);
  const ios = of(['qr'], 'darwin', false, 'ios'), android = of(['qr'], 'darwin', false, 'android');
  assert.ok(ios.includes('appium-xcuitest') && ios.includes('xcode')); for (const id of ['adb', 'java', 'android-sdk', 'appium-uiautomator2']) assert.ok(!ios.includes(id), id);
  assert.ok(android.includes('appium-uiautomator2') && android.includes('adb')); for (const id of ['xcode', 'appium-xcuitest']) assert.ok(!android.includes(id), id);
  const win = wanted(['qr'], 'win32');
  assert.deepEqual(win.skipped, []); assert.ok(win.items.some(i => i.id === 'appium-uiautomator2') && !win.items.some(i => i.id === 'appium-xcuitest'));
  assert.deepEqual(wanted(['qr'], 'win32', false, 'ios'), { items: [], skipped: [{ id: 'qr', why: 'needs a Mac' }] });
  // a phone named leaves out the parts of the other one, and says so
  assert.deepEqual(wanted(['run-android'], 'darwin', false, 'ios').skipped, [{ id: 'run-android', why: 'is for Android only' }]);
  assert.deepEqual(wanted(['run-ios'], 'darwin', false, 'android').skipped, [{ id: 'run-ios', why: 'is for the iPhone only' }]);
  assert.deepEqual(wanted(['mui-strings'], 'darwin', false, 'ios').skipped, [{ id: 'mui-strings', why: 'is for Android only' }]);
  // the build tools stand behind the offline strings check and Android's MUI, not the iPhone's
  assert.deepEqual(of(['mui-strings'], 'win32'), ['node', 'git', 'java', 'android-sdk']);
  assert.ok(of(['mui'], 'darwin', false, 'android').includes('android-sdk') && !of(['mui'], 'darwin', false, 'ios').includes('android-sdk'));
  // the design check's view reader is built for Android only
  assert.equal(wanted(['design'], 'darwin', false, 'android').items.find(i => i.id === 'android-ndk')?.optional, true);
  assert.ok(!of(['design'], 'darwin', false, 'ios').includes('android-ndk'));
  assert.ok(plan(['design'], { ...fresh('darwin'), phone: 'ios' }).items.every(i => i.id !== 'android-ndk'));
});

// ---- lib/rsync.ts ------------------------------------------------------------------------------------------------
const winEnv = { SystemDrive: 'C:', USERPROFILE: 'C:\\Users\\Mei Lin', ProgramFiles: 'C:\\Program Files', Path: 'C:\\Windows\\System32;C:\\Windows\\System32\\OpenSSH' };
const disk = (...files: string[]) => (p: string) => files.includes(p);

test('rsync on Windows is found where its installer put it, without anyone editing PATH', () => {
  assert.equal(findRsync({ platform: 'win32', env: winEnv, exists: disk() }), undefined);
  const msys = findRsync({ platform: 'win32', env: winEnv, exists: disk('C:\\msys64\\usr\\bin\\rsync.exe', 'C:\\msys64\\usr\\bin\\ssh.exe') });
  assert.deepEqual(msys, { bin: 'C:\\msys64\\usr\\bin\\rsync.exe', dir: 'C:\\msys64\\usr\\bin', ssh: true });
  // one on PATH with no ssh of its own loses to one that has it; with nothing better it is still used
  const both = disk('C:\\tools\\bin\\rsync.exe', 'C:\\msys64\\usr\\bin\\rsync.exe', 'C:\\msys64\\usr\\bin\\ssh.exe');
  assert.equal(findRsync({ platform: 'win32', env: { ...winEnv, Path: 'C:\\tools\\bin' }, exists: both })?.dir, 'C:\\msys64\\usr\\bin');
  assert.deepEqual(findRsync({ platform: 'win32', env: { ...winEnv, Path: 'C:\\tools\\bin' }, exists: disk('C:\\tools\\bin\\rsync.exe') }), { bin: 'C:\\tools\\bin\\rsync.exe', dir: 'C:\\tools\\bin', ssh: false });
  assert.equal(findRsync({ platform: 'win32', env: { ...winEnv, SPEC_AGENT_V2_RSYNC: 'D:\\x\\rsync.exe' }, exists: disk('D:\\x\\rsync.exe', 'C:\\msys64\\usr\\bin\\rsync.exe') })?.bin, 'D:\\x\\rsync.exe');
  assert.ok(windowsRsyncDirs(winEnv).includes('C:\\Users\\Mei Lin\\scoop\\apps\\msys2\\current\\usr\\bin'));
});

test('elsewhere rsync is the one on PATH, and its environment is left as it is', () => {
  assert.deepEqual(findRsync({ platform: 'darwin', env: { PATH: '/opt/homebrew/bin:/usr/bin' }, exists: disk('/usr/bin/rsync') }), { bin: 'rsync' });
  assert.equal(findRsync({ platform: 'linux', env: { PATH: '/usr/bin' }, exists: disk() }), undefined);
  const env = { PATH: '/usr/bin', HOME: '/Users/x' };
  assert.equal(rsyncEnv({ bin: 'rsync' }, env), env);
});

test('on Windows rsync runs with its own folder first on PATH and without expanding *', () => {
  const e = rsyncEnv({ bin: 'C:\\msys64\\usr\\bin\\rsync.exe', dir: 'C:\\msys64\\usr\\bin', ssh: true }, { Path: 'C:\\Windows\\System32\\OpenSSH', MSYS: 'winsymlinks:native' });
  assert.equal(e.Path, 'C:\\msys64\\usr\\bin;C:\\Windows\\System32\\OpenSSH'); assert.equal(e.PATH, undefined);   // the key as the system spells it
  assert.equal(e.MSYS, 'winsymlinks:native noglob'); assert.equal(e.CYGWIN, 'noglob');
  assert.equal(rsyncEnv({ bin: 'x', dir: 'C:\\b' }, { PATH: 'C:\\a', MSYS: 'noglob' }).MSYS, 'noglob');
});

test('the push key\'s path as the ssh beside rsync reads it', () => {
  assert.equal(sshPath('C:\\Users\\mei\\.spec-agent-v2\\hub-push-key'), 'C:/Users/mei/.spec-agent-v2/hub-push-key');
  assert.equal(sshPath('C:\\Users\\Mei Lin\\.spec-agent-v2\\hub-push-key'), '"C:/Users/Mei Lin/.spec-agent-v2/hub-push-key"');
  assert.equal(sshPath('C:\\Users\\O\'Neil\\k'), undefined);
});
