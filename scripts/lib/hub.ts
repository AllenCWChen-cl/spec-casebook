// The hub (user, 2026-12-11): one computer that hosts the pages for everyone, so the Dashboard there is complete.
//   - Which computer is the hub is that computer's own setting (settings.json › hub, outside the repo): it marks
//     itself with `node scripts/hub.ts on`, and nothing in git can make a computer a hub.
//   - Where the hub is, is committed: hub.json at the repo root holds only its address, so every checkout knows it
//     after a pull. The passcode is never in git; it is kept with the hub's setting and entered once per computer.
//   - Files are synced with rsync over SSH, not with git (user, 2026-12-11): every working computer sends its library/
//     and at/ folders (cases, results, run screenshots, logs, design boards and captures) straight to the hub with
//     `hub.ts push`, committed or not. Nothing is deleted on the hub and a file that is newer there is never replaced.
//   - The hub keeps them in its own folder (hub.json › folder, under the hub account's home), never in a working
//     checkout: a clone of this repo whose library/ and at/ git leaves alone (sparse checkout), so git only keeps the
//     hub's code on origin/main (pullOnce below) and rsync owns the data. The hub's pages server runs from that
//     folder (`hub.ts serve`): network sharing with the kept passcode, on the address's port, and it saves nothing.
// SPEC_AGENT_V2_HUB_FILE overrides hub.json's path (tests); the setting follows SPEC_AGENT_V2_SETTINGS.
import { STATE_HOME } from './legacy-names.ts';
import { ROOT } from './library.ts';
import { makePasscode } from './passcode.ts';
import { settingsFile } from './settings.ts';
import { execFileSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir, hostname, tmpdir, userInfo } from 'node:os';
import { dirname, join } from 'node:path';

export const DEFAULT_PORT = 4386;
export const hubFile = () => process.env.SPEC_AGENT_V2_HUB_FILE || join(ROOT, 'hub.json');
const json = (f: string): any => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return undefined; } };

/** An address as hub.json keeps it: http(s), a host, a port, no path. Undefined when it is not one. */
export function cleanAddress(text: string | undefined): string | undefined {
  if (!text) return undefined;
  try {
    const u = new URL(/^[a-z]+:\/\//i.test(text.trim()) ? text.trim() : `http://${text.trim()}`);
    if (!/^https?:$/.test(u.protocol) || !u.hostname || u.username || u.password) return undefined;
    return `${u.protocol}//${u.hostname}:${u.port || DEFAULT_PORT}/`;
  } catch { return undefined; }
}

/** The hub's address from the committed hub.json; undefined when the repo names no hub. */
export const hubAddress = (): string | undefined => cleanAddress(json(hubFile())?.address);
export const hubPort = (): number | undefined => { const a = hubAddress(); return a ? Number(new URL(a).port) : undefined; };

export const DEFAULT_FOLDER = 'spec-agent-v2-hub';
const cleanFolder = (f: unknown) => typeof f === 'string' && /^[\w.-]+(\/[\w.-]+)*$/.test(f) && !f.split('/').includes('..') ? f : DEFAULT_FOLDER;
const cleanSsh = (s: unknown) => typeof s === 'string' && /^[\w.-]+@[\w.-]+$/.test(s) ? s : undefined;
/** Where the hub keeps everyone's files, as a path under the hub account's home (hub.json › folder). */
export const hubFolderName = (): string => cleanFolder(json(hubFile())?.folder);
/** The same on the hub itself. */
export const hubFolder = (): string => join(homedir(), hubFolderName());
/** The account and host rsync signs in to (hub.json › ssh, `user@host`). */
export const hubSsh = (): string | undefined => cleanSsh(json(hubFile())?.ssh);

/** Write hub.json (a repo file: it reaches the other computers when it is committed and pushed). */
export function writeHubAddress(address: string, ssh?: string): string {
  const a = cleanAddress(address); if (!a) throw new Error(`Not an address: ${address} (expected e.g. http://my-mac.local:${DEFAULT_PORT})`);
  const login = cleanSsh(ssh) ?? (isOwnAddress(a) ? `${userInfo().username}@${new URL(a).hostname}` : hubSsh());
  writeFileSync(hubFile(), JSON.stringify({
    about: 'The computer that hosts the Spec Agent v2 pages for everyone (scripts/hub.ts). address: its pages. ssh and folder: where `hub.ts push` sends files with rsync (the folder is under that account\'s home). A computer is the hub when its own setting says so, and no passcode or key is ever committed.',
    address: a, ...(login ? { ssh: login } : {}), folder: hubFolderName(),
  }, null, 2) + '\n');
  return a;
}

/** The address other computers reach this one at: its Bonjour name, which survives a new IP address. */
export function ownAddress(port = DEFAULT_PORT): string {
  let name = '';
  try { if (process.platform === 'darwin') name = execFileSync('scutil', ['--get', 'LocalHostName'], { encoding: 'utf8' }).trim(); } catch {}
  name ||= hostname().replace(/\.local$/i, '');
  return `http://${name}.local:${port}/`;
}
/** Does this address name this computer? (By host name only: an IP address in hub.json is not checked.) */
export function isOwnAddress(address: string | undefined): boolean {
  if (!address) return false;
  const host = new URL(address).hostname.toLowerCase(), own = new URL(ownAddress()).hostname.toLowerCase();
  return host === own || host === hostname().toLowerCase();
}

export type HubSetting = { on: boolean; passcode?: string; since?: string };
/** This computer's own hub setting. */
export function hubSetting(): HubSetting {
  const h = json(settingsFile())?.hub;
  return h && typeof h === 'object' ? { on: h.on === true, passcode: typeof h.passcode === 'string' ? h.passcode : undefined, since: h.since } : { on: false };
}
export const isHub = () => hubSetting().on;

/** Mark (or unmark) this computer as the hub. The passcode is made once and kept, so it survives restarts. */
export function setHub(on: boolean, passcode?: string): HubSetting {
  const f = settingsFile(), all = json(f) ?? {}, was = hubSetting();
  const next: HubSetting = on
    ? { on: true, passcode: passcode ?? was.passcode ?? makePasscode(), since: was.on && was.since ? was.since : new Date().toISOString() }
    : { on: false, ...(was.passcode ? { passcode: was.passcode } : {}) };
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, JSON.stringify({ ...all, hub: next }, null, 2) + '\n');
  try { chmodSync(f, 0o600); } catch {}   // it now holds the passcode
  return next;
}

// ---- following origin/main ---------------------------------------------------------------------------------------
// The hub shows what was pushed, so it fast-forwards its checkout by itself. It never merges, rebases or discards:
//   - only on the branch that follows origin's default branch, and only a fast-forward;
//   - local commits not yet pushed (ahead) or anything mid-merge: left alone, reported;
//   - local changes to files the new commits also change: git refuses the fast-forward and nothing moves. The one
//     exception is the roadmap's own output (library/<product>/releases.json, library/<product>/<feature>/release.json),
//     which the pages server rewrites from the Kanban sheet every few hours: those are put in a named stash (kept, never
//     dropped) so the hub does not stop following main each time another computer commits its own read.
export type Pull =
  | { state: 'current' }
  | { state: 'updated'; from: string; to: string; commits: number; stashed: string[]; scripts: boolean }
  | { state: 'blocked'; why: string; files?: string[] }
  | { state: 'failed'; why: string };

const ROADMAP_FILE = /^library\/[^/]+\/(releases\.json|[^/]+\/release\.json)$/;

export function pullOnce(cwd = ROOT, branch = 'main'): Pull {
  const git = (...a: string[]) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 120_000 }).trim();
  const lines = (s: string) => s.split('\n').filter(Boolean);
  try {
    if (git('rev-parse', '--abbrev-ref', 'HEAD') !== branch) return { state: 'blocked', why: `not on ${branch}` };
    const gitDir = git('rev-parse', '--absolute-git-dir');
    if (['MERGE_HEAD', 'rebase-merge', 'rebase-apply', 'CHERRY_PICK_HEAD'].some(x => existsSync(join(gitDir, x)))) return { state: 'blocked', why: 'a merge or rebase is under way' };
    try { git('fetch', '--quiet', 'origin', branch); } catch (e) { return { state: 'failed', why: `fetch: ${firstLine(e)}` }; }
    const from = git('rev-parse', 'HEAD'), to = git('rev-parse', `origin/${branch}`);
    if (from === to) return { state: 'current' };
    const [ahead, behind] = git('rev-list', '--left-right', '--count', `HEAD...origin/${branch}`).split(/\s+/).map(Number);
    if (!behind) return { state: 'current' };
    if (ahead) return { state: 'blocked', why: `${ahead} local commit${ahead === 1 ? '' : 's'} not pushed` };
    const incoming = new Set(lines(git('diff', '--name-only', `HEAD..origin/${branch}`)));
    const dirty = lines(git('diff', '--name-only', 'HEAD')).filter(f => incoming.has(f));
    const own = dirty.filter(f => !ROADMAP_FILE.test(f)), roadmap = dirty.filter(f => ROADMAP_FILE.test(f));
    if (own.length) return { state: 'blocked', why: 'local changes to files the new commits change', files: own };
    // an untracked file the new commits add would be overwritten: git refuses that itself (caught below)
    if (roadmap.length) git('stash', 'push', '--quiet', '-m', `hub: roadmap files before pull ${new Date().toISOString().slice(0, 10)}`, '--', ...roadmap);
    try { git('merge', '--ff-only', '--quiet', `origin/${branch}`); }
    catch (e) {
      if (roadmap.length) { try { git('stash', 'pop', '--quiet'); } catch {} }
      return { state: 'blocked', why: firstLine(e) };
    }
    return { state: 'updated', from, to, commits: behind, stashed: roadmap, scripts: [...incoming].some(f => f === 'scripts/pages.ts' || f === 'scripts/lib/boards.ts' || f === 'scripts/lib/hub.ts') };
  } catch (e) { return { state: 'failed', why: firstLine(e) }; }
}
const firstLine = (e: unknown) => { const x = e as { stderr?: string; message?: string }; return String(x?.stderr || x?.message || e).split('\n').map(s => s.trim()).find(Boolean) ?? 'unknown error'; };

/** One line for the server's log and `hub.ts`. */
export function pullLine(p: Pull): string {
  if (p.state === 'current') return 'up to date with origin/main';
  if (p.state === 'updated') return `pulled ${p.commits} commit${p.commits === 1 ? '' : 's'} (${p.from.slice(0, 8)} → ${p.to.slice(0, 8)})${p.stashed.length ? `; ${p.stashed.length} roadmap file${p.stashed.length === 1 ? '' : 's'} of this computer kept in git stash` : ''}`;
  return `${p.state === 'blocked' ? 'not pulled' : 'pull failed'}: ${p.why}${p.state === 'blocked' && p.files ? ` (${p.files.slice(0, 5).join(', ')}${p.files.length > 5 ? `, +${p.files.length - 5}` : ''})` : ''}`;
}

// the newest pull, for `hub.ts` to show
const pullFile = () => join(process.env.SPEC_AGENT_V2_SETTINGS ? dirname(settingsFile()) : STATE_HOME, 'hub-pull.json');
export function recordPull(p: Pull) { try { mkdirSync(dirname(pullFile()), { recursive: true }); writeFileSync(pullFile(), JSON.stringify({ at: new Date().toISOString(), ...p }, null, 1)); } catch {} }
export const lastPull = (): (Pull & { at: string }) | undefined => json(pullFile());

// ---- the hub's own folder ----------------------------------------------------------------------------------------
const run = (cwd: string, cmd: string, ...a: string[]) => execFileSync(cmd, a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20 }).trim();
/** What rsync owns in the hub's folder and git leaves alone there. */
export const SYNCED = ['library', 'at'];

/** Make the hub's folder: a clone of this checkout for the code, with library/ and at/ left out of git's hands.
 *  Returns what it did, one line each; a folder that is already there is only checked. */
export function setupHubFolder(folder = hubFolder(), from = ROOT): string[] {
  const did: string[] = [];
  if (!existsSync(join(folder, '.git'))) {
    if (existsSync(folder) && readdirSync(folder).length) throw new Error(`${folder} exists and is not the hub's folder: move it away or name another folder in hub.json.`);
    mkdirSync(dirname(folder), { recursive: true });
    run(from, 'git', 'clone', '--quiet', '--no-checkout', from, folder);
    try { run(folder, 'git', 'remote', 'set-url', 'origin', run(from, 'git', 'remote', 'get-url', 'origin')); } catch {}   // follow GitHub, not the working checkout
    did.push(`made ${folder} (a clone for the hub's code)`);
  }
  // library/ and at/ stay out of the checkout and git never looks at the files rsync puts there
  run(folder, 'git', 'config', 'sparse.expectFilesOutsideOfPatterns', 'true');
  run(folder, 'git', 'sparse-checkout', 'set', '--no-cone', '/*', ...SYNCED.map(d => `!/${d}/`));
  if (!existsSync(join(folder, 'scripts'))) { run(folder, 'git', 'checkout', '--quiet', 'main'); did.push('checked out the code (main)'); }
  try { const ex = join(folder, '.git', 'info', 'exclude'), t = existsSync(ex) ? readFileSync(ex, 'utf8') : ''; if (!/^\/node_modules$/m.test(t)) writeFileSync(ex, `${t.replace(/\n?$/, '\n')}/node_modules\n/pushes/\n`); } catch {}
  const mods = join(folder, 'node_modules');
  if (!existsSync(mods) && existsSync(join(from, 'node_modules'))) { symlinkSync(join(from, 'node_modules'), mods); did.push('linked node_modules from this checkout'); }
  return did;
}

// ---- sending files to the hub ------------------------------------------------------------------------------------
// rsync -a -u: everything under library/ and at/ that the hub lacks or has older, git-ignored or not. Left out: what
// is only this computer's (session and pid files, app builds, rebuilt archives, caches).
const EXCLUDE = ['.DS_Store', 'node_modules/', '__pycache__/', '*.pyc', '.session', '.case', '.window', '.devices.json', '.serial', '.uia2-started',
  'server.log', '*.apk', '*.xapk', '*.aab', '*.ipa', '*_evidence.zip'];
export type Push = { ok: boolean; to: string; local: boolean; dryRun: boolean; files?: number; bytes?: number; error?: string };

/** `scope` narrows the push to one product or feature (`pdr`, `pdr/video-enhance`); without it, everything. */
export function pushOnce(opt: { scope?: string; dryRun?: boolean; from?: string; to?: string } = {}): Push {
  const from = opt.from ?? ROOT, dryRun = !!opt.dryRun;
  const local = opt.to !== undefined || isHub(), ssh = hubSsh();
  const to = opt.to ?? (local ? hubFolder() : ssh ? `${ssh}:${hubFolderName()}` : '');
  const fail = (error: string): Push => ({ ok: false, to, local, dryRun, error });
  if (!to) return fail('hub.json names no hub to send to (on the hub: node scripts/hub.ts on).');
  if (local && resolvePath(to) === resolvePath(from)) return fail('this is the hub\'s own folder: files are sent from a working checkout.');
  if (opt.scope && !/^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(opt.scope)) return fail(`not a product or feature: ${opt.scope}`);
  const sources = (opt.scope ? [`library/${opt.scope}/`, ...(opt.scope.includes('/') ? PLATFORM_DIRS.map(p => `at/${p}/${opt.scope!.split('/')[1]}/`) : [])] : SYNCED.map(d => `${d}/`)).filter(d => existsSync(join(from, d)));
  if (!sources.length) return fail(`nothing to send: ${opt.scope ? `library/${opt.scope}` : 'library/'} is not in this checkout.`);
  const sshArgs = local ? [] : ['-z', '-e', 'ssh -o BatchMode=yes -o ConnectTimeout=10'];
  const args = ['-a', '-u', '-R', '--stats', ...(dryRun ? ['-n'] : []), ...sshArgs, ...EXCLUDE.flatMap(x => ['--exclude', x])];
  try {
    if (local) mkdirSync(to, { recursive: true });
    const out = execFileSync('rsync', [...args, ...sources, `${to}/`], { cwd: from, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 256 << 20, timeout: 6 * 3_600_000 });
    const num = (re: RegExp) => { const m = out.match(re); return m ? Number(m[1].replace(/[,.]/g, '')) : undefined; };
    const done: Push = { ok: true, to, local, dryRun, files: num(/Number of (?:regular )?files transferred: ([\d,.]+)/), bytes: num(/Total transferred file size: ([\d,.]+)/) };
    if (!dryRun) mark(to, local, sshArgs, opt.scope, done);
    return done;
  } catch (e) {
    const err = String((e as { stderr?: string }).stderr || (e as Error).message);
    if (/Permission denied|publickey|password/i.test(err)) return fail(`the hub refused this computer's SSH key (${ssh}). Once, on this computer: ssh-copy-id ${ssh}`);
    if (/Connection refused|timed out|Could not resolve|No route|Network is unreachable/i.test(err)) return fail(`the hub does not answer on SSH (${ssh}): is it on, on this network, with Remote Login turned on?`);
    return fail(err.split('\n').map(x => x.trim()).filter(Boolean).slice(-2).join(' / ') || 'rsync failed');
  }
}
const PLATFORM_DIRS = ['ios', 'android', 'pc', 'mac'];
const resolvePath = (p: string) => { try { return execFileSync('/bin/sh', ['-c', 'cd "$1" 2>/dev/null && pwd -P', 'sh', p], { encoding: 'utf8' }).trim() || p; } catch { return p; } };

// who sent what last: one small file per computer in the hub folder's pushes/, for `hub.ts` on the hub
function mark(to: string, local: boolean, sshArgs: string[], scope: string | undefined, p: Push) {
  const tmp = mkdtempSync(join(tmpdir(), 'hub-push-'));
  try {
    const name = hostname().replace(/\.local$/i, '').replace(/[^\w.-]/g, '-');
    mkdirSync(join(tmp, 'pushes')); writeFileSync(join(tmp, 'pushes', `${name}.json`), JSON.stringify({ computer: name, at: new Date().toISOString(), scope: scope ?? 'everything', files: p.files, bytes: p.bytes }, null, 1));
    execFileSync('rsync', ['-a', '-R', ...sshArgs, 'pushes/', `${to}/`], { cwd: tmp, stdio: 'ignore', timeout: 60_000 });
  } catch {} finally { rmSync(tmp, { recursive: true, force: true }); }
}
export type PushMark = { computer: string; at: string; scope: string; files?: number; bytes?: number };
export function pushMarks(folder = hubFolder()): PushMark[] {
  try { return readdirSync(join(folder, 'pushes')).filter(f => f.endsWith('.json')).map(f => json(join(folder, 'pushes', f))).filter(Boolean).sort((a: PushMark, b: PushMark) => b.at.localeCompare(a.at)); } catch { return []; }
}
export const size = (bytes = 0) => bytes >= 1e9 ? `${(bytes / 1e9).toFixed(1)} GB` : bytes >= 1e6 ? `${Math.round(bytes / 1e6)} MB` : `${Math.max(bytes ? 1 : 0, Math.round(bytes / 1e3))} KB`;
export function pushLine(p: Push): string {
  if (!p.ok) return `not sent: ${p.error}`;
  return `${p.dryRun ? 'would send' : 'sent'} ${p.files ?? '?'} file${p.files === 1 ? '' : 's'}${p.bytes !== undefined ? ` (${size(p.bytes)})` : ''} to ${p.local ? p.to : `the hub (${p.to})`}`;
}
