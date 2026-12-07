// at-conversion: the flow checks, the checklist and skeleton renderers, the test-file check and the locator rules
// (scripts/lib/at-convert.ts). No phone, no AT repo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { actionLine, checkCode, linkOf, checkFlow, checkTests, checklistSheet, className, knownIds, locatorOf, parseTests, renderChecklist, renderSkeleton, runActions, type Flow, type Selection } from '../lib/at-convert.ts';

const sel: Selection = { feature: 'pdr/demo', platform: 'android', priorities: ['P1'], table_version: 3, order_from: 'r1-full', made: '2026-12-01', not_ready: [],
  cases: [{ id: 'TC-001', priority: 'P1', section: 'Entry', result: 'Pass', run: 'r1-full', ebugs: [] }, { id: 'TC-002', priority: 'P1', section: 'Entry', result: 'Fail', run: 'r1-full', ebugs: ['DRA262611P0001'] },
    { id: 'TC-003', priority: 'P1', section: 'Entry', result: 'Pass', run: 'r1-full', ebugs: [] }] };
const flow: Flow = { feature: 'video_enhance', classes: [{ title: 'AI Video Enhance from launcher', steps: [
  { action: 'Launch AP', expect: 'Enter launcher' },
  { action: 'Tap shortcut "AI Video Enhance"', expect: 'Demo page title is "AI Video Enhance"', cases: ['TC-001'] },
  { action: 'Tap "Try It Now"', expect: 'Enter "Add Media"', cases: ['TC-003'] },
  { action: 'Check the "Don\'t show again" box', expect: 'Only the "Video" tab is shown', cases: ['TC-002'] }] }] };

test('a complete flow has no errors and renders the outline', () => {
  assert.deepEqual(checkFlow(flow, sel), { errors: [], warnings: [] });
  assert.equal(renderChecklist(flow), "AI Video Enhance from launcher\n\tLaunch AP → Enter launcher\n\tTap shortcut 'AI Video Enhance' → Demo page title is 'AI Video Enhance'\n\tTap 'Try It Now' → Enter 'Add Media'\n\tCheck the 'Don't show again' box → Only the 'Video' tab is shown\n");
  const sheet = checklistSheet(flow);
  assert.equal(sheet.name, 'Video Enhance');
  assert.deepEqual(sheet.rows.slice(0, 5).map(r => [r.kind, ...r.cells]), [['title', 'PowerDirector Android Video Enhance Standard Functional Test', '', '', ''], ['header', 'Step', '', 'Expected Result', 'Note'],
    ['section', 'AI Video Enhance from launcher', '', '', ''], ['step', 1, 'Launch AP', 'Enter launcher', ''], ['step', 2, 'Tap shortcut "AI Video Enhance"', 'Demo page title is "AI Video Enhance"', 'TC-001']]);
});

test('flow errors: uncovered case, quotes, missing launch, failed case before others', () => {
  const bad: Flow = { feature: 'Video Enhance', left_out: [{ case: 'TC-003', why: 'no' }], classes: [{ title: 'A', steps: [
    { action: 'Tap 「Try It Now」', expect: "Opens 'Add Media'", cases: ['TC-002'] }, { action: 'Step 2: Tap x → y', cases: ['TC-001'] }] }] };
  const r = checkFlow(bad, sel), has = (t: string) => assert.ok(r.errors.some(e => e.includes(t)), `${t}\n${r.errors.join('\n')}`);
  has('lower-case snake name'); has('step 1 must be'); has('single-quoted name'); has('「」'); has('「→」 inside'); has('no 「Step N:」'); has('has no expected result'); has('say why');
  assert.ok(r.warnings.some(w => w.includes('failed in the run are followed by other cases') && w.includes('TC-002')));
  assert.ok(checkFlow({ ...flow, classes: [{ ...flow.classes[0], steps: flow.classes[0].steps.slice(0, 3) }] }, sel).errors.some(e => e.startsWith('TC-002')));
});

test('a run segment split into a section per case is warned about; partial cases need a step and a reason', () => {
  const ids = ['TC-010', 'TC-011', 'TC-012', 'TC-013'];
  const s: Selection = { ...sel, cases: ids.map(id => ({ id, priority: 'P1', section: 'Grid', result: 'Pass', run: 'r1-full', segment: 'R1-g', ebugs: [] })) };
  const one = (id: string, n: number) => ({ title: `Grid ${n}`, steps: [{ action: 'Launch AP', expect: 'Enter launcher' }, { action: 'Check the price', expect: 'Show "4"', cases: [id] }] });
  const split = checkFlow({ feature: 'grid', classes: ids.map(one) }, s);
  assert.ok(split.warnings.some(w => w.includes('segment R1-g: its 4 cases are spread over 4 sections')));
  const wired: Flow = { feature: 'grid', classes: [{ title: 'Grid from shortcut', steps: [{ action: 'Launch AP', expect: 'Enter launcher' }, ...ids.map(id => ({ action: 'Check the price', expect: 'Show "4"', cases: [id] }))] }],
    partial: [{ case: 'TC-011', why: 'walked to the row before the generation only' }, { case: 'TC-099', why: 'x' }] };
  const r = checkFlow(wired, s);
  assert.equal(r.warnings.length, 0);
  assert.ok(r.errors.some(e => e.includes('partial TC-099: say what')) && r.errors.some(e => e.includes('partial TC-099 is in no step')));
});

test('the skeleton matches the flow, and a changed test file is caught', () => {
  const py = renderSkeleton(flow), cls = className('AI Video Enhance from launcher');
  assert.equal(cls, 'Test_ai_video_enhance_from_launcher');
  assert.match(py, /from src\.pages\.video_enhance_page import VideoEnhancePage/);
  assert.match(py, /    @pytest\.mark\.dependency\(\)\n    def test_001\(self\):\n        """Launch AP → Enter launcher"""/);
  assert.match(py, /depends=\['Test_ai_video_enhance_from_launcher::test_003'\]\)\n    def test_004/);
  assert.deepEqual(checkTests(py, flow), { errors: [], warnings: [], empty: 4, steps: 4 });
  const filled = py.replace('"""Launch AP → Enter launcher"""', '"""Launch AP → Enter launcher"""\n        assert self.home.is_on_home_page(), "Not on home page"');
  assert.equal(checkTests(filled, flow).empty, 3);
  assert.equal(parseTests(filled)[0].tests[0].body, true);
  const broken = filled.replace("test_004(self)", "test_004_tabs(self)").replace("Enter 'Add Media'\"\"\"", "Enter Add Media\"\"\"\n        pytest.skip('x')");
  const r = checkTests(broken, flow);
  assert.ok(r.errors.some(e => e.includes('test_004_tabs')) && r.errors.some(e => e.includes('is not the checklist step')));
  assert.ok(r.warnings.some(w => w.includes('pytest.skip')));
});

test('a Check step is no link of the chain: the next step depends on the last step that acted', () => {
  const steps = [{ action: 'Launch AP', expect: 'Enter launcher' }, { action: 'Tap "Try It Now"', expect: 'Enter "Add Media"' },
    { action: 'Check the title', expect: 'Show "Add Media"' }, { action: 'Check the tab', expect: 'Show "Video"' }, { action: 'Tap "Next"', expect: 'Enter timeline' }];
  assert.deepEqual(steps.map((_, i) => linkOf(steps, i)), [null, 0, 1, 1, 1]);
  const f: Flow = { feature: 'video_enhance', classes: [{ title: 'Walk', steps }] }, py = renderSkeleton(f);
  assert.match(py, /depends=\['Test_walk::test_002'\]\)\n    def test_005/);
  assert.deepEqual(checkTests(py, f).errors, []);
  assert.ok(checkTests(py.replace("depends=['Test_walk::test_002'])\n    def test_005", "depends=['Test_walk::test_004'])\n    def test_005"), f).errors.some(e => e.includes('test_005: depends on')));
  // a case that failed on a Check step hides nothing; on an action step it does
  const failed: Flow = { feature: 'video_enhance', classes: [{ title: 'Walk', steps: [{ action: 'Launch AP', expect: 'Enter launcher' },
    { action: 'Check the box', expect: 'Not ticked', cases: ['TC-002'] }, { action: 'Tap "Next"', expect: 'Enter "Add Media"', cases: ['TC-001', 'TC-003'] }] }] };
  assert.ok(!checkFlow(failed, sel).warnings.some(w => w.includes('followed by other cases')));
});

test('recorded actions give locators; activity.log fills in for runs without actions.jsonl', () => {
  assert.equal(locatorOf({ id: 'tv_title', text: 'AI Video Enhance' }), "id_('tv_title')");
  assert.equal(locatorOf({ desc: 'Back' }), "aid_('Back')");
  assert.equal(locatorOf({ text: "Don't show again" }), "text_('Don\\'t show again')");
  assert.equal(locatorOf({ cls: 'View', click: { id: 'card' } }), "id_('card')");
  assert.match(locatorOf({ id: 'item', of: 4, index: 2, label: '1080p' })!, /4 on screen, this is index 2: pick it by its text '1080p'/);
  assert.match(actionLine({ cmd: 'tap', args: ['540', '1500'] }), /coordinates only/);
  assert.match(actionLine({ cmd: 'tap', args: ['540', '1500'], el: { id: 'btn_ok', cls: 'Button', text: 'OK' } }), /⇒ id_\('btn_ok'\)  \[Button 'OK'\]/);
  const dir = mkdtempSync(join(tmpdir(), 'at-'));
  writeFileSync(join(dir, 'activity.log'), ['2026-11-26T08:24:17.917Z case TC-317', '2026-11-26T08:24:18.042Z id btnBack', '2026-11-26T08:24:19.000Z els ', '2026-11-26T08:24:28.276Z case TC-020', '2026-11-26T08:24:30.000Z back ', '2026-11-26T08:24:31.000Z tap 5 6'].join('\n'));
  let a = runActions(dir);
  assert.equal(a.source, 'activity.log'); assert.deepEqual(a.byCase.get('TC-317')!.map(x => x.cmd), ['id']); assert.deepEqual(a.byCase.get('TC-020')!.map(x => x.cmd), ['back', 'tap']);
  writeFileSync(join(dir, 'actions.jsonl'), JSON.stringify({ case: 'TC-020', cmd: 'tap', args: ['5', '6'], el: { id: 'sort_button' } }) + '\n');
  a = runActions(dir);
  assert.equal(a.source, 'actions.jsonl'); assert.equal(a.byCase.get('TC-020')!.length, 1); assert.equal(a.byCase.get('TC-317')!.length, 1);
  const known = knownIds([dir]); assert.ok(known.has('sort_button') && known.has('btnBack'));
  const c = checkCode([{ path: 'code/src/pages/x_page.py', text: "from src.pages.base_page import BasePage\nfrom src.pages.home_page import HomePage\nA = id_('sort_button')\nB = id_('made_up')\n" }], known);
  assert.ok(c.errors.some(e => e.includes('imports another page (home_page)')));
  assert.deepEqual(c.warnings.filter(w => w.includes('not seen')).length, 1);
});

test('checkMaterial: media names outside the AT album are refused, TODO lines and docstrings let through', async () => {
  const { checkMaterial } = await import('../lib/at-convert.ts');
  const album = { album: 'ALBUM', files: [{ name: 'photo.jpg' }, { name: 'video_9_16.mp4' }] };
  const text = ['"""Uses own.mp4 in a docstring."""', "A = 'photo.jpg'", "B = 've-1230.mp4'", "C = 'x-60fps.mp4'  # TODO: add x-60fps.mp4 to the AT material",
    "D = f'[AID]TimeLinePhoto_{photo_jpg}'", "E = '/sdcard/DCIM/video_9_16.mp4'", "# 'old.mp4' in a comment", "F = 'Saved.mp4'  # not test material"].join('\n');
  const r = checkMaterial([{ path: 't.py', text }], album);
  assert.deepEqual(r.errors.map(e => e.split(':')[1]), ['3']);
  assert.match(r.errors[0], /'ve-1230\.mp4' is not in the AT material album ALBUM/);
  assert.match(checkMaterial([], null).warnings[0], /no AT material list/);
});
