// Which WebDriverAgent build device.ts launches on the QA iPhone, and whether it can still be installed.
//
// Why (2026-12-18, knowledge inbox I-356): a WDA build signed with a revoked certificate fails to install
// (MIInstallerErrorDomain 13, 0xe8008018 "identity no longer valid"); the XCUITest driver then uninstalls every WDA on
// the phone, the last app of that developer, and the phone drops its trust (a person re-trusts with the passcode). The
// shared QA Apple ID's certificate is revoked whenever another Mac signs in to Xcode with it, and the build to use was
// chosen by an environment variable that a segment's shell did not always carry. So the build is chosen here, the same
// way for `start`, `install-wda` and `status`, and an unusable build is refused before Appium can touch the phone.
import { execFileSync } from 'node:child_process';
import { createHash, X509Certificate } from 'node:crypto';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { env } from './device-common.ts';

export type WdaBuild = {
  dir: string;              // the derived data folder (appium:derivedDataPath)
  app: string;              // Build/Products/Debug-iphoneos/WebDriverAgentRunner-Runner.app
  xctestrun: boolean;       // holds an .xctestrun, so Appium can launch it prebuilt
  team: string;             // TeamIdentifier of its provisioning profile
  teamName: string;
  bundle: string;           // the runner's bundle id without ".xctrunner" (appium:updatedWDABundleId)
  signer: string;           // the certificate's common name
  profileExpires: number;   // ms
  certStatus: 'valid' | 'revoked' | 'expired' | 'unknown';
  builtAt: number;          // ms
  problem?: string;         // why it cannot be installed now
};

export const DERIVED_DATA = join(process.env.HOME ?? '', 'Library/Developer/Xcode/DerivedData');
const APP_PATH = 'Build/Products/Debug-iphoneos/WebDriverAgentRunner-Runner.app';

let identities: string | undefined;
// The Mac's own view of each signing certificate: `security find-identity` marks revoked and expired ones.
function certStatus(der: Buffer): WdaBuild['certStatus'] {
  identities ??= (() => { try { return execFileSync('security', ['find-identity', '-p', 'codesigning'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return ''; } })();
  const sha1 = createHash('sha1').update(der).digest('hex').toUpperCase();
  const line = identities.split('\n').find(l => l.includes(sha1));
  if (line && /REVOKED/.test(line)) return 'revoked';
  if (line && /EXPIRED/.test(line)) return 'expired';
  try { if (Date.parse(new X509Certificate(der).validTo) < Date.now()) return 'expired'; } catch {}
  return line ? 'valid' : 'unknown';
}

export function readWdaBuild(dir: string): WdaBuild | undefined {
  const app = join(dir, APP_PATH);
  if (!existsSync(join(app, 'embedded.mobileprovision'))) return undefined;
  const xml = execFileSync('security', ['cms', '-D', '-i', join(app, 'embedded.mobileprovision')], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const key = (k: string, t = 'string') => new RegExp(`<key>${k}</key>\\s*<${t}>([^<]+)</${t}>`).exec(xml)?.[1] ?? '';
  const team = new RegExp('<key>TeamIdentifier</key>\\s*<array>\\s*<string>([^<]+)</string>').exec(xml)?.[1] ?? '';
  const appId = key('application-identifier');
  const der = Buffer.from((/<key>DeveloperCertificates<\/key>\s*<array>\s*<data>([^<]+)<\/data>/.exec(xml)?.[1] ?? '').replace(/\s+/g, ''), 'base64');
  let signer = '';
  try { signer = /CN=([^\n]+)/.exec(new X509Certificate(der).subject)?.[1] ?? ''; } catch {}
  const products = join(dir, 'Build', 'Products');
  const b: WdaBuild = {
    dir, app, team, teamName: key('TeamName'), signer,
    xctestrun: existsSync(products) && readdirSync(products).some(f => f.endsWith('.xctestrun')),
    bundle: appId.replace(`${team}.`, '').replace(/\.xctrunner$/, ''),
    profileExpires: Date.parse(key('ExpirationDate', 'date')),
    certStatus: der.length ? certStatus(der) : 'unknown',
    builtAt: statSync(app).mtimeMs,
  };
  if (b.certStatus === 'revoked') b.problem = `its certificate (${signer}) is revoked: the phone refuses to install it`;
  else if (b.certStatus === 'expired') b.problem = `its certificate (${signer}) has expired`;
  else if (!(b.profileExpires > Date.now())) b.problem = `its provisioning profile expired ${new Date(b.profileExpires).toLocaleString('sv-SE').slice(0, 16)}`;
  return b;
}

export function wdaBuilds(): WdaBuild[] {
  if (!existsSync(DERIVED_DATA)) return [];
  return readdirSync(DERIVED_DATA).filter(d => d.startsWith('WebDriverAgent-'))
    .map(d => { try { return readWdaBuild(join(DERIVED_DATA, d)); } catch { return undefined; } })
    .filter((b): b is WdaBuild => !!b).sort((a, b) => b.builtAt - a.builtAt);
}

// The WDA runner bundles installed on the phone (devicectl), or undefined when they cannot be read.
export function phoneWdaBundles(udid: string | undefined): string[] | undefined {
  if (!udid) return undefined;
  const tmp = mkdtempSync(join(tmpdir(), 'wda-apps-'));
  try {
    execFileSync('xcrun', ['devicectl', 'device', 'info', 'apps', '--device', udid, '--json-output', join(tmp, 'apps.json')], { stdio: 'ignore', timeout: 60_000 });
    const apps: any[] = JSON.parse(readFileSync(join(tmp, 'apps.json'), 'utf8')).result?.apps ?? [];
    return apps.map(a => String(a.bundleIdentifier ?? '')).filter(id => /WebDriverAgentRunner/.test(id)).map(id => id.replace(/\.xctrunner$/, ''));
  } catch { return undefined; } finally { rmSync(tmp, { recursive: true, force: true }); }
}

export type WdaChoice = { build?: WdaBuild; why: string; warn?: string; refused: WdaBuild[] };

// SPEC_AGENT_V2_WDA_DERIVED, when set, names the build. Otherwise: of the builds that can still be installed, the one
// whose bundle is already on the phone (its developer is trusted there; launching another developer's WDA would cost
// a trust), else the newest. Builds without an .xctestrun count only when no build has one (Appium builds WDA then).
export function chooseWdaBuild(udid?: string, opts: { needXctestrun?: boolean } = {}): WdaChoice {
  const all = wdaBuilds();
  const forced = env('WDA_DERIVED');
  if (forced) {
    const b = readWdaBuild(forced);
    if (!b) return { why: `SPEC_AGENT_V2_WDA_DERIVED=${forced} holds no WDA build`, refused: [] };
    return b.problem ? { why: `SPEC_AGENT_V2_WDA_DERIVED names ${forced}, but ${b.problem}`, refused: [b] }
      : { build: b, why: 'named by SPEC_AGENT_V2_WDA_DERIVED', refused: [] };
  }
  const pool = opts.needXctestrun === false ? all : all.filter(b => b.xctestrun);
  const ok = pool.filter(b => !b.problem), refused = pool.filter(b => b.problem);
  if (!ok.length) return { why: pool.length ? 'no WDA build in DerivedData can be installed' : 'no prebuilt WDA build in DerivedData', refused };
  const onPhone = phoneWdaBundles(udid);
  const same = onPhone && ok.find(b => onPhone.includes(b.bundle));
  if (same) return { build: same, why: `its bundle ${same.bundle} is the WDA on the phone`, refused };
  const b = ok[0];
  const warn = onPhone?.length
    ? `the phone holds ${onPhone.join(', ')}, which no usable build matches: the first launch of ${b.bundle} (${b.teamName}) needs the phone to trust ${b.signer} once`
    : undefined;
  return { build: b, why: 'the newest build that can be installed', warn, refused };
}

export function profileLine(b: WdaBuild | undefined): string {
  if (!b) return 'WDA profile: no WDA build in DerivedData';
  if (!Number.isFinite(b.profileExpires)) return 'WDA profile: expiry not readable';
  const h = (b.profileExpires - Date.now()) / 3_600_000;
  const when = new Date(b.profileExpires).toLocaleString('sv-SE').slice(0, 16);
  const who = `${b.bundle}, ${b.teamName} ${b.team}, ${b.dir.split('/').pop()}`;
  if (h <= 0) return `WDA profile EXPIRED ${when} (${who}): WDA will not launch; rebuild it (run-ios.md › The WDA profile lasts 7 days) before any restart`;
  return `WDA build ${who}; profile expires ${when} (${h < 48 ? `${h.toFixed(1)} h` : `${(h / 24).toFixed(1)} days`})${h < 24 ? ' — WARNING: rebuild it before it runs out, between segments (run-ios.md › The WDA profile lasts 7 days)' : ''}`;
}

export function refusedLines(c: WdaChoice): string {
  return c.refused.map(b => `  - ${b.dir.split('/').pop()} (${b.bundle}, ${b.teamName}): ${b.problem}`).join('\n');
}
