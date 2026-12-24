// The translation reader and its readiness check must select the same SDK and build tools.
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export function aapt2Path(): string | undefined {
  const sdk = [process.env.ANDROID_HOME, process.env.ANDROID_SDK_ROOT, join(homedir(), 'Library', 'Android', 'sdk')]
    .find(d => d && existsSync(join(d, 'build-tools')));
  if (!sdk) return;
  const tools = join(sdk, 'build-tools'), bin = process.platform === 'win32' ? 'aapt2.exe' : 'aapt2';
  try {
    const version = readdirSync(tools).filter(v => existsSync(join(tools, v, bin)))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop();
    if (version) return join(tools, version, bin);
  } catch {}
}
