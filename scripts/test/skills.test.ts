// Product-neutral skills (scripts/skill-lint.ts) and product profiles (scripts/profile.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { CAPS } from '../lib/capabilities.ts';
import { capabilityDocProblems } from '../lib/capability-docs.ts';
import { capabilityProblems, lintRegressions, specificLines, platformLines, platformRegressions } from '../lib/skills.ts';
import { productByEcl, profileFiles } from '../lib/profile.ts';
import { listFeatures } from '../lib/library.ts';

test('specificLines finds product, ticket and request mentions, not the frontmatter', () => {
  const text = ['---', 'name: x', 'description: for PowerDirector and others', '---', '# Title',
    'Tap the button once.', 'On PDR-A the prefix differs.', 'See DRA262611P0331 and REQ-038.', 'Read `library/<product>/x`.', 'TR260915-0007 is the example.'].join('\n');
  assert.deepEqual(specificLines(text).map(l => l.line), [7, 8, 10]);
});

test('no skill file holds more product-specific lines than its baseline', () => {
  assert.deepEqual(lintRegressions(), []);
  assert.deepEqual(platformRegressions(), []);   // one platform's tooling stays out of the shared references (2026-12-08)
});

test('capabilities covers the registry and script index with valid references and command examples', () => {
  assert.deepEqual(capabilityDocProblems(CAPS.map(c => c.id)), []);
});

test('help lint checks reference files, links, script coverage and commands without executing them', t => {
  const root = mkdtempSync(join(tmpdir(), 'capability-docs-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, '.claude/skills/capabilities'), refs = join(dir, 'references');
  mkdirSync(refs, { recursive: true });
  mkdirSync(join(root, 'scripts'));
  writeFileSync(join(root, 'package.json'), JSON.stringify({ scripts: { test: 'node --test' } }));
  writeFileSync(join(root, 'scripts/hub.ts'), "throw Error('never run this'); // fixture\nif (cmd === 'push') has('--dry-run');");
  writeFileSync(join(root, 'README.md'), '## Scripts\n| Script | Purpose |\n|---|---|\n| `hub.ts` | Send |\n');
  writeFileSync(join(dir, 'SKILL.md'), ['## Capabilities', '| Name | Script id |', '|---|---|', '| Hub | `hub` |',
    '## Questions', '[Guide](references/guides.md#hub-send)', '[FAQ](references/faq.md)'].join('\n'));
  writeFileSync(join(refs, 'guides.md'), '## hub: Send\n`node scripts/hub.ts push --dry-run`\n');
  const check = () => capabilityDocProblems(['hub'], root);
  assert.match(check().join('\n'), /broken link references\/faq.md/);
  const faq = join(refs, 'faq.md');
  writeFileSync(faq, '[External](https://example.com/) [Script](../../../../scripts/hub.ts) `npm test`');
  assert.deepEqual(check(), []);
  writeFileSync(join(root, 'scripts/new-tool.ts'), '');
  writeFileSync(join(refs, 'unused.md'), 'An unlinked guide.');
  writeFileSync(faq, ['[Old heading](guides.md#hub-old)', '`references/lost.md`', '`npm run absent`',
    '```bash', 'node scripts/hub.ts send --retired', '```', '`node scripts/removed.ts`'].join('\n'));
  const errors = check().join('\n');
  for (const s of ['missing heading guides.md#hub-old', 'missing reference references/lost.md', 'unknown npm script absent',
    'no command send', 'no option --retired', 'missing command scripts/removed.ts', 'undocumented scripts/new-tool.ts', 'unlinked reference'])
    assert.ok(errors.includes(s), errors);
});

test('capability lint allows shared guides and repeated menu entries, and reports missing, unknown and duplicate IDs', () => {
  const menu = [
    '## Capabilities', '| Group | Capability | Skill / page | Script id |', '|---|---|---|---|',
    '| Runs | Run | `hub` | `run-android` / `run-ios` |',
    '| Runs | Resume | script | `run-ios` |', '| Setup | Setup | script | (all) |',
    '## Which one to pick', '| Share | `hub` |',
  ].join('\n');
  const ids = ['run-android', 'run-ios'], guides = '## run-android, run-ios: run a table';
  assert.deepEqual(capabilityProblems(ids, menu, guides), []);
  assert.deepEqual(capabilityProblems([...ids, 'hub'], menu, guides + '\n## hub: share'), ['SKILL.md menu: missing capability "hub"']);
  assert.deepEqual(capabilityProblems([...ids, 'run-ios'], menu.replace('run-android', 'typo'), guides + '\n## run-ios, typo: extra'), [
    'CAPS: duplicate capability "run-ios"', 'guides.md: duplicate capability "run-ios"',
    'SKILL.md menu: missing capability "run-android"', 'SKILL.md menu: unknown capability "typo"', 'guides.md: unknown capability "typo"',
  ]);
  assert.deepEqual(capabilityProblems(ids, menu, '## run-android: run'), ['guides.md: missing capability "run-ios"']);
});

test('profile files: preferences first, then the skill; profile/ is not a feature', () => {
  const files = profileFiles('pdr', 'qa-report').map(f => basename(f));
  assert.deepEqual(files, ['preferences.md', 'qa-report.md']);
  assert.ok(!listFeatures().some(f => f.endsWith('/profile')));
});

test('an eCL product name leads to its product, platform and prefix', () => {
  const p = productByEcl('PowerDirector Mobile for Android');
  assert.equal(p?.id, 'pdr'); assert.equal(p?.platform, 'android'); assert.equal(p?.settings.short_prefix, 'PDR-A');
  assert.equal(productByEcl('No such product'), null);
});

test('a line naming one platform\'s tooling is counted; platform files are exempt by name', () => {
  assert.equal(platformLines('Use `waitfor` for every wait.\nRestart WDA with xcodebuild.\nPress by resource-id.\n').length, 2);
  assert.equal(platformLines('---\ndescription: adb and WDA\n---\nShared text.\n').length, 0);   // frontmatter is exempt
});
