// The hub: the one computer that hosts the pages for everyone, and that every computer sends its files to
// (user, 2026-12-11; lib/hub.ts has the rules).
// On any computer:
//   node scripts/hub.ts                         the hub the repo names, whether it answers, and this computer's part
//   node scripts/hub.ts push [<product>[/<feature>]] [--dry-run]
//                                               send this checkout's library/ and at/ to the hub with rsync over SSH
//                                               (cases, results, screenshots, logs, design files; committed or not)
// On the computer that is to be the hub:
//   node scripts/hub.ts on [--passcode <code>]  mark it (its own setting), make the hub's folder, write hub.json
//   node scripts/hub.ts serve                   start the hub's pages from that folder (network, kept passcode)
//   node scripts/hub.ts off                     stop being the hub (the folder and its files stay)
//   node scripts/hub.ts address [<url>]         write hub.json again with this computer's address (or the one given)
//   node scripts/hub.ts pull [--quiet]          fast-forward this checkout's code to origin/main (the hub's server does it)
import { ROOT, arg } from './lib/library.ts';
import { DEFAULT_PORT, SYNCED, hubAddress, hubFile, hubFolder, hubPort, hubSetting, hubSsh, isOwnAddress, lastPull, ownAddress, pullLine, pullOnce, pushLine, pushMarks, pushOnce,
  recordPull, setHub, setupHubFolder, size, writeHubAddress } from './lib/hub.ts';
import { settingsFile } from './lib/settings.ts';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const [cmd, value] = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--passcode');

const answers = async (address: string): Promise<string> => {
  try {
    const r = await fetch(new URL('/__hub', address), { signal: AbortSignal.timeout(3_000) });
    if (r.status === 401) return 'its pages answer (they ask for the passcode)';
    const j: any = r.ok ? await r.json().catch(() => ({})) : {};
    return j.spec_agent_v2 ? (j.hub_computer ? 'its pages answer' : 'pages answer there, but not the hub\'s: on the hub, node scripts/hub.ts serve') : `something else answers there (HTTP ${r.status})`;
  } catch { return 'its pages do not answer from this computer (on the hub: node scripts/hub.ts serve)'; }
};
// A first copy of this checkout's files into the hub's folder without using disk: APFS clones (cp -c), which keep
// each file's time. Only when both are on one volume; otherwise `hub.ts push` copies them.
function seed(folder: string): string[] {
  const did: string[] = [];
  for (const d of SYNCED) {
    const from = join(ROOT, d), to = join(folder, d);
    if (!existsSync(from) || existsSync(to)) continue;
    if (process.platform === 'darwin' && statSync(ROOT).dev === statSync(folder).dev) { execFileSync('cp', ['-Rcp', from, to], { stdio: 'inherit' }); did.push(`${d}/: this checkout's files cloned in (no extra disk used)`); }
  }
  return did;
}

if (!cmd) {
  const a = hubAddress(), s = hubSetting();
  console.log(`Hub (hub.json, committed): ${!a ? 'none named. On the computer that is to be the hub: node scripts/hub.ts on' : `${a}${isOwnAddress(a) ? ' (this computer)' : ''}`}`);
  if (a) console.log(`  ${await answers(a)}`);
  if (a && !s.on) console.log(`  Files go to ${hubSsh() ?? '(no ssh account in hub.json)'} with: node scripts/hub.ts push   (once, first: ssh-copy-id ${hubSsh() ?? '<user>@<hub>'})`);
  console.log(`This computer: ${s.on ? `is the hub (since ${s.since?.slice(0, 10) ?? '?'}); passcode for other computers: ${s.passcode}` : 'is not the hub'}   (${settingsFile()})`);
  if (s.on) {
    if (!isOwnAddress(a)) console.log(`  hub.json does not name this computer (${ownAddress(hubPort() ?? DEFAULT_PORT)}): node scripts/hub.ts address, then commit hub.json.`);
    const f = hubFolder();
    console.log(`  Folder: ${f}${existsSync(join(f, '.git')) ? '' : '   (not made yet: node scripts/hub.ts on)'}`);
    const p = lastPull(); if (p) console.log(`  Code: last pull ${p.at.slice(0, 16).replace('T', ' ')} UTC, ${pullLine(p)}`);
    const marks = pushMarks(f);
    console.log(marks.length ? '  Files last sent by:' : '  No computer has sent files yet.');
    for (const m of marks) console.log(`    ${m.computer.padEnd(24)} ${m.at.slice(0, 16).replace('T', ' ')} UTC   ${m.scope}${m.files !== undefined ? `, ${m.files} file${m.files === 1 ? '' : 's'}${m.bytes ? ` (${size(m.bytes)})` : ''}` : ''}`);
  } else if (isOwnAddress(a)) console.log('  hub.json names this computer, but it is not marked as the hub: node scripts/hub.ts on');
} else if (cmd === 'on') {
  const s = setHub(true, arg('passcode'));
  if (!isOwnAddress(hubAddress())) { writeHubAddress(ownAddress(hubPort() ?? DEFAULT_PORT)); console.log(`${relative(process.cwd(), hubFile())}: now names this computer (${hubAddress()}, files to ${hubSsh()}). Commit and push it.`); }
  else if (!hubSsh()) { writeHubAddress(hubAddress()!); console.log(`${relative(process.cwd(), hubFile())}: added where files are sent (${hubSsh()}). Commit and push it.`); }
  const folder = hubFolder();
  for (const l of [...setupHubFolder(folder), ...seed(folder)]) console.log(`  ${l}`);
  console.log(`This computer is the hub. Folder: ${folder}. Passcode for other computers: ${s.passcode}`);
  console.log('Other computers send files over SSH: turn on Remote Login here (System Settings › General › Sharing), and on each of them once: ssh-copy-id ' + (hubSsh() ?? '<user>@<hub>'));
  console.log('Start the hub\'s pages: node scripts/hub.ts serve');
} else if (cmd === 'off') {
  setHub(false);
  console.log(`This computer is no longer the hub; stop its pages (Ctrl+C where hub.ts serve runs). ${hubFolder()} and its files stay.`);
  if (isOwnAddress(hubAddress())) console.log(`hub.json still names it (${hubAddress()}): on the new hub, node scripts/hub.ts on, and commit hub.json.`);
} else if (cmd === 'address') {
  const a = writeHubAddress(value ?? ownAddress(hubPort() ?? DEFAULT_PORT));
  console.log(`${relative(process.cwd(), hubFile()) || hubFile()}: ${a}${hubSsh() ? `, files to ${hubSsh()}` : ''}\nCommit and push it: every checkout knows the hub after its next pull.`);
} else if (cmd === 'pull') {
  // --quiet (the server's own calls): say only what is new, not the same refusal every 5 minutes
  const before = lastPull(), p = pullOnce(), quiet = process.argv.includes('--quiet'); recordPull(p);
  if (!quiet || (p.state !== 'current' && (p.state === 'updated' || !before || pullLine(before) !== pullLine(p)))) console.log(`Hub: ${pullLine(p)}`);
  if (p.state === 'updated' && p.scripts) console.log('Hub: the pages server itself changed; stop it and start it again (node scripts/hub.ts serve).');
} else if (cmd === 'push') {
  const p = pushOnce({ scope: value, dryRun: process.argv.includes('--dry-run') });
  console.log(`Hub: ${pushLine(p)}`);
  if (!p.ok) process.exit(1);
} else if (cmd === 'serve') {
  if (!hubSetting().on) { console.error('This computer is not marked as the hub: node scripts/hub.ts on'); process.exit(2); }
  const folder = hubFolder();
  if (!existsSync(join(folder, 'scripts', 'pages.ts'))) { console.error(`${folder} is not made yet: node scripts/hub.ts on`); process.exit(2); }
  const child = spawn(process.execPath, [join(folder, 'scripts', 'pages.ts'), '--hub', ...process.argv.slice(3)], { cwd: folder, stdio: 'inherit' });
  for (const sig of ['SIGINT', 'SIGTERM'] as const) process.on(sig, () => child.kill(sig));
  child.on('exit', code => process.exit(code ?? 0));
} else { console.error('Usage: node scripts/hub.ts [push [<product>[/<feature>]] [--dry-run] | on [--passcode <code>] | serve | off | address [<url>] | pull]'); process.exit(2); }
