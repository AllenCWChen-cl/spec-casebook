<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- The AT pages of one table (user, 2026-12-01): what the at-conversion skill made of it (scripts/at.ts, the table's at/
     folder) and its automated results. A page set of its own, apart from the agentic Cases / Progress / Results /
     Coverage / Design: Coverage (each chosen spec agent v2 case and how far the checklist covers it; first tab, user
     2026-12-02), Checklist (the AT steps as in the team's sheet), AT results (the linked Jenkins job's latest build and the state of the code). The agentic
     Results page stays one link away. Served by scripts/pages.ts at /<product>/<feature>/<platform>/at/[coverage|results]/. -->
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%230f6e73'/><path d='M8 16.5l5 5 11-11' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/></svg>">
<title>AT checklist</title>
<style>
/*__SHARED_CSS__*/
/*__BAR_CSS__*/
body { padding-bottom: 48px }
.head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 12px; margin: 22px 0 4px }
h1 { font: 700 1.5rem/1.2 var(--display); margin: 0; letter-spacing: -0.01em }
.tag { display: inline-flex; align-items: center; height: 22px; padding: 0 10px; border-radius: 11px; font: 600 12px/1 var(--body); background: var(--chip-bg); color: var(--muted); white-space: nowrap }
.tag.wait { background: color-mix(in srgb, var(--blocked) 18%, transparent); color: var(--blocked) }
.tag.ok { background: color-mix(in srgb, var(--pass) 18%, transparent); color: var(--pass) }
.tag.bad { background: color-mix(in srgb, var(--fail) 16%, transparent); color: var(--fail) }
.lead { margin: 0 0 14px; color: var(--muted); max-width: 90ch }
.lead a { color: var(--accent) }
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin: 0 0 18px }
.tile { background: var(--panel); border: 1px solid var(--line); border-radius: 8px; padding: 9px 12px 10px; display: grid; gap: 1px; min-width: 0 }
.tile .l { font-size: 0.82rem; color: var(--muted) }
.tile .v { font: 700 1.45rem/1.2 var(--display); font-variant-numeric: tabular-nums }
.tile .s { font-size: 0.8rem; color: var(--muted) }
.tile .v.x { color: var(--fail) } .tile .v.w { color: var(--blocked) }
.bar { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; margin: 0 0 12px }
.bar label { font-size: 0.86rem; color: var(--muted) }
.bar input[type=search], .bar select { font: inherit; color: inherit; background: var(--panel); border: 1px solid var(--line); border-radius: 6px; padding: 6px 10px; min-height: 34px }
.bar input[type=search] { width: min(340px, 100%) }
.bar .count { margin-left: auto; font-size: 0.86rem; color: var(--muted); font-variant-numeric: tabular-nums }
details.sec { background: var(--panel); border: 1px solid var(--line); border-radius: 8px; margin: 0 0 12px; overflow: hidden }
details.sec > summary { cursor: pointer; padding: 10px 14px; font: 650 1rem var(--display); display: flex; gap: 10px; align-items: baseline; list-style: none }
details.sec > summary::-webkit-details-marker { display: none }
details.sec > summary::before { content: "▸"; color: var(--muted); font-size: 0.8rem; flex: none }
details.sec[open] > summary::before { content: "▾" }
details.sec > summary .n { margin-left: auto; font: 500 0.84rem var(--body); color: var(--muted); white-space: nowrap }
.tw { overflow-x: auto }
table { border-collapse: collapse; width: 100%; font-size: 0.94rem }
th { text-align: left; font: 600 0.78rem var(--body); text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); padding: 7px 12px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--chip-bg); white-space: nowrap }
td { padding: 6px 12px; border-bottom: 1px solid var(--line); vertical-align: top }
tr:last-child td { border-bottom: 0 }
td.num { width: 3.2em; text-align: right; color: var(--muted); font-variant-numeric: tabular-nums }
td.ids { white-space: nowrap; font: 0.84rem var(--mono) }
td.ids a, td.id a { color: var(--accent); text-decoration: none } td.ids a:hover, td.id a:hover { text-decoration: underline }
td.id { white-space: nowrap; font: 0.84rem var(--mono) }
tr.link td { color: var(--muted) }
.st { display: inline-block; font: 600 12px/1 var(--body); padding: 4px 8px; border-radius: 10px; white-space: nowrap; background: var(--chip-bg); color: var(--muted) }
.st.full { background: color-mix(in srgb, var(--pass) 18%, transparent); color: var(--pass) }
.st.part { background: color-mix(in srgb, var(--info) 18%, transparent); color: var(--info) }
.st.out { background: color-mix(in srgb, var(--blocked) 18%, transparent); color: var(--blocked) }
.res.Fail { color: var(--fail); font-weight: 600 } .res.Pass { color: var(--pass) } .res.Blocked { color: var(--blocked) }
.why { color: var(--muted); font-size: 0.9rem; max-width: 70ch }
.card { background: var(--panel); border: 1px solid var(--line); border-radius: 8px; padding: 14px 16px; margin: 0 0 14px; max-width: 860px }
.card h2 { font: 700 1.05rem var(--display); margin: 0 0 6px }
.card p { margin: 0 0 8px } .card p:last-child { margin: 0 }
.card a { color: var(--accent) }
.card code { font: 0.84rem var(--mono); overflow-wrap: anywhere }
.empty { color: var(--muted); padding: 28px 0 }
#confirm { font: inherit; font-weight: 650; border: 0; border-radius: 6px; background: var(--accent); color: #fff; padding: 6px 14px; cursor: pointer; min-height: 32px }
#confirm:disabled { opacity: .5; cursor: not-allowed }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px }
@media (pointer: coarse) { .bar input[type=search], .bar select, #confirm, details.sec > summary { min-height: 44px } }
@media (max-width: 600px) { .bar input[type=search], .bar select { font-size: 16px; width: 100% } .bar .count { margin-left: 0 } td { padding: 6px 8px } }
</style>
</head>
<body>
<nav class="cb-tabs" aria-label="Spec Agent v2"><a class="cb-home" href="/?tab=at" data-en="Regression (AT)" data-zh="回歸測試（AT）">Regression (AT)</a><b id="nav-name"></b><span class="cb-sep"></span><span id="nav-tabs"></span><span class="cb-note">__NOTE__</span><span class="cb-lang" role="group" aria-label="Language"><button type="button" data-l="en">English</button><button type="button" data-l="zh">中文</button></span></nav>
<div class="head"><h1 id="t"></h1><span id="state"></span><span id="act"></span></div>
<p class="lead" id="lead"></p>
<div class="tiles" id="tiles"></div>
<div id="view"></div>
<script>
/*__SHARED_JS__*/
let D = __DATA__;
let L = 'en'; try { if (localStorage.getItem('spec-agent-v2-lang') === 'zh') L = 'zh'; } catch (e) {}
const $ = id => document.getElementById(id), tx = (en, zh) => L === 'zh' ? zh : en, num = n => Number(n).toLocaleString('en-US');
const ROOT = `/${D.feature}/${D.platform}`, PLAT = { ios: 'iOS', android: 'Android', pc: 'PC', mac: 'Mac' }[D.platform] ?? D.platform;
const TAB = ({ coverage: 'coverage', results: 'results' })[location.pathname.replace(/\/+$/, '').split('/').pop()] ?? 'checklist';
let Q = '', ONLY = '';   // the Checklist's search, the Coverage filter
const flow = D.flow ?? { classes: [] }, sel = D.selection ?? { cases: [], not_ready: [], priorities: [] }, C = D.conversion;
// where each case sits in the checklist: section title → step numbers
const where = new Map();
flow.classes.forEach(c => c.steps.forEach((s, i) => (s.cases ?? []).forEach(id => { const m = where.get(id) ?? new Map(); m.set(c.title, [...(m.get(c.title) ?? []), i + 1]); where.set(id, m); })));
const partial = new Map((flow.partial ?? []).map(p => [p.case, p.why])), left = new Map((flow.left_out ?? []).map(p => [p.case, p.why])), notReady = new Map((sel.not_ready ?? []).map(p => [p.case, p.why]));
const caseLink = id => `<a href="${ROOT}/results/?run=latest#c-${encodeURIComponent(id)}" title="${cbEsc((D.cases[id]?.action ?? '') + tx('\n(opens the case in the agentic Results)', '\n（開啟 Agent 執行結果中的案例）'))}">${cbEsc(id)}</a>`;
const ranges = a => { const out = []; let s = a[0], p = a[0]; for (const n of [...a.slice(1), null]) { if (n !== p + 1) { out.push(s === p ? `${s}` : `${s}–${p}`); s = n; } p = n; } return out.join(', '); };

function tile(label, value, sub, cls) { return `<div class="tile"><span class="l">${label}</span><span class="v${cls ? ' ' + cls : ''}">${value}</span>${sub ? `<span class="s">${sub}</span>` : ''}</div>`; }
function checklist() {
  const q = Q.trim().toLowerCase();
  let shown = 0;
  const secs = flow.classes.map((c, ci) => {
    const rows = c.steps.map((s, i) => ({ s, i })).filter(({ s }) => !q || `${s.action} ${s.expect ?? ''} ${(s.cases ?? []).join(' ')}`.toLowerCase().includes(q));
    shown += rows.length; if (q && !rows.length) return '';
    const ids = new Set(c.steps.flatMap(s => s.cases ?? []));
    return `<details class="sec"${q || flow.classes.length === 1 || ci === 0 ? ' open' : ''}><summary><span>${cbEsc(c.title)}</span><span class="n">${tx(`${num(c.steps.length)} steps · ${ids.size} cases`, `${num(c.steps.length)} 個步驟 · ${ids.size} 個案例`)}</span></summary>
      <div class="tw"><table><thead><tr><th>#</th><th>${tx('Step', '步驟')}</th><th>${tx('Expected Result', '預期結果')}</th><th>${tx('Spec Agent v2 cases', 'Spec Agent v2 案例')}</th></tr></thead><tbody>
      ${rows.map(({ s, i }) => `<tr${s.cases?.length ? '' : ' class="link"'}><td class="num">${i + 1}</td><td>${cbEsc(s.action)}</td><td>${cbEsc(s.expect ?? '')}</td><td class="ids">${(s.cases ?? []).map(caseLink).join(', ')}</td></tr>`).join('')}
      </tbody></table></div></details>`;
  }).join('');
  const total = flow.classes.reduce((n, c) => n + c.steps.length, 0);
  return `<div class="bar"><label for="q">${tx('Find a step or a case', '搜尋步驟或案例')}</label><input id="q" type="search" value="${cbEsc(Q)}" placeholder="${cbEsc(tx('e.g. Tap "Enhance", TC-110', '例如 Tap "Enhance"、TC-110'))}" autocomplete="off">
    <span class="count">${q ? tx(`${num(shown)} of ${num(total)} steps`, `${num(total)} 個步驟中的 ${num(shown)} 個`) : tx(`${num(total)} steps in ${flow.classes.length} sections`, `${flow.classes.length} 個區段，共 ${num(total)} 個步驟`)}</span></div>
    ${secs || `<p class="empty">${tx('No step matches.', '沒有符合的步驟。')}</p>`}`;
}
function coverage() {
  const all = [...sel.cases.map(c => c.id), ...(sel.not_ready ?? []).map(n => n.case)];
  const kind = id => notReady.has(id) ? 'notready' : left.has(id) ? 'left' : partial.has(id) ? 'part' : where.has(id) ? 'full' : 'left';
  const NAME = { full: tx('In the checklist', '已納入清單'), part: tx('Partly', '部分納入'), left: tx('Left out', '未納入'), notready: tx('Not ready', '尚未就緒') };
  const count = k => all.filter(id => kind(id) === k).length, rows = all.filter(id => !ONLY || kind(id) === ONLY);
  const picked = new Map(sel.cases.map(c => [c.id, c]));
  return `<div class="bar"><label for="only">${tx('Show', '顯示')}</label><select id="only">${[['', tx(`All chosen cases (${all.length})`, `全部選取的案例（${all.length}）`)], ...['full', 'part', 'left', 'notready'].map(k => [k, `${NAME[k]} (${count(k)})`])].map(([v, l]) => `<option value="${v}"${ONLY === v ? ' selected' : ''}>${cbEsc(l)}</option>`).join('')}</select>
    <span class="count">${tx(`${rows.length} cases`, `${rows.length} 個案例`)}</span></div>
    <div class="card" style="max-width:none;padding:0;overflow:hidden"><div class="tw"><table><thead><tr><th>${tx('Case', '案例')}</th><th>${tx('Priority', '優先度')}</th><th>${tx('Spec Agent v2 section', 'Spec Agent v2 區段')}</th><th>${tx('Run result', '執行結果')}</th><th>${tx('In AT', 'AT 狀態')}</th><th>${tx('Where, or why not', '位置，或未納入原因')}</th></tr></thead><tbody>
    ${rows.map(id => { const k = kind(id), c = picked.get(id), info = D.cases[id] ?? {}, w = where.get(id);
      const place = w ? [...w].map(([t, steps]) => `${cbEsc(t)} · ${tx('steps', '步驟')} ${ranges(steps)}`).join('<br>') : '';
      const why = k === 'part' ? partial.get(id) : k === 'left' ? left.get(id) : k === 'notready' ? notReady.get(id) : '';
      return `<tr><td class="id">${caseLink(id)}</td><td>${cbEsc(c?.priority ?? info.priority ?? '')}</td><td>${cbEsc(info.section ?? c?.section ?? '')}</td><td><span class="res ${cbEsc(c?.result ?? '')}">${cbEsc(c?.result ?? '–')}</span>${c?.ebugs?.length ? ` <span class="why">${cbEsc(c.ebugs.join(', '))}</span>` : ''}</td>
        <td><span class="st ${k === 'full' ? 'full' : k === 'part' ? 'part' : 'out'}">${NAME[k]}</span></td><td>${place}${place && why ? '<br>' : ''}${why ? `<span class="why">${cbEsc(why)}</span>` : ''}</td></tr>`; }).join('')}
    </tbody></table></div></div>`;
}
function results() {
  const r = D.result, code = C?.code, fig = (v, cls) => v == null ? '–' : `<span${cls && v ? ` class="${cls}"` : ''}>${num(v)}</span>`;
  const job = D.job ? (r ? `<div class="tiles">${tile(tx('Tests', '測試數'), fig(r.total))}${tile(tx('Pass', '通過'), fig(r.pass))}${tile(tx('Fail', '失敗'), fig(r.fail), '', r.fail ? 'x' : '')}${tile(tx('Blocked', '受阻'), fig(r.blocked))}${tile(tx('Skipped', '略過'), fig(r.skip))}</div>
      <p><a href="${cbEsc(r.build_url)}" target="_blank" rel="noopener">Jenkins #${cbEsc(r.build)}${r.status && r.status !== 'SUCCESS' ? ` · ${cbEsc(String(r.status).toLowerCase())}` : ''} ↗</a>${r.when ? ` · ${tx('ran', '執行於')} ${cbEsc(cbWhenZ(r.when, L))}` : ''}${r.report ? ` · <a href="${cbEsc(r.report)}" target="_blank" rel="noopener">${tx('Report', '報告')} ↗</a>` : ''}</p>`
      : `<p>${D.result_error ? `<span class="tag bad">${tx('Not read', '讀取失敗')}</span> ${cbEsc(D.result_error)}` : tx('The linked job has not been read yet: press 「Refresh AT」 on the Dashboard\'s Regression (AT) tab.', '尚未讀取連結的工作：請在 Dashboard 的「回歸測試（AT）」分頁按「更新 AT」。')}</p>`)
    : `<p>${tx('No Jenkins job or suite folder is linked to this table yet, so there are no automated results to show. Link it with 「Link AT results」 on the Dashboard\'s Regression (AT) tab once the tests run there.', '這份表格尚未連結 Jenkins 工作或套件資料夾，因此沒有自動化結果。測試在 Jenkins 執行後，請在 Dashboard 的「回歸測試（AT）」分頁按「連結 AT 結果」。')}</p>`;
  const codeCard = code ? `<p>${tx(`${num(code.with_body)} of ${num(code.steps)} steps have code`, `${num(code.steps)} 個步驟中 ${num(code.with_body)} 個已有程式碼`)}${code.todo ? tx(` · ${code.todo} TODO to settle on a phone`, ` · ${code.todo} 個 TODO 待在手機上確認`) : ''} · ${code.ok ? `<span class="tag ok">${tx('Matches the checklist', '與清單一致')}</span>` : `<span class="tag bad">${tx('Does not match the checklist', '與清單不一致')}</span>`} <span class="why">${tx('checked', '檢查於')} ${cbEsc(cbWhenZ(code.checked, L))}</span></p>
      <p class="why">${tx('The test file and page object are in the table\'s folder', '測試檔與 page object 位於表格資料夾')} <code>${cbEsc(D.dir)}/code/</code>${tx('; they have to be copied into the AT repo and run there before results appear here.', '；需複製到 AT repo 並在那裡執行後，結果才會出現在這裡。')}</p>`
    : `<p class="why">${tx('No code has been checked for this checklist yet (scripts/at.ts check).', '這份清單尚未檢查程式碼（scripts/at.ts check）。')}</p>`;
  return `<div class="card"><h2>${tx('Latest automated run', '最近一次自動化執行')}</h2>${job}</div>
    <div class="card"><h2>${tx('AT code', 'AT 程式碼')}</h2>${codeCard}</div>
    <div class="card"><h2>${tx('Agentic results', 'Agent 執行結果')}</h2><p>${tx('What the agent saw when it ran these cases by hand, case by case:', 'Agent 手動執行這些案例時的逐案結果：')} <a href="${ROOT}/results/?run=latest">${tx('open the agentic Results page', '開啟 Agent 執行結果頁')}</a>.</p></div>`;
}
function render() {
  document.documentElement.lang = L === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('.cb-tabs [data-zh]').forEach(e => e.textContent = e.dataset[L]);
  document.querySelectorAll('.cb-lang button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.l === L)));
  document.title = `${D.title} · ${PLAT} · AT`;
  $('nav-name').textContent = `${D.title} · ${PLAT}`;
  $('nav-tabs').innerHTML = [['coverage', `${ROOT}/at/coverage/`, tx('Coverage', '涵蓋範圍')], ['checklist', `${ROOT}/at/`, tx('Checklist', '清單')], ['results', `${ROOT}/at/results/`, tx('AT results', 'AT 結果')]]
    .map(([id, href, label]) => `<a href="${href}"${TAB === id ? ' aria-current="page"' : ''}>${label}</a>`).join('') + `<span class="cb-sep"></span><a href="${ROOT}/results/" title="${cbEsc(tx('The agentic pages of this table', '這份表格的 Agent 頁面'))}">${tx('Agentic results', 'Agent 結果')} ↗</a>`;
  $('t').textContent = `${D.title} · ${PLAT} · ${tx('AT', 'AT')}`;
  if (!C) {
    $('state').innerHTML = ''; $('act').innerHTML = ''; $('tiles').innerHTML = '';
    $('lead').textContent = tx('This table has not been converted to an AT checklist yet (at-conversion skill, scripts/at.ts).', '這份表格尚未轉成 AT 清單（at-conversion skill，scripts/at.ts）。');
    $('view').innerHTML = TAB === 'results' ? results() : ''; return;
  }
  const confirmed = D.at && D.at.state !== 'na';
  $('state').innerHTML = confirmed ? `<span class="tag ok">${tx(`In AT since ${D.at.since}`, `${D.at.since} 起納入 AT`)}</span>` : `<span class="tag wait">${tx('Waiting to be confirmed', '待確認')}</span>`;
  $('act').innerHTML = confirmed ? '' : `<button type="button" id="confirm"${D.local ? '' : ' disabled'} title="${cbEsc(D.local ? tx('The checklist is accepted: the table leaves Agentic runs and stays under Regression (AT).', '清單已確認：表格會離開「Agent 執行」，留在「回歸測試（AT）」。') : tx('Only this computer can confirm.', '只有這台電腦可以確認。'))}">${tx('Confirm AT', '確認 AT')}</button>`;
  const stale = D.table_version != null && C.table_version != null && D.table_version !== C.table_version;
  $('lead').innerHTML = tx(`Converted ${cbEsc(C.made)} from table v${C.table_version}, priorities ${cbEsc(C.priorities.join(' + '))}, in the order of run ${cbEsc(C.order_from)}${C.failed === 'leave-out' ? '; cases that failed in the run are left out' : '; cases that failed in the run are included, asserted as the spec expects'}.`,
    `${cbEsc(C.made)} 由表格 v${C.table_version} 轉換，優先度 ${cbEsc(C.priorities.join(' + '))}，依執行 ${cbEsc(C.order_from)} 的順序${C.failed === 'leave-out' ? '；執行中失敗的案例未納入' : '；執行中失敗的案例已納入，依規格預期斷言'}。`)
    + (stale ? ` <span class="tag bad">${tx(`The table is now v${D.table_version}: convert again`, `表格現為 v${D.table_version}：請重新轉換`)}</span>` : '');
  const k = C.cases;
  $('tiles').innerHTML = tile(tx('Sections', '區段'), num(C.sections)) + tile(tx('Steps', '步驟'), num(C.steps))
    + tile(tx('Cases in the checklist', '納入清單的案例'), num(k.in_steps), tx(`of ${num(k.chosen)} chosen (${cbEsc(C.priorities.join(', '))})`, `共選取 ${num(k.chosen)} 個（${cbEsc(C.priorities.join('、'))}）`))
    + tile(tx('Covered partly', '部分納入'), num(k.partial), tx('some checks not made', '部分檢查未做'), '')
    + tile(tx('Left out', '未納入'), num(k.left_out), tx('a script cannot do them', '腳本無法執行'), k.left_out ? 'w' : '')
    + tile(tx('Not ready', '尚未就緒'), num(k.not_ready), tx('no run walked them', '尚無執行紀錄'), k.not_ready ? 'w' : '');
  $('view').innerHTML = TAB === 'coverage' ? coverage() : TAB === 'results' ? results() : checklist();
  const q = $('q'); if (q) q.oninput = e => { Q = e.target.value; const at = e.target.selectionStart; render(); const n = $('q'); n.focus(); n.setSelectionRange(at, at); };
  const o = $('only'); if (o) o.onchange = e => { ONLY = e.target.value; render(); };
  const b = $('confirm'); if (b) b.onclick = async () => {
    b.disabled = true;
    try { const r = await fetch('/regression', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ feature: D.feature, platform: D.platform, state: 'at', note: 'Checklist accepted (AT pages)' }) });
      if (!r.ok) throw new Error((await r.json()).error ?? r.status); location.reload(); }
    catch (err) { b.disabled = false; alert(tx(`Not saved: ${err.message}`, `未儲存：${err.message}`)); }
  };
}
document.querySelectorAll('.cb-lang button').forEach(b => b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('spec-agent-v2-lang', L); } catch (e) {} render(); });
render();
</script>
</body>
</html>
