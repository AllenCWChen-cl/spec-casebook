// Install the software this computer lacks for the repo (user, 2026-12-24: the `install` skill).
// Usage:
//   node scripts/install.ts                     the plan for everything this OS can use: what is here, what is missing
//                                               and the command for each missing thing. Nothing is installed.
//   node scripts/install.ts <part> [<part> …]   the same for those parts only: a capability id of capabilities.ts
//                                               (table, run-android, run-ios, ebugs, qr, design, hub, dashboard, at …),
//                                               a skill's name, or base, sync, android, ios, phones, pages
//   … --apply                                   install what is missing, in order. A step that fails is reported and
//                                               the other tools still go on; what needs the failed one is left.
//                                               Only missing tools are touched: nothing installed is upgraded or removed
//   … --accept-licenses                         also run the steps that accept a licence in the person's name (the
//                                               Android SDK licences, a winget package agreement): only on their yes
//   … --skip <item>[,<item>]                    leave these tools out (ids as the plan prints them)
//   … --platform ios|android                    for the parts that run on either phone (qr, design, mui): only that
//                                               phone's tools. Without it a Mac gets both, another computer Android's
//   … --json                                    the plan as JSON (for the skill)
//   … --os darwin|win32|linux                   the plan a new computer of that OS would get (no --apply)
//   node scripts/install.ts --list              every part, and the tools it needs
// Software only. Sign-ins, tokens, phones and anything with a password stay the person's: the plan ends with the ones
// the chosen parts still lack (from capabilities.ts; how to get each: capabilities/references/guides-accounts.md).
// What a part needs is not kept here: CAPS in capabilities.ts says which checks a capability needs, CHECK_ITEMS below
// says which tools stand behind a check. A new check there gets its line here (scripts/test/install.test.ts holds it).
// The Windows and Linux recipes are written from each tool's own instructions and are not run by the tests on a Mac.
import { run } from './capabilities.ts';
import { CAPS, readiness, type Capability, type Check, type Phone } from './lib/capabilities.ts';
import { findRsync } from './lib/rsync.ts';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export type OS = 'darwin' | 'win32' | 'linux';
/** os: the system the plan is for; real: it is this computer (else nothing is probed); accept: licences may be accepted;
 *  phone: the one phone the plan is for, where a part runs on either */
type Ctx = { os: OS; real: boolean; accept: boolean; phone?: Phone };
/** cmd: a command line this script runs with --apply (unless `unless` says it is done; `license`: only with the person's
 *  yes; `after`: what to tell them once it ran). hand: something only the person can do. */
type Cmd = { cmd: string | ((c: Ctx) => string); via?: 'brew' | 'winget'; license?: string; unless?: () => boolean; after?: string };
type Step = Cmd | { hand: string };
export type Item = { id: string; label: string; why: string; size?: string; needs?: string[]; present: () => string | null; on: Partial<Record<OS, Step[]>> };

const ROOT = join(import.meta.dirname, '..'), HOME = homedir(), WIN = process.platform === 'win32', MAC = process.platform === 'darwin', env = process.env;
const q = (p: string) => /\s/.test(p) && !/^"/.test(p) ? `"${p}"` : p;
const ls = (d: string) => { try { return readdirSync(d); } catch { return []; } };
/** A command line's output when it ends well, else null. Run from the repo, through the system's shell. */
const sh = (line: string, timeout = 30_000): string | null => { const r = spawnSync(line, { shell: true, cwd: ROOT, encoding: 'utf8', timeout, windowsHide: true }); return r.status === 0 ? (r.stdout || r.stderr || '').trim() : null; };
// Windows: a tool installed a minute ago is not on this terminal's PATH yet, so it is also looked for where its installer puts it
const winDirs = () => [env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Microsoft', 'WinGet', 'Links'), env.ProgramFiles && join(env.ProgramFiles, 'Git', 'cmd'),
  env.ProgramFiles && join(env.ProgramFiles, 'nodejs'), env.APPDATA && join(env.APPDATA, 'npm')].filter((d): d is string => !!d);
/** A tool as this process can start it (its name, or on Windows its full path), with what it answers to `probe`. */
function find(name: string, probe = '--version'): { cmd: string; out: string } | null {
  const out = sh(`${name} ${probe}`); if (out !== null) return { cmd: name, out };
  if (WIN) for (const d of winDirs()) for (const ext of ['.exe', '.cmd']) { const p = join(d, name + ext), o = existsSync(p) ? sh(`${q(p)} ${probe}`) : null; if (o !== null) return { cmd: q(p), out: o }; }
  return null;
}
const first = (s: string) => s.split('\n')[0].trim().slice(0, 70);
// What a step runs with. Homebrew is told to leave what is installed alone: without these, `brew install` of something
// already there upgrades it, and any install may clean up old versions and caches (seen 2026-12-24, on the first test).
const STEP_ENV = { ...env, HOMEBREW_NO_INSTALL_UPGRADE: '1', HOMEBREW_NO_INSTALL_CLEANUP: '1' };

// ---- where things are -------------------------------------------------------------------------------------------
const VENV = WIN ? join('.venv', 'Scripts', 'python.exe') : join('.venv', 'bin', 'python');
/** A real Python 3 (on Windows `python3` is the Store's stub: lib/python.ts). */
function python(): { cmd: string; out: string } | null {
  const dirs = WIN ? [env.LOCALAPPDATA && join(env.LOCALAPPDATA, 'Programs', 'Python'), env.ProgramFiles].filter((d): d is string => !!d) : [];
  const installed = dirs.flatMap(d => ls(d).filter(n => /^Python3\d+$/i.test(n)).sort().reverse().map(n => q(join(d, n, 'python.exe'))));
  for (const cmd of WIN ? ['python', 'py -3', ...installed] : ['python3']) { const out = sh(`${cmd} -c "import sys; print(sys.version.split()[0])"`); if (out && /^3\./.test(out)) return { cmd, out }; }
  return null;
}
/** The JDK the Android scripts will use: JAVA_HOME, else where the recipes below put one. */
function javaHome(): string | null {
  const ok = (h?: string | null) => !!h && existsSync(join(h, 'bin', WIN ? 'java.exe' : 'java'));
  if (ok(env.JAVA_HOME)) return env.JAVA_HOME!;
  if (MAC) for (const p of ['/opt/homebrew/opt/openjdk@17', '/usr/local/opt/openjdk@17']) { const h = join(p, 'libexec', 'openjdk.jdk', 'Contents', 'Home'); if (ok(h)) return h; }
  if (WIN && env.ProgramFiles) for (const base of ['Eclipse Adoptium', 'Java', 'Microsoft'].map(b => join(env.ProgramFiles!, b))) for (const d of ls(base).sort().reverse()) if (/^jdk-?(1[7-9]|[2-9]\d)/.test(d) && ok(join(base, d))) return join(base, d);
  return null;
}
const SDK_DEFAULT = MAC ? join(HOME, 'Library', 'Android', 'sdk') : WIN ? join(env.LOCALAPPDATA ?? HOME, 'Android', 'Sdk') : join(HOME, 'Android', 'Sdk');
const sdkDir = () => env.ANDROID_HOME ?? env.ANDROID_SDK_ROOT ?? SDK_DEFAULT;
const newest = (d: string, ok: (name: string) => boolean) => ls(d).filter(ok).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop();
const appiumDriver = (name: string) => { try { return `${name} ${JSON.parse(readFileSync(join(env.APPIUM_HOME ?? join(HOME, '.appium'), 'node_modules', `appium-${name}-driver`, 'package.json'), 'utf8')).version}`; } catch { return null; } };
const MSYS_BASH = `${env.SystemDrive || 'C:'}\\msys64\\usr\\bin\\bash.exe`;

// ---- the recipes ------------------------------------------------------------------------------------------------
const brew = (what: string, more: Partial<Cmd> = {}): Step => ({ cmd: `brew install ${what}`, via: 'brew', ...more });
// --source winget keeps the Store's own agreement out of it; a package agreement is accepted only with --accept-licenses
const winget = (id: string, more: Partial<Cmd> = {}): Step => ({ via: 'winget', ...more,
  cmd: c => `winget install -e --id ${id} --source winget --disable-interactivity${c.accept ? ' --accept-source-agreements --accept-package-agreements' : ''}` });
const hand = (text: string): Step => ({ hand: text });
const everywhere = (steps: (os: OS) => Step[]): Record<OS, Step[]> => ({ darwin: steps('darwin'), win32: steps('win32'), linux: steps('linux') });
const sdkmanager = (packages: string) => (c: Ctx) =>
  `JAVA_HOME="${(c.real && javaHome()) || '/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home'}" sdkmanager --sdk_root="${c.real ? sdkDir() : '$HOME/Library/Android/sdk'}" ${packages}`;
const SDK_LICENCES = 'the Android SDK licences (to read them: sdkmanager --licenses)';
const SDK_BY_HAND = 'In Android Studio › SDK Manager › SDK Tools, tick Android SDK Build-Tools and Android SDK Command-line Tools; then set ANDROID_HOME to the SDK folder and JAVA_HOME to the JDK (README › Setup 4b)';

/** Every tool the repo uses, in the order they are installed. `on` has no entry for an OS the tool is not used on. */
export const ITEMS: Item[] = [
  { id: 'brew', label: 'Homebrew', why: 'installs the other tools on a Mac', present: () => find('brew')?.out.split('\n')[0] ?? null,
    on: { darwin: [hand('Install Homebrew from https://brew.sh (its installer asks for your Mac password), then run this again')] } },
  { id: 'winget', label: 'winget', why: 'installs the other tools on Windows', present: () => find('winget')?.out ?? null,
    on: { win32: [hand('Install "App Installer" from the Microsoft Store (it brings winget), then run this again')] } },
  { id: 'node', label: 'Node 22.18 or newer', why: 'runs every script', present: () => { const [a, b] = process.versions.node.split('.').map(Number); return a > 22 || (a === 22 && b >= 18) ? process.versions.node : null; },
    on: { darwin: [brew('node')], win32: [winget('OpenJS.NodeJS.LTS')], linux: [hand('Install Node 22.18 or newer from https://nodejs.org or your package manager')] } },
  { id: 'git', label: 'Git', why: 'gets the repo and its updates', present: () => { const g = find('git'); return g && first(g.out); },
    on: { darwin: [brew('git')], win32: [winget('Git.Git')], linux: [hand('sudo apt install git')] } },
  { id: 'npm-packages', label: 'The repo\'s npm packages', why: 'spec PDFs, Excel exports, the type check', needs: ['node'],
    present: () => { try { const p = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')), all = Object.keys({ ...p.dependencies, ...p.devDependencies });
      return all.every(d => existsSync(join(ROOT, 'node_modules', d, 'package.json'))) ? `${all.length} packages in node_modules` : null; } catch { return null; } },
    on: everywhere(() => [{ cmd: 'npm install' }]) },
  { id: 'python', label: 'Python 3', why: 'eBug sheets, Figma and design-check images', present: () => { const p = python(); return p && `${p.out} (${p.cmd})`; },
    on: { darwin: [brew('python')], win32: [winget('Python.Python.3.12')], linux: [hand('sudo apt install python3 python3-venv')] } },
  { id: 'pillow', label: 'Pillow, in the repo\'s own .venv', why: 'the Python scripts draw and measure images with it', needs: ['python'],
    present: () => { const py = env.SPEC_AGENT_V2_PYTHON ? q(env.SPEC_AGENT_V2_PYTHON) : existsSync(join(ROOT, VENV)) ? VENV : python()?.cmd, v = py ? sh(`${py} -c "import PIL; print(PIL.__version__)"`) : null;
      return v ? `Pillow ${v} (${py === VENV ? '.venv' : py})` : null; },
    on: everywhere(os => [
      { cmd: c => `${(c.real && python()?.cmd) || (os === 'win32' ? 'python' : 'python3')} -m venv .venv`, unless: () => existsSync(join(ROOT, VENV)) },
      { cmd: `${os === 'win32' ? '.venv\\Scripts\\python.exe' : '.venv/bin/python'} -m pip install -r requirements.txt` }]) },
  { id: 'rsync', label: 'rsync, with the ssh that belongs to it', why: 'sends this computer\'s files to the hub',
    present: () => { const r = findRsync(); return !r ? null : !WIN ? (find('ssh', '-V') ? 'rsync and ssh on PATH' : null) : r.ssh ? `${r.bin}, ssh beside it` : null; },
    on: { darwin: [brew('rsync')], linux: [hand('sudo apt install rsync openssh-client')],
      // MSYS2: Windows has no rsync of its own, and its own ssh cannot carry one (lib/rsync.ts). hub.ts finds it there: PATH is not touched
      win32: [winget('MSYS2.MSYS2', { unless: () => existsSync(MSYS_BASH) }),
        { cmd: `${MSYS_BASH} -lc "pacman -S --noconfirm --needed rsync openssh"`, after: 'If pacman could not find a package, update MSYS2 once (open "MSYS2 MSYS" from the Start menu, run: pacman -Syu) and run this again.' }] } },
  { id: 'xcode-clt', label: 'Xcode command line tools (swift)', why: 'reads the text of new spec boards (Apple Vision)', present: () => sh('xcode-select -p') && (find('swift')?.out.split('\n')[0].slice(0, 60) ?? null),
    on: { darwin: [{ cmd: 'xcode-select --install', after: 'A macOS window opened: choose Install there, wait for it to finish, then run this again.' }] } },
  { id: 'xcode', label: 'Xcode', why: 'builds the driver app onto the iPhone', size: 'about 12 GB', present: () => { const x = sh('xcodebuild -version'); return x && first(x); },
    on: { darwin: [hand('Install Xcode from the App Store (your Apple ID), open it once, and sign in under Xcode › Settings › Accounts with an Apple ID in the team that signs the driver app (README › Setup 4)')] } },
  { id: 'appium', label: 'Appium', why: 'drives the phone', needs: ['node'], present: () => { const a = find('appium'); return a && first(a.out); },
    on: everywhere(() => [{ cmd: 'npm install -g appium' }]) },
  { id: 'appium-xcuitest', label: 'Appium\'s iPhone driver', why: 'iPhone runs', needs: ['appium'], present: () => appiumDriver('xcuitest'),
    on: { darwin: [{ cmd: 'appium driver install xcuitest' }] } },
  { id: 'adb', label: 'Android platform-tools', why: 'talks to the Android phone over USB',
    present: () => { const a = find('adb', 'version'), own = join(sdkDir(), 'platform-tools', WIN ? 'adb.exe' : 'adb'); return a ? first(a.out) : existsSync(own) ? own : null; },
    on: { darwin: [brew('--cask android-platform-tools')], win32: [winget('Google.PlatformTools')], linux: [hand('sudo apt install android-sdk-platform-tools')] } },
  { id: 'java', label: 'Java 17', why: 'Appium\'s Android driver and the Android SDK tools run on it', present: () => { const h = javaHome(); return h ? `JDK at ${h}` : null; },
    on: { darwin: [brew('openjdk@17')], linux: [hand('sudo apt install openjdk-17-jdk, and set JAVA_HOME to it')],
      win32: [winget('EclipseAdoptium.Temurin.17.JDK', { after: 'Set JAVA_HOME to the new JDK folder (under Program Files\\Eclipse Adoptium): the Android scripts read it.' })] } },
  { id: 'android-sdk', label: 'Android SDK build-tools', why: 'Appium\'s Android driver signs its helper apps with them; the MUI phase reads an app\'s strings', needs: ['java'], size: 'about 300 MB',
    present: () => { const d = join(sdkDir(), 'build-tools'), v = newest(d, n => existsSync(join(d, n, WIN ? 'aapt2.exe' : 'aapt2'))); return v ? `build-tools ${v} in ${sdkDir()}` : null; },
    on: { darwin: [brew('--cask android-commandlinetools', { unless: () => sh('command -v sdkmanager') !== null }),   // asked by name: running it needs Java
        { cmd: c => `yes | ${sdkmanager('--licenses')(c)} > /dev/null`, license: SDK_LICENCES },
        { cmd: sdkmanager('"platform-tools" "build-tools;35.0.0"') }],
      win32: [hand(SDK_BY_HAND)], linux: [hand(SDK_BY_HAND)] } },
  { id: 'appium-uiautomator2', label: 'Appium\'s Android driver', why: 'Android runs', needs: ['appium'], present: () => appiumDriver('uiautomator2'),
    on: everywhere(() => [{ cmd: 'appium driver install uiautomator2' }]) },
  { id: 'android-ndk', label: 'An Android SDK platform and the NDK', why: 'the design check on Android builds its view reader with them', needs: ['android-sdk'], size: 'about 2 GB',
    present: () => { const p = newest(join(sdkDir(), 'platforms'), n => Number(n.replace('android-', '')) >= 31), n = newest(join(sdkDir(), 'ndk'), () => true); return p && n ? `${p}, NDK ${n}` : null; },
    on: { darwin: [{ cmd: sdkmanager('"platforms;android-35" "ndk;28.2.13676358"') }],
      win32: [hand('In Android Studio › SDK Manager, add an SDK Platform (API 31 or newer) and, under SDK Tools, the NDK')], linux: [hand('With sdkmanager: "platforms;android-35" "ndk;28.2.13676358"')] } },
  { id: 'ffmpeg', label: 'ffmpeg', why: 'cuts frames from a recorded drag; joins screenshots for one look', present: () => { const f = find('ffmpeg', '-version'); return f && first(f.out); },
    on: { darwin: [brew('ffmpeg')], win32: [winget('Gyan.FFmpeg')], linux: [hand('sudo apt install ffmpeg')] } },
];
const ITEM = new Map(ITEMS.map(i => [i.id, i]));

/** The tools behind each check of capabilities.ts. Empty: nothing to install (the person's account, sign-in, phone or
 *  choice, or the computer itself). Every check has a line: a new check without one fails the tests. */
export const CHECK_ITEMS: Record<string, string[]> = {
  node: ['node'], deps: ['npm-packages'], python: ['python', 'pillow'], swift: ['xcode-clt'], hubSend: ['rsync'], appium: ['appium'],
  xcode: ['xcode'], xcuitest: ['appium-xcuitest'],
  adb: ['adb'], uiautomator2: ['java', 'android-sdk', 'appium-uiautomator2'], aapt2: ['android-sdk'],
  macos: [], iphone: [], wda: [], ecl: [], figmaMcp: [], figmaDesign: [], atlassianMcp: [], figmaToken: [], atCreds: [], hubNamed: [], hubPages: [],
};
/** Tools a capability uses that no check of capabilities.ts stands for (all optional: the work goes on without them). */
export const EXTRA: Record<string, string[]> = {
  'run-android': ['ffmpeg'], 'run-ios': ['ffmpeg'], mui: ['ffmpeg'], qr: ['ffmpeg'], design: ['ffmpeg'],
};
/** …and the ones only its Android side uses. */
export const EXTRA_ANDROID: Record<string, string[]> = { design: ['android-ndk'] };
const ALWAYS = ['node', 'git'];
/** `base`: what every part starts from (the guides' "base set-up"). */
export const BASE = ['node', 'git', 'npm-packages', 'python', 'pillow'];
/** Other words a part goes by: a skill's name, or how people say it. */
export const ALIASES: Record<string, string[]> = {
  sync: ['hub'], push: ['hub'], rsync: ['hub'], pages: ['dashboard'], android: ['run-android'], ios: ['run-ios'], iphone: ['run-ios'], phones: ['run-android', 'run-ios'],
  'spec-agent-v2': ['table', 'jira', 'figma-changes', 'pm-questions', 'run-android', 'run-ios', 'mui', 'run-comparison'], 'ebug-draft-generator': ['ebugs'], 'ebug-tr-filer': ['ebugs'], ebug: ['ebugs'],
  'qa-report': ['qr'], figma: ['design', 'figma-data'], 'at-conversion': ['at'], 'domain-knowledge': ['knowledge'], 'crash-rate': ['crash'], 'cs-report': ['cs'], capabilities: ['install'],
};

/** The capability ids the words name; `base` is kept apart; a word that names nothing is returned as unknown. */
export function resolveParts(words: string[]): { caps: string[]; base: boolean; unknown: string[] } {
  const caps = new Set<string>(), unknown: string[] = []; let base = false;
  for (const w of words.map(x => x.toLowerCase())) {
    if (w === 'base') base = true;
    else if (CAPS.some(c => c.id === w)) caps.add(w);
    else if (ALIASES[w]) for (const c of ALIASES[w]) caps.add(c);
    else unknown.push(w);
  }
  return { caps: CAPS.map(c => c.id).filter(id => caps.has(id)), base, unknown };
}

const ABSENT = (id: string): Check => ({ id, label: id, ok: false, detail: '', fix: '' });
/** What readiness() asks of a computer for a capability: one set of checks, or one per phone it runs on (only
 *  `phone`'s when one is named; none when it runs on the other phone only). Asked of readiness() itself, so the
 *  installer and the readiness check can never name different things. */
export function asks(c: Capability, phone?: Phone): { phone?: Phone; need: string[]; optional: string[] }[] {
  const of = (p?: Phone) => { const r = readiness(c, ABSENT, p); return { phone: p, need: r.missing.map(m => m.id), optional: r.optional_missing.map(m => m.id) }; };
  if (!c.phone) return phone === 'ios' && c.id === 'mui-strings' ? [] : [of()];   // that one reads Android builds (as capabilities.ts has it)
  return (c.phone === 'both' ? ['android', 'ios'] as const : [c.phone]).filter(p => !phone || p === phone).map(of);
}
/** …and the sets this OS can serve: an iPhone's need a Mac. */
const served = (c: Capability, os: OS, phone?: Phone) => asks(c, phone).filter(s => os === 'darwin' || !s.need.includes('macos'));

export type Want = { id: string; optional: boolean; for: string[] };
/** The tools the capabilities need on an OS, in install order, and the capabilities left out there. A part that runs
 *  on either phone gets both phones' tools on a Mac and Android's elsewhere, or only `phone`'s when one is named. */
export function wanted(capIds: string[], os: OS, base = false, phone?: Phone): { items: Want[]; skipped: { id: string; why: string }[] } {
  const got = new Map<string, Want>(), skipped: { id: string; why: string }[] = [];
  const add = (ids: string[], optional: boolean, cap: string) => { for (const id of ids) { const w = got.get(id) ?? { id, optional: true, for: [] }; w.optional &&= optional; if (!w.for.includes(cap)) w.for.push(cap); got.set(id, w); } };
  if (base) add(BASE, false, 'base');
  for (const id of capIds) {
    const c = CAPS.find(x => x.id === id); if (!c) continue;
    if (!asks(c, phone).length) { skipped.push({ id, why: phone === 'ios' ? 'is for Android only' : 'is for the iPhone only' }); continue; }
    const sets = served(c, os, phone);
    if (!sets.length) { skipped.push({ id, why: 'needs a Mac' }); continue; }
    add(ALWAYS, false, id);
    for (const s of sets) { for (const k of s.need) add(CHECK_ITEMS[k] ?? [], false, id); for (const k of s.optional) add(CHECK_ITEMS[k] ?? [], true, id); }
    add(EXTRA[id] ?? [], true, id);
    if (sets.some(s => s.phone === 'android')) add(EXTRA_ANDROID[id] ?? [], true, id);
  }
  // what a tool itself needs comes with it, as needed as the tool is
  for (let grew = true; grew;) { grew = false; for (const w of [...got.values()]) for (const n of ITEM.get(w.id)?.needs ?? []) { const had = got.get(n); if (!had || (had.optional && !w.optional)) { add([n], w.optional, w.for[0]); grew = true; } } }
  return { items: ITEMS.filter(i => got.has(i.id) && i.on[os]).map(i => got.get(i.id)!), skipped };
}

export type PlanStep = { cmd?: string; hand?: string; license?: string; after?: string };
export type PlanItem = Want & { label: string; why: string; size?: string; state: 'present' | 'missing'; detail: string; steps: PlanStep[] };
/** The plan: each wanted tool, whether it is here, and the steps for one that is not. With `real` false nothing is
 *  probed and every tool counts as missing (the plan of a new computer). The package manager is added when a step uses it. */
export function plan(capIds: string[], c: Ctx, base = false, skip: string[] = []): { items: PlanItem[]; skipped: { id: string; why: string }[] } {
  const w = wanted(capIds, c.os, base, c.phone), out: PlanItem[] = [];
  const stepsOf = (i: Item): PlanStep[] => (i.on[c.os] ?? []).filter(s => 'hand' in s || !c.real || !s.unless?.()).map(s => 'hand' in s ? { hand: s.hand }
    : { cmd: typeof s.cmd === 'function' ? s.cmd(c) : s.cmd, ...(s.license ? { license: s.license } : {}), ...(s.after ? { after: s.after } : {}) });
  const one = (x: Want): PlanItem => { const i = ITEM.get(x.id)!, detail = c.real ? i.present() : x.id === 'node' ? process.versions.node : null;
    return { ...x, label: i.label, why: i.why, ...(i.size ? { size: i.size } : {}), state: detail ? 'present' : 'missing', detail: detail ?? 'missing', steps: detail ? [] : stepsOf(i) }; };
  for (const x of w.items.filter(x => !skip.includes(x.id))) out.push(one(x));
  // the package manager a missing tool is installed with: asked for only on this computer (a new one is taken to have it)
  if (c.real) for (const via of ['brew', 'winget'] as const) {
    const users = out.filter(p => p.state === 'missing' && (ITEM.get(p.id)!.on[c.os] ?? []).some(s => 'via' in s && s.via === via));
    if (users.length && ITEM.get(via)!.on[c.os]) out.unshift(one({ id: via, optional: users.every(u => u.optional), for: [...new Set(users.flatMap(u => u.for))] }));
  }
  return { items: out, skipped: w.skipped };
}

/** What the chosen capabilities still lack that is not software: the checks that fail though their tools are here. */
function yours(capIds: string[], skipped: string[], present: Set<string>, phone?: Phone): { id: string; label: string; detail: string; fix: string; for: string[] }[] {
  const out = new Map<string, { id: string; label: string; detail: string; fix: string; for: string[] }>(), os = process.platform as OS;
  for (const c of CAPS.filter(x => capIds.includes(x.id) && !skipped.includes(x.id))) for (const k of new Set(served(c, os, phone).flatMap(s => [...s.need, ...s.optional]))) {
    if (k === 'macos' || !(CHECK_ITEMS[k] ?? []).every(i => present.has(i) || !ITEM.get(i)?.on[os])) continue;
    const had = out.get(k); if (had) { had.for.push(c.id); continue; }
    const r = run(k); if (!r.ok) out.set(k, { id: k, label: r.label, detail: r.detail, fix: r.fix, for: [c.id] });
  }
  return [...out.values()];
}

if (import.meta.main) {
  const argv = process.argv.slice(2), flag = (f: string) => argv.includes(f), value = (f: string) => { const i = argv.indexOf(f); return i >= 0 ? argv[i + 1] : undefined; };
  const words = argv.filter((a, i) => !a.startsWith('--') && !['--os', '--skip', '--platform'].includes(argv[i - 1]));
  const os = (value('--os') ?? process.platform) as OS, real = os === process.platform, apply = flag('--apply'), skip = (value('--skip') ?? '').split(',').filter(Boolean);
  const OS_NAME: Record<OS, string> = { darwin: 'macOS', win32: 'Windows', linux: 'Linux' };
  if (!OS_NAME[os]) { console.error(`Not an OS this repo is set up on: ${os} (darwin, win32 or linux).`); process.exit(2); }
  if (apply && !real) { console.error('--apply installs on this computer: leave out --os.'); process.exit(2); }
  const phone = value('--platform') as Phone | undefined;
  if (argv.includes('--platform') && phone !== 'ios' && phone !== 'android') { console.error('--platform is ios or android.'); process.exit(2); }
  const badSkip = skip.filter(s => !ITEM.has(s)); if (badSkip.length) { console.error(`--skip: no such tool: ${badSkip.join(', ')}. Tools: ${ITEMS.map(i => i.id).join(', ')}`); process.exit(2); }

  if (flag('--list')) {
    console.log(`Parts, and the tools each needs on ${OS_NAME[os]} (in brackets: used when present, not required):\n`);
    console.log(`  ${'base'.padEnd(15)} ${BASE.join(', ')}`);
    for (const c of CAPS) { const w = wanted([c.id], os, false, phone); console.log(`  ${c.id.padEnd(15)} ${w.skipped.length ? w.skipped[0].why : w.items.map(x => x.optional ? `(${x.id})` : x.id).join(', ')}`); }
    console.log(`\nOther names: ${Object.entries(ALIASES).map(([a, to]) => `${a} = ${to.join(' + ')}`).join('; ')}`);
    console.log('No part named: everything above that this OS can use.');
    process.exit(0);
  }

  const named = resolveParts(words);
  if (named.unknown.length) { console.error(`No such part: ${named.unknown.join(', ')}. Parts: base, ${CAPS.map(c => c.id).join(', ')}; also ${Object.keys(ALIASES).join(', ')}  (node scripts/install.ts --list)`); process.exit(2); }
  const all = !words.length, caps = all ? CAPS.map(c => c.id) : named.caps, base = all || named.base;
  const ctx: Ctx = { os, real, accept: flag('--accept-licenses'), phone };
  const title = (all ? `everything this ${real ? 'computer' : 'OS'} can use` : [...(named.base ? ['base'] : []), ...caps].join(', ')) + (phone ? `, ${phone === 'ios' ? 'iPhone' : 'Android'} side only` : '');
  const again = `node scripts/install.ts${words.length ? ` ${words.join(' ')}` : ''}${skip.length ? ` --skip ${skip.join(',')}` : ''}${phone ? ` --platform ${phone}` : ''}`;

  const show = (p: ReturnType<typeof plan>, done?: Map<string, string>) => {
    for (const i of p.items) {
      const mark = i.state === 'present' ? '✓' : i.steps.every(s => s.hand) ? '✋' : '✗', used = `${i.optional ? 'optional, ' : ''}for ${i.for.length > 4 ? `${i.for.slice(0, 4).join(', ')} +${i.for.length - 4}` : i.for.join(', ')}`;
      console.log(`  ${mark} ${i.label}  [${i.id}]  ${i.state === 'present' ? `${i.detail}${done?.has(i.id) ? '   (installed now)' : ''}` : `missing${i.size ? `, ${i.size}` : ''} (${used}): ${i.why}`}`);
      if (done?.has(i.id) && (i.state === 'missing' || /\n/.test(done.get(i.id)!))) console.log(`      ${done.get(i.id)!.replace(/^installed\n\s*/, '')}`);
      if (!done) for (const s of i.steps) console.log(s.hand ? `      yours to do: ${s.hand}` : `      $ ${s.cmd}${s.license && !ctx.accept ? `\n        (accepts ${s.license}: run only with the person's yes, as --accept-licenses)` : ''}`);
    }
    for (const s of p.skipped) console.log(`  – ${CAPS.find(c => c.id === s.id)?.name ?? s.id}  [${s.id}]: ${s.why}; nothing is installed for it here`);
  };

  let p = plan(caps, ctx, base, skip);
  if (flag('--json') && !apply) {
    const mine = real ? yours(caps, p.skipped.map(s => s.id), new Set(p.items.filter(i => i.state === 'present').map(i => i.id)), phone) : [];
    console.log(JSON.stringify({ os, ...(phone ? { platform: phone } : {}), parts: all ? 'everything' : [...(named.base ? ['base'] : []), ...caps], items: p.items, not_on_this_os: p.skipped, yours: mine, apply: `${again} --apply` }, null, 1));
    process.exit(0);
  }
  console.log(`Install plan for ${title} (${OS_NAME[os]}${real ? '' : ', as a new computer'}):\n`);

  const done = new Map<string, string>(); let failed = false;
  if (apply) {
    const state = new Map(p.items.map(i => [i.id, i.state === 'present']));
    const here = (id: string) => state.get(id) ?? !!ITEM.get(id)?.present();   // a tool left out with --skip is asked directly
    for (const i of p.items.filter(x => x.state === 'missing')) {
      const item = ITEM.get(i.id)!, steps = item.on[os] ?? [];
      const lacks = [...(item.needs ?? []), ...(['brew', 'winget'] as const).filter(v => steps.some(s => 'via' in s && s.via === v))].filter(n => ITEM.get(n)?.on[os] && !here(n));
      if (lacks.length) { done.set(i.id, `not tried: ${lacks.map(n => ITEM.get(n)!.label).join(' and ')} first`); continue; }
      console.log(`\n── ${i.label}  [${i.id}]`);
      let note = '', told = '';
      for (const s of steps) {
        if ('hand' in s) { note = `yours to do: ${s.hand}`; break; }
        if (s.unless?.()) continue;
        const cmd = typeof s.cmd === 'function' ? s.cmd(ctx) : s.cmd;
        if (s.license && !ctx.accept) { note = `waiting for the person's yes to ${s.license}; then: ${again} --apply --accept-licenses`; break; }
        console.log(`$ ${cmd}`);
        const r = spawnSync(cmd, { shell: true, cwd: ROOT, stdio: 'inherit', timeout: 60 * 60_000, env: STEP_ENV });
        if (r.status !== 0) { failed = true; note = `failed (${r.error?.message ?? `exit ${r.status}`}): ${cmd}${s.after ? `\n      ${s.after}` : ''}`; break; }
        if (s.after) told = s.after;
      }
      const now = item.present(); state.set(i.id, !!now);
      done.set(i.id, now ? `installed${told ? `\n      ${told}` : ''}` : note || told || 'its steps ran, but this terminal does not see it yet: open a new terminal and run the same command again');
    }
    console.log('\nNow:\n');
    p = plan(caps, ctx, base, skip);
  }
  show(p, apply ? done : undefined);
  const missing = p.items.filter(i => i.state === 'missing');
  if (real) {
    const mine = yours(caps, p.skipped.map(s => s.id), new Set(p.items.filter(i => i.state === 'present').map(i => i.id)), phone);
    if (mine.length) { console.log('\nNot software, so yours to do (accounts and tokens: .claude/skills/capabilities/references/guides-accounts.md):'); for (const m of mine) console.log(`  • ${m.label} (${m.detail}), for ${m.for.join(', ')} → ${m.fix}`); }
  }
  if (!real && missing.some(i => i.steps.some(s => /^(brew|winget) /.test(s.cmd ?? '')))) console.log(os === 'win32' ? '\nThe winget commands need winget, which Windows 10 and 11 bring (the Store\'s "App Installer").' : '\nThe brew commands need Homebrew (https://brew.sh).');
  console.log(apply ? `\n${missing.length ? `${missing.length} still missing (above, with why).` : 'Everything asked for is installed.'} Readiness per capability: node scripts/capabilities.ts`
    : missing.length ? `\nNothing was installed. To install the ${missing.length} missing: ${again} --apply` : '\nNothing to install: every tool is here.');
  process.exit(failed ? 1 : 0);
}
