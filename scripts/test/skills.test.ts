// Product-neutral skills (scripts/skill-lint.ts) and product profiles (scripts/profile.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { basename } from 'node:path';
import { lintRegressions, specificLines } from '../lib/skills.ts';
import { productByEcl, profileFiles } from '../lib/profile.ts';
import { listFeatures } from '../lib/library.ts';

test('specificLines finds product, ticket and request mentions, not the frontmatter', () => {
  const text = ['---', 'name: x', 'description: for PowerDirector and others', '---', '# Title',
    'Tap the button once.', 'On PDR-A the prefix differs.', 'See DRA262611P0331 and REQ-038.', 'Read `library/<product>/x`.', 'TR260915-0007 is the example.'].join('\n');
  assert.deepEqual(specificLines(text).map(l => l.line), [7, 8, 10]);
});

test('no skill file holds more product-specific lines than its baseline', () => {
  assert.deepEqual(lintRegressions(), []);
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
