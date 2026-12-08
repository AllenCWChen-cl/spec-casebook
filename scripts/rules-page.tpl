<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- tab icon (rules and knowledge: an open book), different on each page so the browser tabs are easy to tell apart -->
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%235b6b6e'/><path d='M16 10c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V9c-3-1-6-1-9 1zM16 10v13' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linejoin='round'/></svg>">
<title>Spec Agent v2 rules and knowledge</title>
<style>
/*__SHARED_CSS__*/
/*__BAR_CSS__*/
body { padding-bottom: 48px }
main { max-width: 980px }
h1 { font: 700 var(--fs-xl)/1.2 var(--display); margin: 24px 0 4px; letter-spacing: -0.01em }
.lead { margin: 0 0 16px; color: var(--muted); max-width: 76ch }
.bar { --cb-gap: 8px; margin: 0 0 8px; position: sticky; top: 0; z-index: 5; background: var(--bg); padding: 8px 0 }
.views { display: inline-flex; border: 1px solid var(--line); border-radius: var(--r-md); overflow: hidden }
.views button { border: 0; background: var(--panel); color: var(--ink); padding: 6px 14px; font-weight: 600 }
.views button + button { border-left: 1px solid var(--line) }
.views button[aria-pressed="true"] { background: var(--accent); color: #fff }
.bar select, .bar input { background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-md); padding: 6px 10px }
.bar input { flex: 1 1 200px; min-width: 0 }
.count { color: var(--muted); font-size: var(--fs-sm); margin: 0 0 12px }
h2.grp { font: 700 var(--fs-sm) var(--body); text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin: 28px 0 4px }
.grpwhy { margin: 0 0 10px; color: var(--muted); font-size: var(--fs-md); max-width: 76ch }
details.box { background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-lg); margin: 0 0 8px }
details.box > summary { list-style: none; display: flex; gap: 10px; align-items: baseline; padding: 10px 14px }
details.box > summary::-webkit-details-marker { display: none }
details.box > summary::before { content: "▸"; color: var(--muted); flex: none }
details.box[open] > summary::before { content: "▾" }
details.box > summary .t { font: 700 var(--fs-lg) var(--display); flex: 1 1 auto; min-width: 0 }
details.box > summary .sub { display: block; font: 400 var(--fs-sm) var(--body); color: var(--muted) }
.inner { padding: 0 14px 6px }
/* one row per item (page-checks.md › Lists of items): headline, one supporting line, the tag at the right */
.row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; padding: 10px 0; border-top: 1px solid var(--line) }
.row .h { font-weight: 650 }
.row .x { grid-column: 1 / -1; margin: 0; max-width: 84ch; overflow-wrap: anywhere }
.row .m { grid-column: 1 / -1; color: var(--muted); font-size: var(--fs-sm) }
.row code, .txt code, .tbl code { font: var(--fs-sm) var(--mono); background: var(--chip-bg); border-radius: var(--r-sm); padding: 0 4px; overflow-wrap: anywhere }
.tag { font: 600 var(--fs-xs) var(--body); border: 1px solid var(--line); border-radius: var(--r-pill); padding: 2px 9px; white-space: nowrap; color: var(--muted); align-self: start }
.tag.ok { color: var(--pass); border-color: color-mix(in srgb, var(--pass) 45%, var(--line)) }
.tag.warn { color: var(--blocked); border-color: color-mix(in srgb, var(--blocked) 45%, var(--line)) }
.tag.off { color: var(--fail); border-color: color-mix(in srgb, var(--fail) 45%, var(--line)) }
.tag.pf { color: var(--ink) }
details.more > summary { color: var(--muted); font-size: var(--fs-sm); grid-column: 1 / -1 }
.row details.more { grid-column: 1 / -1 }
details.more .less, details.more[open] .ex { display: none } details.more[open] .less { display: inline }
.row .src { overflow-wrap: anywhere }
.txt { white-space: pre-wrap; overflow-wrap: anywhere; margin: 6px 0 4px; max-width: 84ch }
.tblwrap { overflow-x: auto; background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-lg) }
table.tbl { border-collapse: collapse; width: 100%; font-size: var(--fs-md) }
.tbl th, .tbl td { text-align: left; vertical-align: top; padding: 8px 12px; border-top: 1px solid var(--line) }
.tbl thead th { border-top: 0; font: 700 var(--fs-sm) var(--body); color: var(--muted) }
.tbl td.n { white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--muted) }
.tbl .f { display: block } .tbl .f .sz { white-space: nowrap; color: var(--muted) }
.empty { color: var(--muted); padding: 16px 0 }
mark { background: color-mix(in srgb, var(--blocked) 30%, transparent); color: inherit; border-radius: var(--r-sm) }
@media (pointer: coarse) { .views button, .bar select, .bar input, details.box > summary { min-height: 44px } }
@media (max-width: 600px) { .row { grid-template-columns: minmax(0, 1fr) } .tag { justify-self: start } }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px }
</style>
</head>
<body>
<nav class="cb-tabs" aria-label="Spec Agent v2"><a class="cb-home" href="/" data-en="All features" data-zh="全部功能">All features</a><a href="/settings/" data-en="Settings" data-zh="設定">Settings</a><b data-en="Rules and knowledge" data-zh="規則與知識">Rules and knowledge</b><span class="cb-note">__NOTE__</span><span class="cb-lang" role="group" aria-label="Language"><button type="button" data-l="en">English</button><button type="button" data-l="zh">中文</button></span></nav>
<main>
<h1 id="t"></h1>
<p class="lead" id="lead"></p>
<div class="bar cb-cluster">
  <span class="views" role="group" id="views"></span>
  <select id="fprod"></select>
  <select id="fplat"></select>
  <select id="fkind"></select>
  <input id="q" type="search" autocomplete="off">
</div>
<p class="count" id="count" role="status"></p>
<div id="out"></div>
</main>
<script>
/*__SHARED_JS__*/
const D = __DATA__;
let L = 'en'; try { if (localStorage.getItem('spec-agent-v2-lang') === 'zh') L = 'zh'; } catch (e) {}
const $ = id => document.getElementById(id), tx = (en, zh) => L === 'zh' ? zh : en;
const S = { view: location.hash === '#knowledge' ? 'knowledge' : 'rules', prod: '', plat: '', kind: '', q: '' };
const PF = { ios: 'iOS', android: 'Android', pc: 'PC', mac: 'Mac' };
const KIND = { rule: ['Rule', '規則'], decision: ['Decision', '決定'], risk: ['Risk', '風險'], question: ['Question', '問題'], howto: ['How-to', '做法'], quirk: ['Quirk', '特性'], fact: ['Fact', '事實'], term: ['Term', '名詞'] };
const kb = n => n >= 1024 ? `${(n / 1024).toFixed(n >= 10240 ? 0 : 1)} KB` : `${n} B`;
// the little Markdown the rules use: `code`, **bold**; everything else is shown as written
const md = t => cbEsc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const hit = t => { const q = S.q.trim().toLowerCase(); return !q || t.toLowerCase().includes(q); };
const mark = html => { const q = S.q.trim(); if (q.length < 2) return html; const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![^<]*>)`, 'gi'); return html.replace(re, '<mark>$1</mark>'); };
const opts = (list, cur) => list.map(([v, t]) => `<option value="${cbEsc(v)}"${v === cur ? ' selected' : ''}>${cbEsc(t)}</option>`).join('');
const meta = parts => `<span class="m cb-meta">${parts.filter(Boolean).map(p => `<span>${p}</span>`).join('')}</span>`;
const open = new Set();   // boxes the reader opened stay open across a redraw
const box = (id, title, sub, n, inner, force) => `<details class="box" data-id="${cbEsc(id)}"${force || open.has(id) ? ' open' : ''}><summary><span class="t">${cbEsc(title)}${sub ? `<span class="sub">${sub}</span>` : ''}</span><span class="tag">${n}</span></summary><div class="inner">${inner}</div></details>`;

const ruleRow = r => `<div class="row"><span class="h">${mark(md(r.title))}</span>${r.date ? `<span class="tag">${cbEsc(r.date)}</span>` : '<span></span>'}<p class="x">${mark(md(r.text))}</p></div>`;
const ruleHit = r => hit(`${r.title} ${r.text} ${r.date}`);

function rulesView() {
  const out = []; let shown = 0, total = 0;
  const group = (g, force) => { const rs = g.rules.filter(ruleHit); total += g.rules.length; shown += rs.length; if (!rs.length) return '';
    return box(`r:${g.id}`, tx(...(TOPIC[g.id] || [g.title, g.title])), g.when ? `${tx('Read before', '開始前閱讀：')} ${cbEsc(g.when)} <code>${cbEsc(g.file)}</code>` : `<code>${cbEsc(g.file)}</code>`, rs.length, rs.map(ruleRow).join(''), force || !!S.q.trim()); };
  const a = D.always.map(g => group(g, true)).join('');
  if (a && !S.prod) out.push(`<h2 class="grp">${tx('Every session', '每個工作階段')}</h2><p class="grpwhy">${tx('Loaded at the start of every agent session, whatever the work.', '不論做什麼，每個 agent 工作階段開始時都會載入。')}</p>${a}`);
  const t = S.prod ? '' : D.topics.map(g => group(g)).join('');
  if (t) out.push(`<h2 class="grp">${tx('By kind of work', '依工作種類')}</h2><p class="grpwhy">${tx('Read only when that kind of work starts, so a run does not carry the rules of unrelated work.', '只有在開始該類工作時才閱讀，執行時就不會帶著無關工作的規則。')}</p>${t}`);
  const prods = D.products.filter(p => !S.prod || p.id === S.prod).map(p => {
    const rs = p.rules.filter(ruleHit), files = p.files.filter(f => (!S.plat || !f.platform || f.platform === S.plat) && hit(`${f.file} ${f.text}`));
    total += p.rules.length + p.files.length; shown += rs.length + files.length;
    const rb = rs.length ? box(`p:${p.id}`, tx(`${p.name}: standing rules`, `${p.name}：常設規則`), `<code>library/${cbEsc(p.id)}/profile/preferences.md</code>`, rs.length, rs.map(ruleRow).join(''), !!S.q.trim()) : '';
    const fb = files.map(f => box(`f:${f.file}`, `${p.name}: ${f.skill}`, `<code>${cbEsc(f.file)}</code>`, f.platform ? tx(`${PF[f.platform]} only`, `僅 ${PF[f.platform]}`) : tx('Every platform', '所有平台'), `<div class="txt">${mark(md(f.text))}</div>`)).join('');
    return rb + fb;
  }).join('');
  if (prods) out.push(`<h2 class="grp">${tx('Each product\'s own rules', '各產品自己的規則')}</h2><p class="grpwhy">${tx('Read only for work on that product; where they differ from a skill, they win. A file marked for one platform is read only by that platform\'s work.', '只在處理該產品時閱讀；與 skill 不同時以這裡為準。標示單一平台的檔案只有該平台的工作會讀。')}</p>${prods}`);
  if (!S.prod && !S.q.trim()) out.push(skillsTable());
  $('count').textContent = tx(`${shown} of ${total} rules and rule files shown`, `顯示 ${shown} / ${total} 條規則與規則檔`);
  return out.join('') || `<p class="empty">${tx('Nothing matches.', '沒有符合的項目。')}</p>`;
}
const TOPIC = { every: ['Rules for every session', '每個工作階段的規則'], git: ['Storage and git', '儲存與 git'], analysis: ['Analysis and tables', '分析與表格'], at: ['Tables to AT', '表格轉 AT'], ebugs: ['eBugs', 'eBug'],
  figma: ['Figma and the design check', 'Figma 與設計檢查'], pages: ['Pages and the Dashboard', '頁面與 Dashboard'], 'qa-reports': ['QA Reports and bug verifies', 'QA Report 與 bug 驗證'], runs: ['Runs and the phone', '執行與手機'] };
function skillsTable() {
  const files = (s, p) => s.files.filter(f => f.platform === p);
  const cell = list => list.length ? list.map(f => `<span class="f"><code>${cbEsc(f.file)}</code> <span class="sz">${kb(f.bytes)}</span></span>`).join('') : '<span class="cb-muted">–</span>';
  const want = S.plat ? [S.plat] : ['ios', 'android'];
  const rows = D.skills.map(s => { const shared = files(s, null), sum = shared.reduce((n, f) => n + f.bytes, 0);
    return `<tr><th scope="row"><code>${cbEsc(s.skill)}</code></th><td>${tx(`${shared.length} file(s)`, `${shared.length} 個檔案`)}</td><td class="n">${kb(sum)}</td>${want.map(p => `<td>${cell(files(s, p))}</td>`).join('')}</tr>`; }).join('');
  return `<h2 class="grp">${tx('What each skill reads', '每個 skill 讀哪些檔案')}</h2><p class="grpwhy">${tx('A skill\'s shared files hold what is true on every platform; a file named for one platform is read only by that platform\'s work. A run reads its skill\'s entry file and only the references its task needs, never all of them.', 'skill 的共用檔案寫所有平台都成立的內容；以單一平台命名的檔案只有該平台的工作會讀。執行時只讀 skill 的入口檔與該工作需要的參考檔，不會全部讀。')}</p>
<div class="tblwrap"><table class="tbl"><thead><tr><th scope="col">Skill</th><th scope="col">${tx('Every platform', '所有平台')}</th><th scope="col">${tx('Size', '大小')}</th>${want.map(p => `<th scope="col">${tx(`${PF[p]} only`, `僅 ${PF[p]}`)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function statusTag(k) {
  const s = k.status.split(/[ :]/)[0];
  if (s === 'superseded') return `<span class="tag off" title="${cbEsc(k.status)}">${tx('Superseded', '已被取代')}</span>`;
  if (s === 'disputed') return `<span class="tag warn" title="${cbEsc(k.status)}">${tx('Disputed', '有爭議')}</span>`;
  if (s !== 'current') return `<span class="tag">${cbEsc(s)}</span>`;
  if (k.stale === 'unverified') return `<span class="tag">${tx('Not verified yet', '尚未驗證')}</span>`;
  if (k.stale) return `<span class="tag warn" title="${cbEsc(k.stale)}">${tx('Verified long ago', '驗證已久')}</span>`;
  return `<span class="tag ok">${k.verified ? tx('Verified', '已驗證') : tx('Current', '有效')}</span>`;
}
const pfText = k => k.platforms.length >= 4 ? tx('every platform', '所有平台') : k.platforms.map(p => PF[p] || p).join(' + ');
function knowRow(k) {
  // the entries are hard-wrapped Markdown: a single line break inside a paragraph is only the file's wrapping
  const body = k.body.trim().replace(/([^\n])\n(?!\n|\s*(?:[-*|#>]|\d+\.)\s)/g, '$1 '), short = body.length <= 260;
  const facts = [k.source ? `${tx('Source', '來源')}: ${k.source}` : '', k.verified ? `${tx('Verified', '驗證')}: ${k.verified}` : '', k.status !== 'current' ? k.status : ''].filter(Boolean);
  return `<div class="row"><span class="h">${mark(md(k.title))}</span>${statusTag(k)}${meta([cbEsc(k.id), cbEsc(tx(...(KIND[k.kind] || [k.kind, k.kind]))), cbEsc(pfText(k)), k.tags.length ? cbEsc(k.tags.join(', ')) : '', k.authority ? cbEsc(k.authority) : ''])}
${short ? `<p class="x">${mark(md(body))}</p>` : `<details class="more"${S.q.trim() ? ' open' : ''}><summary><span class="ex">${mark(md(body.slice(0, 180).replace(/\s+\S*$/, '')))}…</span><span class="less">${tx('Show less', '收合')}</span></summary><div class="txt">${mark(md(body))}</div></details>`}
${facts.map(f => `<span class="m src">${cbEsc(f)}</span>`).join('')}</div>`;
}
function knowledgeView() {
  const list = D.knowledge.filter(k => (!S.prod || k.product === S.prod || k.scope === 'company') && (!S.plat || k.platforms.includes(S.plat)) && (!S.kind || k.kind === S.kind)
    && hit(`${k.id} ${k.title} ${k.body} ${k.tags.join(' ')} ${k.source}`));
  const groups = new Map();
  for (const k of list) { const key = k.scope === 'company' ? 'c' : k.scope === 'product' ? `p:${k.product}` : `f:${k.product}/${k.feature}`; if (!groups.has(key)) groups.set(key, []); groups.get(key).push(k); }
  const name = p => D.product_names[p] || p, out = [];
  const areas = (key, items) => { const by = new Map(); for (const k of items) { const a = k.file.split('/').pop().replace(/\.md$/, ''); if (!by.has(a)) by.set(a, []); by.get(a).push(k); }
    return [...by].sort((a, b) => a[0].localeCompare(b[0])).map(([a, ks]) => box(`k:${key}:${a}`, a.replace(/-/g, ' '), `<code>${cbEsc(ks[0].file)}</code>`, ks.length, ks.map(knowRow).join(''), !!S.q.trim() && list.length <= 40)).join(''); };
  if (groups.has('c')) out.push(`<h2 class="grp">${tx('Company-wide', '全公司')}</h2>${areas('c', groups.get('c'))}`);
  for (const p of Object.keys(D.product_names)) {
    if (groups.has(`p:${p}`)) out.push(`<h2 class="grp">${cbEsc(name(p))}: ${tx('every feature', '所有功能')}</h2>${areas(`p:${p}`, groups.get(`p:${p}`))}`);
    const feats = [...groups].filter(([k]) => k.startsWith(`f:${p}/`)).sort((a, b) => a[0].localeCompare(b[0]));
    if (feats.length) out.push(`<h2 class="grp">${cbEsc(name(p))}: ${tx('one feature', '單一功能')}</h2>${feats.map(([k, ks]) => box(`k:${k}`, ks[0].featureTitle || ks[0].feature, `<code>library/${cbEsc(k.slice(2))}/knowledge/</code>`, ks.length, ks.map(knowRow).join(''), !!S.q.trim() && list.length <= 40)).join('')}`);
  }
  const inbox = D.inbox.filter(i => (!S.prod || i.product === S.prod) && hit(`${i.id} ${i.text} ${i.from}`));
  if (inbox.length) out.unshift(`<h2 class="grp">${tx('Parked, not filed yet', '已暫存、尚未歸檔')}</h2><p class="grpwhy">${tx('What a run or a person handed over mid-work. The agent files each as an entry at the next wrap-up.', '執行中或有人中途提供的內容。Agent 會在下一次收尾時歸檔成條目。')}</p>${box('k:inbox', tx('Knowledge inbox', '知識收件匣'), '', inbox.length, inbox.map(i => `<div class="row"><span class="h">${mark(md(i.text))}</span><span class="tag warn">${tx('Parked', '暫存')}</span>${meta([cbEsc(i.id), cbEsc(i.date), cbEsc(name(i.product)), cbEsc(i.about), cbEsc(i.from)])}</div>`).join(''), true)}`);
  $('count').textContent = tx(`${list.length} of ${D.knowledge.length} knowledge entries shown`, `顯示 ${list.length} / ${D.knowledge.length} 條知識`) + (inbox.length ? tx(`, ${inbox.length} parked`, `，${inbox.length} 條暫存`) : '');
  return out.join('') || `<p class="empty">${tx('Nothing matches.', '沒有符合的項目。')}</p>`;
}

function render() {
  document.documentElement.lang = L === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('.cb-tabs [data-zh]').forEach(e => e.textContent = e.dataset[L]);
  document.querySelectorAll('.cb-lang button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.l === L)));
  document.title = tx('Spec Agent v2 rules and knowledge', 'Spec Agent v2 規則與知識');
  $('t').textContent = tx('Rules and knowledge', '規則與知識');
  $('lead').textContent = tx('What the agent is told and what it knows, as it stands in the repo now. Rules say how to work; knowledge is what was learned about the apps that no spec states. Both are split by product and platform, so a piece of work reads only its own. The texts are shown as recorded, in English.',
    'Agent 被告知的規則與它知道的知識，依 repo 目前的內容顯示。規則說明如何工作；知識是規格沒寫、但已經學到的 app 事實。兩者都依產品與平台分開，每項工作只讀自己需要的部分。內容依原始紀錄以英文顯示。');
  $('views').setAttribute('aria-label', tx('View', '檢視'));
  $('views').innerHTML = [['rules', tx('Rules', '規則')], ['knowledge', tx('Knowledge', '知識')]].map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${S.view === v}">${t}</button>`).join('');
  $('fprod').innerHTML = opts([['', tx('All products', '所有產品')], ...Object.entries(D.product_names)], S.prod); $('fprod').setAttribute('aria-label', tx('Product', '產品'));
  $('fplat').innerHTML = opts([['', tx('All platforms', '所有平台')], ...D.platforms.map(p => [p, PF[p] || p])], S.plat); $('fplat').setAttribute('aria-label', tx('Platform', '平台'));
  $('fkind').innerHTML = opts([['', tx('All kinds', '所有種類')], ...Object.entries(KIND).map(([k, v]) => [k, tx(...v)])], S.kind); $('fkind').setAttribute('aria-label', tx('Kind of knowledge', '知識種類'));
  $('fkind').hidden = S.view !== 'knowledge';
  $('q').placeholder = S.view === 'rules' ? tx('Search the rules', '搜尋規則') : tx('Search the knowledge', '搜尋知識'); $('q').setAttribute('aria-label', $('q').placeholder);
  draw();
}
function draw() { $('out').innerHTML = S.view === 'rules' ? rulesView() : knowledgeView(); }
$('views').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.view = b.dataset.v; history.replaceState(null, '', S.view === 'knowledge' ? '#knowledge' : location.pathname); render(); };
$('fprod').onchange = e => { S.prod = e.target.value; draw(); };
$('fplat').onchange = e => { S.plat = e.target.value; draw(); };
$('fkind').onchange = e => { S.kind = e.target.value; draw(); };
$('q').oninput = e => { S.q = e.target.value; draw(); };
$('out').addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('details.box')) d.open ? open.add(d.dataset.id) : open.delete(d.dataset.id); }, true);
document.querySelectorAll('.cb-lang button').forEach(b => b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('spec-agent-v2-lang', L); } catch (e) {} render(); });
render();
</script>
</body>
</html>
