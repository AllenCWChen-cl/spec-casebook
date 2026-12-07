// The shared-component rules for every page (scripts/page-lint.ts; page-checks.md › Shared components).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { breakpoints, lintFile, ownDuration, ownRadius, ownType, separators, tinyText } from '../page-lint.ts';

test('every page template passes', () => {
  execFileSync(process.execPath, [join(import.meta.dirname, '..', 'page-lint.ts')], { encoding: 'utf8' });
});

test('a page may place a shared class but not restyle it', () => {
  assert.deepEqual(lintFile('x.tpl', '.legend > .cb-meta { margin-right: auto }'), []);
  assert.deepEqual(lintFile('x.tpl', '.row small:not(.cb-meta) { gap: 4px }'), []);
  assert.equal(lintFile('x.tpl', '.legend .cb-link { color: red; text-decoration: none }').length, 1);
});

test('an icon-only button needs an aria-label', () => {
  assert.equal(lintFile('x.tpl', '<button type="button"><svg viewBox="0 0 1 1"></svg></button>').length, 1);
  assert.deepEqual(lintFile('x.tpl', '<button aria-label="Reload"><svg></svg></button>'), []);
  assert.deepEqual(lintFile('x.tpl', '<button><svg></svg>Fold</button> <button aria-label="R"><svg></svg></button>'), []);
});

test('separators typed between elements are counted', () => {
  assert.equal(separators('<b>1</b> · <a href="#">x</a>'), 1);
  assert.equal(separators("'<span aria-hidden=\"true\">·</span>'"), 1);
  assert.equal(separators('Tests · Pass'), 0);
  assert.equal(separators('<span class="nw">· GM <b>x</b></span>'), 1);
  assert.equal(separators("[a, b].join(' · ')"), 1);
});

test('a page is a zoomable standards-mode document', () => {
  const ok = '<!doctype html><html lang="en"><meta name="viewport" content="width=device-width, initial-scale=1"><title>x</title>';
  assert.deepEqual(lintFile('x.tpl', ok), []);
  assert.equal(lintFile('x.tpl', ok.replace('<!doctype html>', '')).length, 1);
  assert.equal(lintFile('x.tpl', ok.replace(' lang="en"', '')).length, 1);
  assert.equal(lintFile('x.tpl', ok.replace('initial-scale=1', 'initial-scale=1, user-scalable=no')).length, 1);
});

test('images, new tabs, clicks and focus', () => {
  assert.equal(lintFile('x.tpl', '<img src="a.png">').length, 1);
  assert.deepEqual(lintFile('x.tpl', '<img src="a.png" alt="">'), []);
  assert.equal(lintFile('x.tpl', '<a href="x" target="_blank">x</a>').length, 1);
  assert.equal(lintFile('x.tpl', '<div class="c" onclick="go()">x</div>').length, 1);
  assert.equal(lintFile('x.tpl', '.b:focus { outline: none }').length, 1);
  assert.deepEqual(lintFile('x.tpl', '.b:focus-visible { outline: none; box-shadow: 0 0 0 2px red }'), []);
});

test('breakpoints and text sizes are counted', () => {
  assert.equal(breakpoints('@media (max-width: 600px) {} @media (max-width: 720px) {} @media (min-width: 1061px) {}'), 1);
  assert.equal(tinyText('.a { font-size: 11px } .b { font: 600 10px/1 var(--body) } .c { font-size: 12px }'), 2);
});

test('sizes come from the shared tokens', () => {
  assert.equal(ownType('.a { font-size: 0.85rem } .b { font: 600 13px/1 var(--body) }'), 2);
  assert.equal(ownType('.a { font-size: var(--fs-sm) } .b { font: 600 var(--fs-xs, 12px)/1 var(--mono) } .c { font-size: 0.8em } input { font-size: max(16px, 1em) }'), 0);
  assert.equal(ownRadius('.a { border-radius: 10px } .b { border-radius: 0 6px 6px 0 }'), 2);
  assert.equal(ownRadius('.a { border-radius: var(--r-lg) } .b { border-radius: 50% } .c { border-radius: 0 var(--r-md, 6px) var(--r-md, 6px) 0 }'), 0);
  assert.equal(ownDuration('.a { transition: opacity .2s } .b { transition-duration: 150ms }'), 2);
  assert.equal(ownDuration('.a { transition: transform var(--dur) ease } .b { transition: none }'), 0);
});
