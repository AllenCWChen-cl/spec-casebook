// Shared by the readiness CLI and skill lint. Importing the catalog never probes the machine.
export type Phone = 'android' | 'ios';
export type Capability = { id: string; name: string; need: string[]; optional?: string[]; phone?: Phone | 'both' };
export type Check = { id: string; label: string; ok: boolean; detail: string; fix: string };

// capability → the checks it needs (required) and those that only help (optional)
export const CAPS: Capability[] = [
  { id: 'pm-questions', name: 'Knowledge Center PM questions (offline dry run and legacy review, live access checked separately)', need: ['node'] },
  { id: 'table', name: 'Test-case table from a spec (spec-agent-v2)', need: ['node', 'deps'], optional: ['macos', 'swift', 'figmaMcp', 'atlassianMcp'] },
  { id: 'jira', name: 'Inspect a Jira or Kanban ticket, its scope, status and spec links (read only)', need: ['node', 'atlassianMcp'] },
  { id: 'figma-changes', name: 'Find changed Figma boards and wording since the last inventory', need: ['node', 'figmaMcp'] },
  { id: 'run-android', name: 'Run a table on an Android phone', phone: 'android', need: ['node', 'deps'], optional: ['python'] },
  { id: 'run-ios', name: 'Run a table on the QA iPhone', phone: 'ios', need: ['node', 'deps'], optional: ['python'] },
  { id: 'run-analysis', name: 'Audit times, waits, results and Claude or Codex usage, or analyze tool calls in Claude transcripts', need: ['node'] },
  { id: 'replay', name: 'Preview repeat-run routes and backtest replay and known failures', need: ['node'] },
  { id: 'credits', name: 'Estimate in-app credits for open cases or one segment', need: ['node'] },
  { id: 'run-comparison', name: 'Render a bilingual management comparison of completed runs', need: ['node'] },
  { id: 'ebugs', name: 'Draft and file eBugs (ebug-draft-generator, ebug-tr-filer)', need: ['node', 'python', 'ecl'] },
  { id: 'qr', name: 'Verify a TR\'s bugs and file its QA Report (qa-report)', phone: 'both', need: ['node', 'python', 'ecl'] },
  { id: 'design', name: 'Check the app against the Design Figma with or without a table (figma, conformance)', phone: 'both', need: ['node', 'python', 'figmaDesign'], optional: ['figmaToken'] },
  { id: 'figma-data', name: 'Full Design Figma data (figma, source)', need: ['node', 'figmaDesign'], optional: ['figmaToken'] },
  { id: 'mui', name: 'MUI (translation and truncation) phase', phone: 'both', need: ['node', 'deps'], optional: ['ecl'] },
  { id: 'mui-strings', name: 'Check Android translations from an APK offline, without a phone', need: ['node', 'aapt2'] },
  { id: 'knowledge', name: 'Domain knowledge: add to it, read a brief, check it (domain-knowledge, knowledge.ts)', need: ['node'] },
  { id: 'at', name: 'Convert a table to AT checklist and code; read an AT repo into the AT reference (at-conversion)', need: ['node', 'deps', 'python'], optional: ['atCreds'] },
  { id: 'whats-next', name: 'Refresh the Dashboard\'s To do summary (whats-next)', need: ['node'] },
  { id: 'crash', name: 'Crash rates from iDelphiva, the weekly eBug report and release KPIs for S1 CS eBugs and D+7 crash-free users (crash-rate, crash.ts, known-bugs.ts, quality.ts)', need: ['node'], optional: ['ecl'] },
  { id: 'cs', name: 'CS summary with tickets expanded by default, store reviews, linked and unassigned issues, CS eBugs and cumulative suggestions (cs-report, cs.ts, quality.ts)', need: ['node'] },
  { id: 'dashboard', name: 'Page servers: Dashboard, each table\'s pages, Settings, Rules and knowledge (pages.ts)', need: ['node', 'deps'], optional: ['ecl', 'atCreds'] },
  { id: 'hub', name: 'The hub: send this computer\'s files to it, or host it (hub.ts, pages.ts --hub)', need: ['node', 'hubNamed', 'hubSend'], optional: ['hubPages'] },
  { id: 'rules', name: 'Rules and product profiles: see them, add one, add a product (AGENTS.md, preferences/, profile.ts)', need: ['node'] },
  { id: 'roadmap', name: 'Roadmap and entry points from the team\'s sheets (roadmap.ts, entry-points.ts); skip a roadmap item (skip.ts)', need: ['node'] },
  { id: 'upkeep', name: 'Upkeep: disk use, pre-push checks, skill sync, catalog, reference and command checks (runs-storage.ts, pr-check.ts, skill-lint.ts)', need: ['node', 'deps'] },
  { id: 'install', name: 'Install the software this computer lacks, for everything or for the parts named (install, install.ts)', need: ['node'] },
];

// what presence cannot show: a token may have expired, and an agent's connectors and browser sign-ins are out of a script's reach
const CONFIRM: Record<string, string> = {
  ecl: 'the eCL token still works', figmaMcp: 'the active agent has the Figma servers for the files in scope, each signed in with its own account',
  figmaDesign: 'the active agent has figma-design signed in with the Design account',
  atlassianMcp: 'the active agent has Atlassian signed in with access to the ticket',
  iphone: 'the intended iPhone is trusted, unlocked and allows UI automation. Check WDA signing and trust before a run',
  figmaToken: 'the Figma REST token still works', atCreds: 'the ReportPortal / Jenkins keys still work',
  eclWeb: 'eCL is signed in in the browser pane (old-ASP TRs, the QA Report form)', onedrive: 'company OneDrive is signed in in the browser pane (builds from a TR)',
  idelphiva: 'the iDelphiva connector is connected in Claude (crash rates)', mail: 'a mail connector is connected in Claude (optional: a report can be handed over as a file)',
  kc: 'Knowledge Center account, token and network (only to send a question)',
};
const SIGNINS: Record<string, string[]> = { 'pm-questions': ['kc'], 'run-android': ['onedrive'], 'run-ios': ['onedrive'], ebugs: ['eclWeb'], qr: ['eclWeb', 'onedrive'], crash: ['idelphiva'], cs: ['mail'] };

const PHONE_CHECKS: Record<Phone, string[]> = {
  android: ['appium', 'uiautomator2', 'adb'],
  ios: ['appium', 'macos', 'xcode', 'xcuitest', 'iphone', 'wda'],
};

type Status = { ready: boolean; missing: Check[]; optional_missing: Check[]; confirm: string[] };
export type Readiness = Status & { id: string; name: string; platform?: Phone; platforms?: Record<Phone, Status> };

/** Keep one catalog row per ID. When no phone is selected, either complete setup can serve the request. */
export function readiness(c: Capability, check: (id: string) => Check, platform?: Phone): Readiness {
  const status = (phone?: Phone): Status => {
    const required = [...c.need, ...(phone ? PHONE_CHECKS[phone] : [])];
    if (phone === 'android' && c.id === 'mui') required.push('aapt2');
    const need = required.map(check), opt = (c.optional ?? []).map(check);
    const present = [...need, ...opt].filter(x => x.ok).map(x => x.id);
    return { ready: need.every(x => x.ok), missing: need.filter(x => !x.ok), optional_missing: opt.filter(x => !x.ok),
      confirm: [...present, ...(SIGNINS[c.id] ?? [])].flatMap(id => CONFIRM[id] ?? []) };
  };
  const { id, name } = c;
  if (c.phone !== 'both' || platform) {
    const phone = c.phone === 'both' ? platform : c.phone;
    return { id, name, platform: phone, ...status(phone) };
  }
  const platforms = { android: status('android'), ios: status('ios') };
  const summary = status();
  if (!platforms.android.ready && !platforms.ios.ready && summary.ready) {
    summary.ready = false;
    summary.missing.push({ id: 'phone', label: 'One configured phone', ok: false, detail: 'neither platform is ready',
      fix: 'See platforms.android or platforms.ios, or select --platform android or --platform ios' });
  }
  return { id, name, ...summary, platforms };
}

/** Only real, available iPhones on USB count. Never include device names or identifiers in the result. */
export function connectedIphones(list: string | null): number | undefined {
  try {
    const devices = JSON.parse(list ?? '');
    if (Array.isArray(devices)) return devices.filter(d => d?.simulator === false && d.available === true &&
      d.platform === 'com.apple.platform.iphoneos' && /^iPhone/.test(d.modelCode) && d.interface === 'usb').length;
  } catch {}
}
