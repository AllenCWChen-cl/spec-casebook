// The hub (lib/hub.ts): the committed address, this computer's own setting, and the fast-forward that never discards.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const tmp = mkdtempSync(join(tmpdir(), 'hub-test-'));
process.env.SPEC_AGENT_V2_SETTINGS = join(tmp, 'state', 'settings.json');
process.env.SPEC_AGENT_V2_HUB_FILE = join(tmp, 'hub.json');
const { cleanAddress, hubAddress, hubFolderName, hubPort, hubSetting, hubSsh, isHub, isOwnAddress, ownAddress, pullOnce, pushOnce, pushMarks, setHub, setupHubFolder, writeHubAddress } = await import('../lib/hub.ts');

test('an address is kept as scheme, host and port only', () => {
  assert.equal(cleanAddress('my-mac.local'), 'http://my-mac.local:4386/');
  assert.equal(cleanAddress('http://10.1.2.3:4390/pdr/x?y=1'), 'http://10.1.2.3:4390/');
  assert.equal(cleanAddress('ftp://my-mac.local'), undefined);
  assert.equal(cleanAddress('http://user:secret@my-mac.local'), undefined);
  assert.equal(cleanAddress(''), undefined);
});

test('hub.json holds the address and nothing private', () => {
  assert.equal(hubAddress(), undefined);
  writeHubAddress('my-mac.local:4390');
  assert.equal(hubAddress(), 'http://my-mac.local:4390/'); assert.equal(hubPort(), 4390);
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(process.env.SPEC_AGENT_V2_HUB_FILE!, 'utf8'))), ['about', 'address', 'folder']);
  assert.equal(hubSsh(), undefined); assert.equal(hubFolderName(), 'spec-agent-v2-hub');
  writeHubAddress('my-mac.local:4390', 'qa@my-mac.local'); assert.equal(hubSsh(), 'qa@my-mac.local');
  writeHubAddress('my-mac.local:4390'); assert.equal(hubSsh(), 'qa@my-mac.local');                  // kept when the address is written again
  writeHubAddress('my-mac.local:4390', 'qa@my-mac.local; rm -rf x'); assert.equal(hubSsh(), 'qa@my-mac.local');   // never a shell string
  writeHubAddress(ownAddress()); assert.match(hubSsh()!, /^[\w.-]+@[\w.-]+$/);                       // this computer: its own account
  assert.throws(() => writeHubAddress('ftp://x'));
  assert.equal(isOwnAddress(ownAddress()), true); assert.equal(isOwnAddress('http://some-other-mac.local:4386/'), false);
});

test('a computer is the hub only by its own setting, and keeps one passcode', () => {
  assert.equal(isHub(), false);
  mkdirSync(dirname(process.env.SPEC_AGENT_V2_SETTINGS!), { recursive: true });
  writeFileSync(process.env.SPEC_AGENT_V2_SETTINGS!, JSON.stringify({ seats: [{ at: '2026-11-17T00:00:00Z', seat: 6.25 }] }));
  const a = setHub(true); assert.equal(isHub(), true); assert.match(a.passcode!, /^[a-z0-9]{4}-[a-z0-9]{4}$/);
  assert.equal(setHub(true).passcode, a.passcode);                       // marked again: the same passcode and date
  assert.equal(setHub(true).since, a.since);
  setHub(false); assert.equal(isHub(), false);
  assert.equal(setHub(true).passcode, a.passcode);                       // off and on again: other computers stay signed in
  assert.equal(setHub(true, 'team-pass').passcode, 'team-pass');
  assert.equal(JSON.parse(readFileSync(process.env.SPEC_AGENT_V2_SETTINGS!, 'utf8')).seats.length, 1);   // other settings kept
  assert.equal(hubSetting().on, true);
});

// two checkouts of one origin: `work` pushes, `hub` follows
const git = (cwd: string, ...a: string[]) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const origin = join(tmp, 'origin.git'), work = join(tmp, 'work'), hub = join(tmp, 'hub');
const put = (repo: string, file: string, text: string) => { mkdirSync(dirname(join(repo, file)), { recursive: true }); writeFileSync(join(repo, file), text); };
const push = (file: string, text: string) => { put(work, file, text); git(work, 'add', '-A'); git(work, 'commit', '-q', '-m', file); git(work, 'push', '-q', 'origin', 'main'); };
git(tmp, 'init', '-q', '--bare', '-b', 'main', origin);
git(tmp, 'clone', '-q', origin, work); git(work, 'checkout', '-q', '-b', 'main');
put(work, 'a.txt', '1'); put(work, 'library/x/releases.json', '{"v":1}'); put(work, 'library/x/one/release.json', '{"v":1}'); put(work, 'notes.md', 'one');
git(work, 'add', '-A'); git(work, 'commit', '-q', '-m', 'first'); git(work, 'push', '-q', '-u', 'origin', 'main');
git(tmp, 'clone', '-q', origin, hub);
const read = (file: string) => readFileSync(join(hub, file), 'utf8');

test('the hub fast-forwards to what was pushed', () => {
  assert.deepEqual(pullOnce(hub), { state: 'current' });
  push('a.txt', '2'); push('scripts/pages.ts', '// new');
  const p = pullOnce(hub);
  assert.equal(p.state, 'updated'); if (p.state !== 'updated') return;
  assert.equal(p.commits, 2); assert.equal(p.scripts, true); assert.deepEqual(p.stashed, []);
  assert.equal(read('a.txt'), '2');
});

test('local changes to other files ride along; a change the new commits touch stops the pull, untouched', () => {
  put(hub, 'notes.md', 'mine');
  push('a.txt', '3');
  assert.equal(pullOnce(hub).state, 'updated'); assert.equal(read('notes.md'), 'mine'); assert.equal(read('a.txt'), '3');
  push('notes.md', 'theirs');
  const p = pullOnce(hub);
  assert.equal(p.state, 'blocked'); if (p.state === 'blocked') assert.deepEqual(p.files, ['notes.md']);
  assert.equal(read('notes.md'), 'mine');                               // nothing moved, nothing lost
  git(hub, 'checkout', '--', 'notes.md'); assert.equal(pullOnce(hub).state, 'updated');
});

test('the roadmap files this computer rewrote are stashed, never dropped, so the hub keeps following', () => {
  put(hub, 'library/x/releases.json', '{"v":"hub read"}'); put(hub, 'library/x/one/release.json', '{"v":"hub read"}');
  push('library/x/releases.json', '{"v":2}');
  const p = pullOnce(hub);
  assert.equal(p.state, 'updated'); if (p.state !== 'updated') return;
  assert.deepEqual(p.stashed, ['library/x/releases.json']);
  assert.equal(read('library/x/releases.json'), '{"v":2}');
  assert.equal(read('library/x/one/release.json'), '{"v":"hub read"}'); // not touched by the new commit: left as it was
  assert.match(git(hub, 'stash', 'list'), /hub: roadmap files before pull/);
  assert.match(git(hub, 'show', 'stash@{0}:library/x/releases.json'), /hub read/);
});

test('local commits and other branches are left alone', () => {
  put(hub, 'b.txt', 'local'); git(hub, 'add', '-A'); git(hub, 'commit', '-q', '-m', 'local');
  push('a.txt', '4');
  const p = pullOnce(hub); assert.equal(p.state, 'blocked'); if (p.state === 'blocked') assert.match(p.why, /1 local commit not pushed/);
  git(hub, 'checkout', '-q', '-b', 'side');
  const q = pullOnce(hub); assert.equal(q.state, 'blocked'); if (q.state === 'blocked') assert.equal(q.why, 'not on main');
});

// the hub's folder: code from git, library/ and at/ from rsync
const folder = join(tmp, 'hub-folder');
test('the hub folder is a clone whose library/ and at/ git leaves alone', () => {
  git(hub, 'checkout', '-q', 'main'); git(hub, 'reset', '-q', '--hard', 'origin/main');
  put(work, 'at/android/one/t.py', 'x'); push('scripts/s.ts', '1');
  git(work, 'pull', '-q');
  assert.ok(setupHubFolder(folder, work).length);
  assert.ok(existsSync(join(folder, 'scripts', 's.ts'))); assert.ok(!existsSync(join(folder, 'library'))); assert.ok(!existsSync(join(folder, 'at')));
  assert.equal(git(folder, 'remote', 'get-url', 'origin'), git(work, 'remote', 'get-url', 'origin'));
  assert.deepEqual(setupHubFolder(folder, work), []);                    // again: nothing to do
});

test('a push sends every file, ignored ones too, never deletes and never replaces a newer file', () => {
  put(work, 'library/x/one/android/runs/r1/screenshots/a.png', 'png'); put(work, 'library/x/one/android/runs/r1/logs/app.log', 'log');
  put(work, 'library/x/one/android/runs/r1/.session', 's'); put(work, 'library/x/build.apk', 'apk');
  const p = pushOnce({ from: work, to: folder });
  assert.equal(p.ok, true); assert.ok((p.files ?? 0) >= 5);
  const at = (f: string) => join(folder, f);
  assert.equal(readFileSync(at('library/x/one/android/runs/r1/screenshots/a.png'), 'utf8'), 'png');
  assert.equal(readFileSync(at('library/x/one/android/runs/r1/logs/app.log'), 'utf8'), 'log');
  assert.ok(existsSync(at('at/android/one/t.py'))); assert.ok(!existsSync(at('library/x/build.apk'))); assert.ok(!existsSync(at('library/x/one/android/runs/r1/.session')));
  assert.equal(pushMarks(folder).length, 1);
  // newer on the hub (another computer's later result): kept; older on the hub: replaced; gone here: still there
  writeFileSync(at('library/x/releases.json'), 'newer on hub'); utimesSync(at('library/x/releases.json'), new Date(), new Date(Date.now() + 60_000));
  put(work, 'notes.md', 'unrelated'); put(work, 'library/x/one/release.json', 'fresh'); utimesSync(join(work, 'library/x/one/release.json'), new Date(), new Date(Date.now() + 120_000));
  const dry = pushOnce({ from: work, to: folder, dryRun: true }); assert.equal(dry.ok, true);
  assert.notEqual(readFileSync(at('library/x/one/release.json'), 'utf8'), 'fresh');                 // a dry run moves nothing
  assert.equal(pushOnce({ from: work, to: folder, scope: 'x/one' }).ok, true);
  assert.equal(readFileSync(at('library/x/one/release.json'), 'utf8'), 'fresh');
  assert.equal(readFileSync(at('library/x/releases.json'), 'utf8'), 'newer on hub');
  assert.equal(pushOnce({ from: work, to: folder }).ok, true);
  assert.equal(readFileSync(at('library/x/releases.json'), 'utf8'), 'newer on hub');
  // git still follows main there, and never touches what rsync put in
  push('scripts/s.ts', '2'); push('library/x/releases.json', '{"v":"committed later"}');
  assert.equal(pullOnce(folder).state, 'updated');
  assert.equal(readFileSync(at('scripts/s.ts'), 'utf8'), '2'); assert.equal(readFileSync(at('library/x/releases.json'), 'utf8'), 'newer on hub');
  assert.equal(pushOnce({ from: folder, to: folder }).ok, false); assert.equal(pushOnce({ from: work, to: folder, scope: '../x' }).ok, false);
});
