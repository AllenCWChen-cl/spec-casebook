// Simulated tool inventories keep these tests independent of phones, sign-ins and the hub.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { CAPS, connectedIphones, readiness, type Check, type Phone } from '../lib/capabilities.ts';

function inspect(id: string, absent: string[], platform?: Phone) {
  const probed = new Set<string>();
  const check = (key: string): Check => {
    probed.add(key);
    return { id: key, label: key, ok: !absent.includes(key), detail: '', fix: '' };
  };
  return { ...readiness(CAPS.find(c => c.id === id)!, check, platform), probed };
}

const ios = ['iphone', 'wda', 'xcuitest', 'xcode', 'macos'];
const android = ['adb', 'uiautomator2', 'aapt2'];
for (const id of ['qr', 'design', 'mui']) {
  test(id + ' uses only the selected phone and accepts either complete setup by default', () => {
    for (const platform of ['ios', 'android'] as const) {
      const other = platform === 'ios' ? 'android' : 'ios';
      const absent = platform === 'ios' ? android : ios;
      const single = inspect(id, absent, platform);
      assert.equal(single.ready, true);
      assert.equal(single.platform, platform);
      assert.ok(absent.every(key => !single.probed.has(key)));
      const both = inspect(id, absent);
      assert.equal(both.ready, true);
      assert.deepEqual(both.missing, []);
      assert.equal(both.platforms![platform].ready, true);
      assert.equal(both.platforms![other].ready, false);
    }
    const neither = inspect(id, ['adb', 'iphone']);
    assert.equal(neither.ready, false);
    assert.deepEqual(neither.platforms!.android.missing.map(m => m.id), ['adb']);
    assert.deepEqual(neither.platforms!.ios.missing.map(m => m.id), ['iphone']);
    assert.equal(inspect(id, ['appium']).ready, false);
  });
}

test('driver, local iOS build, account and Design prerequisites are distinguished', () => {
  for (const check of ios) assert.equal(inspect('run-ios', [check]).ready, false);
  assert.equal(inspect('run-android', ['uiautomator2']).ready, false);
  assert.equal(inspect('qr', ['ecl']).ready, false);
  assert.equal(inspect('design', ['figmaMcp', 'figmaToken']).ready, true);
  assert.equal(inspect('design', ['figmaDesign']).ready, false);
  assert.equal(inspect('figma-data', ['figmaDesign']).ready, false);
  assert.equal(inspect('figma-changes', ['figmaMcp']).ready, false);
  assert.equal(inspect('jira', ['atlassianMcp']).ready, false);
  assert.ok(inspect('jira', []).confirm.some(s => s.includes('Atlassian')));
  assert.ok(inspect('qr', [], 'ios').confirm.some(s => s.includes('WDA')));
});

test('offline Android translations only need Node and aapt2, which full Android MUI also requires', () => {
  const strings = inspect('mui-strings', ['adb', 'appium', 'uiautomator2', 'ecl']);
  assert.equal(strings.ready, true);
  assert.deepEqual([...strings.probed], ['node', 'aapt2']);
  assert.equal(inspect('mui-strings', ['aapt2']).ready, false);
  assert.equal(inspect('mui', ['aapt2'], 'android').ready, false);
  assert.equal(inspect('mui', ['aapt2'], 'ios').ready, true);
  for (const id of ['run-analysis', 'replay', 'credits']) assert.deepEqual([...inspect(id, []).probed], ['node']);
});

test('the iPhone probe excludes simulators, unavailable devices, wireless connections and other Apple hardware', () => {
  const phone = { simulator: false, available: true, platform: 'com.apple.platform.iphoneos', modelCode: 'iPhone15,2', interface: 'usb' };
  assert.equal(connectedIphones(JSON.stringify([phone, { ...phone, simulator: true }, { ...phone, available: false },
    { ...phone, interface: 'network' }, { ...phone, modelCode: 'iPad15,1' }])), 1);
  assert.equal(connectedIphones('[]'), 0);
  assert.equal(connectedIphones('not a device list'), undefined);
  assert.equal(connectedIphones(null), undefined);
});

test('readiness CLI handles combined flags and rejects an invalid or incompatible platform', () => {
  const cli = (...args: string[]) => spawnSync(process.execPath, ['scripts/capabilities.ts', ...args], { encoding: 'utf8' });
  const result = cli('--platform', 'android', 'mui-strings', '--json');
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout).capabilities.map((c: { id: string }) => c.id), ['mui-strings']);
  assert.equal(cli('qr', '--platform', 'other').status, 2);
  assert.equal(cli('mui-strings', '--platform', 'ios').status, 2);
  assert.equal(cli('run-ios', '--platform', 'android').status, 2);
});
