// Every dropdown opens on hover (user, 2026-12-02; the product and platform switches did since 2026-12-02). With a mouse,
// resting the pointer on any <select> opens a list of its options under it (above it when there is no room below),
// with its option groups as small headings, the chosen option marked and disabled ones dimmed; one click chooses
// (the select's own input and change events fire, so the page reacts as to a native choice), and the list stays shut
// until the pointer leaves that select. The select itself stays as it is for keyboard, touch and screen readers (the
// list is aria-hidden and its buttons take no focus). A select opts out with data-nohover; multiple or size > 1 ones
// are left alone. Selects drawn later (a redraw, a new row) need nothing: the page listens once, on the document.
// Shared by every page (lib/page-shared.ts appends it after page-shared.js.tpl; ebug-review.ts inlines it). Its look
// uses the page's own --panel, --line, --ink, --muted, --hover / --sel tokens, with neutral fallbacks.
(function () {
  if (window.cbHoverMenu) return; window.cbHoverMenu = true;
  var fine = window.matchMedia ? matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };
  var css = '.cb-hm{position:fixed;z-index:1000;padding:6px 0;margin:0;font:inherit;font-size:var(--fs-md, 15px)}'
    + '.cb-hm.up{padding:0 0 6px}'
    + '.cb-hm>div{overflow:auto;padding:4px;border:1px solid var(--line,#d0d0d0);border-radius:var(--r-lg, 8px);background:var(--panel,Canvas);color:var(--ink,CanvasText);box-shadow:0 8px 24px rgba(0,0,0,.12)}'
    + '.cb-hm button{display:block;width:100%;min-height:32px;padding:0 10px;border:0;border-radius:var(--r-lg, 8px);background:none;color:inherit;font:inherit;text-align:left;white-space:nowrap;cursor:pointer}'
    + '.cb-hm button:hover{background:var(--hover,var(--chip-bg,rgba(127,127,127,.14)))}'
    + '.cb-hm button[aria-current="true"]{font-weight:600;background:var(--sel,var(--chip-bg,rgba(127,127,127,.2)))}'
    + '.cb-hm button:disabled{opacity:.45;cursor:default;background:none}'
    + '.cb-hm .g{padding:8px 10px 2px;color:var(--muted,GrayText);font-size:var(--fs-xs, 12px);font-weight:500}'
    + '.cb-hm .g:first-child{padding-top:4px}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  var menu = null, cur = null, shut = null, closeT = 0;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var usable = function (s) { return fine.matches && !s.disabled && !s.multiple && !(s.size > 1) && !s.hasAttribute('data-nohover'); };
  function close() { clearTimeout(closeT); if (menu) menu.remove(); menu = null; cur = null; }
  function open(sel) {
    close(); if (!usable(sel) || shut === sel) return;
    var opt = function (o) { return o.hidden ? '' : '<button type="button" tabindex="-1" data-i="' + o.index + '"' + (o.selected ? ' aria-current="true"' : '') + (o.disabled ? ' disabled' : '') + '>' + esc(o.textContent) + '</button>'; };
    var html = '';
    for (var i = 0; i < sel.children.length; i++) {
      var c = sel.children[i];
      if (c.tagName === 'OPTGROUP') { var inner = ''; for (var j = 0; j < c.children.length; j++) inner += opt(c.children[j]); if (inner) html += '<div class="g">' + esc(c.label) + '</div>' + inner; }
      else if (c.tagName === 'OPTION') html += opt(c);
    }
    if (!html) return;
    menu = document.createElement('div'); menu.className = 'cb-hm'; menu.setAttribute('aria-hidden', 'true');
    menu.innerHTML = '<div>' + html + '</div>'; cur = sel; document.body.appendChild(menu);
    var r = sel.getBoundingClientRect(), box = menu.firstChild, below = innerHeight - r.bottom - 12, above = r.top - 12;
    menu.style.minWidth = r.width + 'px';
    var up = below < Math.min(box.scrollHeight + 12, 240) && above > below;
    box.style.maxHeight = Math.max(120, (up ? above : below) - 6) + 'px';
    var w = menu.offsetWidth; menu.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    if (up) { menu.classList.add('up'); menu.style.top = (r.top - menu.offsetHeight) + 'px'; } else menu.style.top = r.bottom + 'px';
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return;
      var s = cur, o = s && s.options[+b.dataset.i]; close(); shut = s;
      if (!s || !s.isConnected || !o || s.value === o.value && o.selected) return;
      o.selected = true; s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
  document.addEventListener('mouseover', function (e) {
    var t = e.target, s = t.closest ? t.closest('select') : null;
    if (s) { clearTimeout(closeT); if (cur !== s) open(s); return; }
    if (menu && menu.contains(t)) { clearTimeout(closeT); return; }
    shut = null; if (cur) { clearTimeout(closeT); closeT = setTimeout(close, 150); }
  });
  // the list is already open: a press on the select does not open the native one over it
  document.addEventListener('mousedown', function (e) { var s = e.target.closest ? e.target.closest('select') : null; if (s && s === cur) e.preventDefault(); }, true);
  // the keyboard takes over: the list goes, the native select works as usual
  document.addEventListener('keydown', function (e) { if (cur) close(); if (e.key === 'Escape') shut = null; }, true);
  addEventListener('scroll', function () { if (cur) close(); }, true);
  addEventListener('resize', function () { if (cur) close(); });
})();
