// What this repo can do, and what this computer has ready for each (user, 2026-12-02: the `capabilities` skill).
// Reading only: it checks tools, tokens and phones are present, never prints a token, signs in or changes anything.
// Usage:
//   node scripts/capabilities.ts               every capability: Ready, or what is missing on this computer
//   node scripts/capabilities.ts <id>          one capability (CAPS in lib/capabilities.ts)
//   node scripts/capabilities.ts qr --platform ios   select a phone for qr, design or mui (default: show both)
//   node scripts/capabilities.ts --json        the same as JSON (for the skill)
// Ready means present, not working: `confirm` (「not checked here」) names the sign-ins and tokens it cannot vouch for; how
// to test each is in .claude/skills/capabilities/references/guides-accounts.md (user, 2026-12-24).
// What each capability needs from the person (files, decisions, sign-ins) is in .claude/skills/capabilities/SKILL.md;
// this script only answers "is this computer ready". Installing the software a capability lacks is scripts/install.ts,
// which reads the checks from here and CAPS from lib/capabilities.ts (user, 2026-12-24).
import { STATE_HOME } from './lib/legacy-names.ts';
import { CAPS, connectedIphones, readiness, type Check } from './lib/capabilities.ts';
import { platformName } from './lib/library.ts';
import { aapt2Path } from './lib/android-sdk.ts';
import { chooseWdaBuild } from './lib/wda-build.ts';
import { env } from './lib/device-common.ts';
import { PYTHON } from './lib/python.ts';
import { hubAddress, hubFolder, hubSetting, hubSsh } from './lib/hub.ts';
import { findRsync } from './lib/rsync.ts';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir, platform } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const ROOT = join(import.meta.dirname, '..'), HOME = homedir(), mac = platform() === 'darwin';
const has = (cmd: string, args = ['--version']) => { const r = spawnSync(cmd, args, { encoding: 'utf8', timeout: 15_000, shell: platform() === 'win32' }); return r.status === 0 ? (r.stdout || r.stderr || '').trim() : null; };
const file = (...p: string[]) => existsSync(join(...p));
// asked through Node itself, so the answer is the same on every OS (2026-12-24: Windows has no `nc`, and its curl no /dev/null)
const answersOn = (host: string, port: number) => spawnSync(process.execPath, ['-e', 'const s=require("node:net").connect(+process.argv[2],process.argv[1]);s.setTimeout(3000);for(const e of["timeout","error"])s.on(e,()=>process.exit(1));s.on("connect",()=>process.exit(0))', host, String(port)], { stdio: 'ignore', timeout: 8_000 }).status === 0;
const httpStatus = (url: string) => (spawnSync(process.execPath, ['-e', 'fetch(process.argv[1],{signal:AbortSignal.timeout(4000)}).then(r=>console.log(r.status),()=>console.log(0))', url], { encoding: 'utf8', timeout: 8_000 }).stdout || '').trim();

// Query the same shared Appium installation that the device scripts use. No session is opened.
const appium = ['/opt/homebrew/bin/appium', '/usr/local/bin/appium'].find(p => existsSync(p)) ?? 'appium';
let installed: Record<string, { installed?: boolean }> | undefined;
function driver(id: 'uiautomator2' | 'xcuitest'): Check {
  if (!installed) {
    try { installed = JSON.parse(has(appium, ['driver', 'list', '--installed', '--json']) ?? '{}'); }
    catch { installed = {}; }
  }
  const ok = !!installed?.[id] && installed[id].installed !== false;
  return { id, label: 'Appium ' + id + ' driver', ok, detail: ok ? 'installed' : 'not listed',
    fix: 'Check appium driver list --installed, then install if absent with appium driver install ' + id };
}
function mcp(name: string) {
  try { return !!JSON.parse(readFileSync(join(ROOT, '.mcp.json'), 'utf8')).mcpServers?.[name]; }
  catch { return false; }
}
export const checks: Record<string, () => Check> = {
  node: () => { const [a, b] = process.versions.node.split('.').map(Number); const ok = a > 22 || (a === 22 && b >= 18);
    return { id: 'node', label: 'Node 22.18 or newer', ok, detail: process.versions.node, fix: 'Install Node LTS 22.18+ (README › Setup 2)' }; },
  deps: () => { const missing = ['mupdf', 'exceljs'].filter(p => !file(ROOT, 'node_modules', p));
    return { id: 'deps', label: 'npm packages installed', ok: !missing.length, detail: missing.length ? 'missing ' + missing.join(', ') : 'installed', fix: 'npm install   (or: node scripts/install.ts base --apply)' }; },
  python: () => { const pil = has(PYTHON, ['-I', '-c', 'import PIL; print(PIL.__version__)']);
    return { id: 'python', label: 'Python 3 with Pillow', ok: !!pil, detail: pil ? `Pillow ${pil}` : 'Pillow not importable', fix: 'node scripts/install.ts base --apply   (by hand: README › Setup 2)' }; },
  macos: () => ({ id: 'macos', label: 'macOS (spec PDF OCR, iPhone runs)', ok: mac, detail: platform(), fix: 'Run this step on a Mac and pull its committed output' }),
  swift: () => { const v = mac ? has('swift', ['--version']) : null; return { id: 'swift', label: 'swift (Vision OCR of spec boards)', ok: !!v, detail: v ? v.split('\n')[0].slice(0, 60) : 'not found', fix: 'xcode-select --install' }; },
  ecl: () => { const ok = !!process.env.ECL_TOKEN || file(HOME, '.ecl_token');
    return { id: 'ecl', label: 'eCL API token', ok, detail: ok ? (process.env.ECL_TOKEN ? 'ECL_TOKEN set' : '~/.ecl_token present') : 'none', fix: 'Save your token from ecl.cyberlink.com/sso/mgm/tokenPage to ~/.ecl_token (README › Setup 6)' }; },
  figmaDesign: () => ({ id: 'figmaDesign', label: 'Design server in .mcp.json', ok: mcp('figma-design'), detail: 'figma-design', fix: 'README › Setup 5' }),
  figmaMcp: () => { const ok = mcp('figma-design') && mcp('figma-pm');
    return { id: 'figmaMcp', label: 'Figma MCP servers configured (figma-design, figma-pm)', ok, detail: ok ? '.mcp.json lists both; sign-in is checked with whoami in the agent' : '.mcp.json missing them', fix: 'README › Setup 5 (the agent walks you through the sign-ins)' }; },
  atlassianMcp: () => { const ok = mcp('atlassian');
    return { id: 'atlassianMcp', label: 'Atlassian MCP server configured (Jira tickets)', ok, detail: ok ? '.mcp.json lists it; sign-in is checked in the agent' : '.mcp.json missing it', fix: 'README › Setup 5b (the agent walks you through the sign-in)' }; },
  figmaToken: () => { let src = process.env.FIGMA_TOKEN ? 'FIGMA_TOKEN' : '';
    if (!src && mac && spawnSync('security', ['find-generic-password', '-s', 'com.cyberlink.figma-retrieval'], { stdio: 'ignore' }).status === 0) src = 'keychain item';
    if (!src && file(STATE_HOME, 'figma-token')) src = '~/.spec-agent-v2/figma-token';
    return { id: 'figmaToken', label: 'Figma REST token (full Design data)', ok: !!src, detail: src || 'none', fix: 'README › Setup 5: the Design account\'s personal access token (File content › Read)' }; },
  adb: () => { const v = has('adb', ['devices']); const n = v ? v.split(/\r?\n/).filter(l => /\tdevice$/.test(l)).length : 0;
    return { id: 'adb', label: 'adb and a connected Android phone', ok: n > 0, detail: v ? `${n} phone(s) connected` : 'adb not found', fix: v ? 'Connect the phone by USB with USB debugging on (README › Setup 4b)' : 'Install Android platform-tools (README › Setup 4b)' }; },
  aapt2: () => { const ok = !!aapt2Path();
    return { id: 'aapt2', label: 'Android SDK Build Tools (aapt2)', ok, detail: ok ? 'present' : 'not found',
      fix: 'Install the Build Tools and set ANDROID_HOME (README › Setup 4b)' }; },
  appium: () => { const v = has(appium);
    return { id: 'appium', label: 'Appium', ok: !!v, detail: v ?? 'not found', fix: 'npm i -g appium, then the driver (README › Setup 4 / 4b)' }; },
  uiautomator2: () => driver('uiautomator2'),
  xcuitest: () => driver('xcuitest'),
  xcode: () => { const v = mac ? has('xcodebuild', ['-version']) : null; return { id: 'xcode', label: 'Xcode (iPhone runs)', ok: !!v, detail: v ?? 'not found', fix: 'Install and select Xcode (README › Setup 4)' }; },
  iphone: () => {
    const n = mac ? connectedIphones(has('xcrun', ['xcdevice', 'list', '--timeout', '1'])) : undefined;
    return { id: 'iphone', label: 'An available iPhone on USB', ok: !!n, detail: n === undefined ? 'device list unavailable' : n + ' available',
      fix: 'Connect the iPhone to the Mac by USB, unlock it and confirm Trust (README › Setup 4)' };
  },
  wda: () => {
    // Passing no UDID keeps this a local build check, without inspecting apps on the phone.
    let ok = env('WDA_PREINSTALLED') === '1';
    if (mac && !ok) {
      try {
        const choice = chooseWdaBuild();
        const major = Number(/Xcode (\d+)/.exec(run('xcode').detail)?.[1]);
        ok = !!choice.build?.xctestrun || (major < 27 && (!!choice.build || (!choice.refused.length && !env('WDA_DERIVED'))));
      } catch {}
    }
    return { id: 'wda', label: 'WebDriverAgent build', ok, detail: ok ? 'configured' : 'no usable build found',
      fix: 'Prepare a signed WDA build with a current profile (README › Setup 4)' };
  },
  atCreds: () => { const ok = file(ROOT, 'config', 'at-credentials.json') || file(STATE_HOME, 'at-credentials.json') || !!process.env.RP_TOKEN || !!(process.env.JENKINS_USER && process.env.JENKINS_TOKEN);
    return { id: 'atCreds', label: 'Jenkins / ReportPortal credentials (AT results)', ok, detail: ok ? 'present' : 'none', fix: 'Copy config/at-credentials.example.json to config/at-credentials.json and fill it' }; },
  // the hub (2026-12-17). Reading only: whether the SSH port answers, never a sign-in; the repo's key is tried by the first push
  hubNamed: () => { const a = hubAddress(); return { id: 'hubNamed', label: 'A hub named in hub.json', ok: !!a, detail: a ?? 'none', fix: 'On the computer that is to be the hub: node scripts/hub.ts on, then commit hub.json' }; },
  hubSend: () => {
    const rsync = !!findRsync(), ssh = hubSsh();   // found where its installer put it, on PATH or not (lib/rsync.ts)
    if (hubSetting().on) { const ok = rsync && file(hubFolder(), 'scripts', 'pages.ts'); return { id: 'hubSend', label: 'This computer is the hub: its folder is made', ok, detail: !rsync ? 'rsync not found' : ok ? hubFolder() : `${hubFolder()} not made`, fix: 'node scripts/hub.ts on' }; }
    const host = ssh?.split('@')[1], up = !!host && answersOn(host, 22);
    return { id: 'hubSend', label: 'rsync, and the hub answering on SSH', ok: rsync && up, detail: !rsync ? 'rsync not found' : !ssh ? 'hub.json names no SSH account' : up ? `${ssh} answers; pushes sign in with the repo's key (hub-key/)` : `${host} does not answer on port 22`,
      fix: !rsync ? 'node scripts/install.ts hub --apply' : up ? '' : 'Be on the hub\'s network, with Remote Login on there (the push signs in with the repo\'s key, hub-key/; on the hub, node scripts/hub.ts key)' }; },
  hubPages: () => { const a = hubAddress(); const code = a ? httpStatus(new URL('/__hub', a).href) : '';
    const ok = code === '200' || code === '401';
    return { id: 'hubPages', label: 'The hub\'s pages answering', ok, detail: !a ? 'no hub named' : ok ? `${a}${code === '401' ? ' (asks for the passcode)' : ''}` : `${a} does not answer`, fix: hubSetting().on ? 'node scripts/pages.ts --hub   (or node scripts/hub.ts serve; at login: node scripts/hub.ts autostart on)' : 'Ask the hub\'s owner to start it' }; },
};

// one reading of each check per start; install.ts reads them through `run` as well
const cache = new Map<string, Check>();
export const run = (id: string) => { if (!cache.has(id)) cache.set(id, checks[id]()); return cache.get(id)!; };

if (import.meta.main) {
  const usage = 'Usage: node scripts/capabilities.ts [<id>] [--platform ios|android] [--json]';
  const args = (() => {
    try { return parseArgs({ allowPositionals: true, options: { platform: { type: 'string' }, json: { type: 'boolean' } } }); }
    catch { console.error(usage); process.exit(2); }
  })();
  const [want] = args.positionals, { platform: target, json } = args.values;
  if (args.positionals.length > 1 || (target !== undefined && target !== 'ios' && target !== 'android')) {
    console.error(usage); process.exit(2);
  }
  const caps = CAPS.filter(c => (!want || c.id === want) && (!target || !c.phone || c.phone === 'both' || c.phone === target)
    && !(target === 'ios' && c.id === 'mui-strings'));
  if (!caps.length) {
    console.error(CAPS.some(c => c.id === want) ? `${want} does not support ${target}.` : `No capability "${want}". Ids: ${CAPS.map(c => c.id).join(', ')}`);
    process.exit(2);
  }
  const out = caps.map(c => readiness(c, run, target));
  const products = (() => { try { return readdirSync(join(ROOT, 'library'), { withFileTypes: true }).filter(d => d.isDirectory() && existsSync(join(ROOT, 'library', d.name, 'product.json'))).map(d => d.name); } catch { return []; } })();

  if (json) { console.log(JSON.stringify({ products, capabilities: out }, null, 1)); process.exit(0); }
  console.log(`Products in this checkout: ${products.join(', ') || 'none'}\n`);
  for (const [i, c] of out.entries()) {
    for (const [phone, status] of Object.entries(c.platforms ?? { [c.platform ?? '']: c })) {
      const suffix = phone && caps[i].phone === 'both' ? ' · ' + platformName(phone) : '';
      console.log(`${status.ready ? '✓ Ready  ' : '✗ Missing'}  ${c.name}${suffix}  [${c.id}]`);
      for (const m of status.missing) console.log(`             needs ${m.label} (${m.detail}) → ${m.fix}`);
      for (const m of status.optional_missing) console.log(`             optional: ${m.label} (${m.detail}) → ${m.fix}`);
      if (status.confirm.length) console.log(`             not checked here: ${status.confirm.join('; ')}`);
    }
  }
  if (out.some(c => [c, ...Object.values(c.platforms ?? {})].some(s => s.missing.length || s.optional_missing.length)))
    console.log('\nTo install the software that is missing: node scripts/install.ts [<id> …]   (shows the plan; --apply installs it)');
  if (out.some(c => c.confirm.length || Object.values(c.platforms ?? {}).some(s => s.confirm.length)))
    console.log('\nReady means present on this computer. To test or renew a sign-in or token: .claude/skills/capabilities/references/guides-accounts.md');
}
