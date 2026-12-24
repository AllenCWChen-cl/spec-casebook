// Where rsync is on this computer, and the environment it runs in (2026-12-24: on a colleague's Windows computer
// `hub.ts push` ended in `spawnSync rsync ENOENT`).
// macOS and Linux have rsync and ssh on PATH. Windows has neither as a pair that works:
//   - no rsync at all until one is installed (MSYS2's is the one `node scripts/install.ts hub` installs);
//   - Windows' own ssh (System32\OpenSSH) cannot carry an MSYS2 or Cygwin rsync: the transfer stalls or breaks. rsync
//     has to start the ssh that came with it, so its folder goes first on the PATH it runs with;
//   - nobody should have to edit PATH (a `$env:Path = …` lasts one window): rsync.exe is looked for where the
//     installers put it;
//   - an MSYS2 or Cygwin program started by a Windows one expands `*` in its arguments itself, so an `--exclude *.png`
//     would turn into the names of the PNG files in the folder it runs in: `noglob` turns that off.
// SPEC_AGENT_V2_RSYNC names rsync.exe when it is somewhere else (Windows only: elsewhere PATH is the place).
// The Windows part is written from how these tools are documented and is not run by the tests on a Mac; the check on
// a Windows computer is `node scripts/hub.ts push --dry-run`.
import { existsSync } from 'node:fs';
import { posix, win32 } from 'node:path';

export type Rsync = { bin: string; dir?: string; ssh?: boolean };
type Where = { platform?: NodeJS.Platform; env?: NodeJS.ProcessEnv; exists?: (p: string) => boolean };

/** The folders rsync.exe is looked for on Windows, after PATH. */
export function windowsRsyncDirs(env: NodeJS.ProcessEnv = process.env): string[] {
  const drive = env.SystemDrive || 'C:', home = env.USERPROFILE, pf = [env.ProgramFiles, env['ProgramFiles(x86)']].filter((x): x is string => !!x);
  return [
    `${drive}\\msys64\\usr\\bin`,                                         // MSYS2's own installer, and winget's
    `${drive}\\tools\\msys64\\usr\\bin`,                                  // MSYS2 from Chocolatey
    ...(home ? [`${home}\\scoop\\apps\\msys2\\current\\usr\\bin`, `${home}\\scoop\\apps\\cwrsync\\current\\bin`] : []),
    ...pf.flatMap(p => [`${p}\\Git\\usr\\bin`, `${p}\\cwRsync\\bin`]),    // Git for Windows has no rsync unless one was added
  ];
}

/** rsync on this computer, or undefined when there is none. On Windows: its full path, its folder (for PATH), and
 *  whether an ssh sits beside it. */
export function findRsync(o: Where = {}): Rsync | undefined {
  const platform = o.platform ?? process.platform, env = o.env ?? process.env, exists = o.exists ?? existsSync;
  const pathOf = (e: NodeJS.ProcessEnv) => e[Object.keys(e).find(k => k.toLowerCase() === 'path') ?? 'PATH'] ?? '';
  if (platform !== 'win32') return (pathOf(env) || '/usr/bin:/bin').split(':').some(d => d && exists(posix.join(d, 'rsync'))) ? { bin: 'rsync' } : undefined;
  const at = (bin: string): Rsync => ({ bin, dir: win32.dirname(bin), ssh: exists(win32.join(win32.dirname(bin), 'ssh.exe')) });
  const named = env.SPEC_AGENT_V2_RSYNC;
  if (named && exists(named)) return at(named);
  const found = [...pathOf(env).split(';'), ...windowsRsyncDirs(env)].filter(Boolean).map(d => win32.join(d, 'rsync.exe')).filter(exists).map(at);
  return found.find(r => r.ssh) ?? found[0];                              // one with its own ssh first
}

/** The environment rsync runs with. Unchanged except on Windows: its own folder first on PATH, and no expanding of `*`. */
export function rsyncEnv(r: Rsync, env: NodeJS.ProcessEnv = process.env): NodeJS.ProcessEnv {
  if (!r.dir) return env;
  const key = Object.keys(env).find(k => k.toLowerCase() === 'path') ?? 'PATH';
  const add = (v: string | undefined) => v && /\bnoglob\b/.test(v) ? v : [v, 'noglob'].filter(Boolean).join(' ');
  return { ...env, [key]: [r.dir, env[key]].filter(Boolean).join(';'), MSYS: add(env.MSYS), CYGWIN: add(env.CYGWIN) };
}

/** A file's path as an ssh that came with rsync on Windows reads it: forward slashes, quoted for rsync's `-e` when it
 *  holds a space. Undefined when the path cannot be written there. */
export function sshPath(file: string): string | undefined {
  const p = file.replace(/\\/g, '/');
  return /["']/.test(p) ? undefined : /\s/.test(p) ? `"${p}"` : p;
}

export const RSYNC_MISSING = 'rsync is not on this computer, and files are sent to the hub with it. Install it: node scripts/install.ts hub --apply'
  + (process.platform === 'win32' ? '   (MSYS2\'s rsync and the ssh that comes with it; nothing to add to PATH)' : '');
