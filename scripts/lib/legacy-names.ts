// The repo was named "spec-casebook" (in speech, "the casebook") until 2026-12-03, when it became Spec Agent v2
// (user, 2026-12-03). Everything in the repo uses the new name. This file is the one place that still knows the old
// one, so a computer set up before the rename keeps working without anyone moving files:
//   - its state folder: ~/.spec-agent-v2 is used when it exists; otherwise ~/.casebook when that exists (tokens, the
//     APK cache, settings, the Appium pid files); a new computer gets ~/.spec-agent-v2;
//   - its environment variables: a CASEBOOK_<NAME> that is set is read as SPEC_AGENT_V2_<NAME> unless that is set too.
//   - its local caches (node_modules/.cache/casebook-*): renamed in place the first time one is needed, so a page
//     server does not read every transcript again;
// Browser storage keys are carried over by the shared page script (lib/page-shared.ts, THEME_JS).
// To finish the move on one computer: `mv ~/.casebook ~/.spec-agent-v2` and rename any CASEBOOK_* variable in its
// shell profile; nothing else is needed.
import { existsSync, renameSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join } from 'node:path';

export const OLD_NAME = 'casebook';
export const OLD_STATE_DIR = `.${OLD_NAME}`;
export const NEW_STATE_DIR = '.spec-agent-v2';
const OLD_ENV = `${OLD_NAME.toUpperCase()}_`, NEW_ENV = 'SPEC_AGENT_V2_';

/** The folder for this computer's own state (never committed). */
export function stateHome(home = homedir()): string {
  const now = join(home, NEW_STATE_DIR), old = join(home, OLD_STATE_DIR);
  return existsSync(now) || !existsSync(old) ? now : old;
}
export const STATE_HOME = stateHome();

/** Copy every old-name variable to its new name, unless the new one is already set. */
export function adoptOldEnv(env: NodeJS.ProcessEnv = process.env): void {
  for (const [k, v] of Object.entries(env)) {
    if (!k.startsWith(OLD_ENV) || v === undefined) continue;
    const n = NEW_ENV + k.slice(OLD_ENV.length);
    if (env[n] === undefined) env[n] = v;
  }
}
adoptOldEnv();

/** A cache folder named `spec-agent-v2-<x>`: when only the old `casebook-<x>` beside it exists, rename that one. */
export function adoptOldCache(dir: string): string {
  const old = join(dirname(dir), basename(dir).replace(/^spec-agent-v2-/, `${OLD_NAME}-`));
  try { if (old !== dir && !existsSync(dir) && existsSync(old)) renameSync(old, dir); } catch {}
  return dir;
}
