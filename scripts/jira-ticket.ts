// A Jira ticket as a spec source (user, 2026-12-04): turns the atlassian MCP server's getJiraIssue reply into the
// ticket's spec file and lists the spec links it carries, so an analysis started from a ticket link reads the same
// PM and Design files the ticket names. The reply is found in the session transcripts (as figma-check.ts finds
// use_figma replies), never retyped. Read-only: this script never calls Jira.
//
//   node scripts/jira-ticket.ts <KEY>[,<KEY>…] [--out <dir>] [--from <reply.json>] [--days N]
//
//   <KEY>      the ticket key(s), e.g. ABC-123; several keys are merged into one spec file when they share a spec
//   --out      folder for `<KEY> Jira description.md` (default: print only); give the file to new-draft.ts
//   --from     a saved getJiraIssue reply instead of the transcripts (one key only)
//   --days     how far back to look in the transcripts (default 2)
//
// Prints JSON: { tickets: [{ key, summary, status, links: { pm, design, mx, other[] }, attachments[], comments, commentTotal }], file }.
// The file holds the description and every comment the reply carries (comments are spec: rulings live there).
// Roles come from the ticket's own fields first ("Figma PM Spec", "Figma Design Final", any field whose name says PM,
// Design / Guideline or MX and holds a Figma link), then from `SPEC:` (PM) and `Guideline:` (Design) in the
// description. A Figma link with no role is listed under `other`: ask the user, never guess.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/library.ts';
import { jsonOf } from './lib/figma-returns.ts';

const args = process.argv.slice(2);
const opt = (n: string) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const keys = (args.find(a => !a.startsWith('--') && a !== opt('--out') && a !== opt('--from') && a !== opt('--days')) ?? '')
  .split(',').map(k => k.trim().toUpperCase()).filter(Boolean);
if (!keys.length || !keys.every(k => /^[A-Z][A-Z0-9]+-\d+$/.test(k))) {
  console.error('Usage: node scripts/jira-ticket.ts <KEY>[,<KEY>…] [--out <dir>] [--from <reply.json>] [--days N]');
  process.exit(2);
}

const text = (c: any): string => typeof c === 'string' ? c : Array.isArray(c) ? c.map(text).join('')
  : c && typeof c === 'object' ? (typeof c.text === 'string' ? c.text : text(c.content ?? '')) : '';

// newest getJiraIssue reply per key, from Claude Code and Codex transcripts; a reply to a call that asked for every
// field (fields ["*all"]) beats a newer one with the default fields, which leave out the spec-link fields
function fromTranscripts(want: Set<string>, days: number): Map<string, string> {
  const home = process.env.HOME ?? '', roots = [join(home, '.claude', 'projects', ROOT.replace(/[^A-Za-z0-9]/g, '-')), join(home, '.codex', 'sessions')];
  const files: string[] = [], since = Date.now() - days * 86400000;
  const scan = (d: string) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name);
    if (e.isDirectory()) scan(p); else if (e.name.endsWith('.jsonl') && statSync(p).mtimeMs >= since) files.push(p); } };
  for (const r of roots) if (existsSync(r)) scan(r);
  const best = new Map<string, { t: string; all: boolean; at: string }>();
  const offer = (k: string, t: string, all: boolean, at: string) => {
    if (/isn't explicitly granted|"error":true/.test(t)) return;
    const b = best.get(k); if (!b || (all && !b.all) || (all === b.all && at >= b.at)) best.set(k, { t, all, at });
  };
  const isAll = (fields: any) => Array.isArray(fields) && fields.includes('*all');
  for (const p of files) {
    const calls = new Map<string, { k: string; all: boolean }>();
    for (const line of readFileSync(p, 'utf8').split('\n')) {
      if (!line.includes('getJiraIssue') && !calls.size) continue;
      let o: any; try { o = JSON.parse(line); } catch { continue; }
      for (const b of o.message?.content ?? []) {
        const k = String(b.input?.issueIdOrKey ?? '').toUpperCase();
        if (b.type === 'tool_use' && /getJiraIssue$/.test(b.name) && want.has(k)) calls.set(b.id, { k, all: isAll(b.input?.fields) });
        if (b.type === 'tool_result' && calls.has(b.tool_use_id) && !b.is_error) { const c = calls.get(b.tool_use_id)!; offer(c.k, text(b.content), c.all, o.timestamp ?? ''); }
      }
      const ev = o.payload ?? o, inv = ev.invocation ?? ev.item; // Codex
      const k = String(inv?.arguments?.issueIdOrKey ?? '').toUpperCase();
      if (inv && /getJiraIssue$/.test(inv.tool ?? '') && want.has(k)) { const r = ev.result ?? inv.result; if (r && !r.Err) offer(k, text(r.Ok?.content ?? r.content ?? r), isAll(inv.arguments?.fields), o.timestamp ?? ''); }
    }
  }
  return new Map([...best].map(([k, v]) => [k, v.t]));
}

// the issue object in any of the reply shapes the server has used
function issueOf(t: string): any {
  const j = jsonOf(t); if (!j) return null;
  return j.data ?? j.issues?.nodes?.[0] ?? j.issue ?? (j.fields ? j : null);
}

const FIGMA = /https:\/\/(?:www\.)?figma\.com\/(?:design|file|board|proto)\/[^\s"'<>)\]]+/g;
const clean = (u: string) => u.replace(/&amp;/g, '&').replace(/[.,;]+$/, '');
const htmlToText = (h: string) => h
  .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, (_, u, l) => (l.replace(/<[^>]+>/g, '') === u ? u : `${l.replace(/<[^>]+>/g, '')} (${u})`))
  .replace(/<br\s*\/?>/g, '\n').replace(/<li[^>]*>/g, '\n- ').replace(/<\/(p|h\d|li|ul|ol|div|tr)>/g, '\n')
  .replace(/<strong>(.*?)<\/strong>/g, '**$1**').replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\n{3,}/g, '\n\n').trim();

type Ticket = { key: string; summary: string; status: string; updated: string; links: { pm: string | null; design: string | null; mx: string | null; other: string[] }; fields: Record<string, string>; attachments: { id: string; filename: string; size: number }[]; description: string;
  comments: { author: string; created: string; body: string }[]; commentTotal: number };

function ticketOf(key: string, raw: string): Ticket {
  const is = issueOf(raw); if (!is) throw new Error(`${key}: the reply holds no issue (${raw.slice(0, 120)})`);
  const f = is.fields ?? {};
  const desc = typeof f.description === 'string' ? (/<\w/.test(f.description) ? htmlToText(f.description) : f.description) : text(f.description);
  const links: Ticket['links'] = { pm: null, design: null, mx: null, other: [] }, named: Record<string, string> = {};
  const role = (name: string) => /guideline|design/i.test(name) ? 'design' : /\bmx\b/i.test(name) ? 'mx' : /\bpm\b|spec/i.test(name) ? 'pm' : null;
  // fields first: the server's customFields map, or raw customfield_* with a names map
  const custom: Record<string, any> = { ...(f.customFields ?? {}) };
  for (const [id, v] of Object.entries(f)) if (/^customfield_/.test(id) && is.names?.[id]) custom[is.names[id]] = { value: v };
  for (const [name, v] of Object.entries(custom)) {
    const s = typeof v === 'object' && v ? (typeof v.value === 'string' ? v.value : JSON.stringify(v.value ?? v)) : String(v ?? '');
    if (!s || s === '{}' || name === 'Rank' || name === 'development') continue;
    named[name] = s;
    const u = s.match(FIGMA)?.[0]; const r = u && role(name);
    if (u && r && !links[r as 'pm']) links[r as 'pm'] = clean(u);
  }
  // then the description's labels
  for (const line of desc.split('\n')) {
    const u = line.match(FIGMA)?.[0]; if (!u) continue;
    const r = /^\W*SPEC\s*[:：]/i.test(line) ? 'pm' : /^\W*Guideline\s*[:：]/i.test(line) ? 'design' : /^\W*MX\s*[:：]/i.test(line) ? 'mx' : null;
    if (r && !links[r as 'pm']) links[r as 'pm'] = clean(u);
  }
  const known = new Set([links.pm, links.design, links.mx].filter(Boolean).map(u => u!.split('&t=')[0]));
  for (const u of [...desc.matchAll(FIGMA)].map(m => clean(m[0]))) if (!known.has(u.split('&t=')[0]) && !links.other.includes(u)) links.other.push(u);
  const attachments = (f.attachment ?? []).map((a: any) => ({ id: String(a.id), filename: a.filename, size: a.size }));
  // comments are spec too (2026-12-07): PM and RD rulings often live only there
  const asText = (b: any) => typeof b === 'string' ? (/<\w/.test(b) ? htmlToText(b) : b.trim()) : text(b).trim();
  const comments = (f.comment?.comments ?? []).map((c: any) => ({ author: c.author?.displayName ?? '', created: c.created ?? '', body: asText(c.body) }))
    .sort((a: any, b: any) => a.created.localeCompare(b.created));
  const commentTotal = Number(f.comment?.total ?? comments.length);
  return { key: is.key ?? key, summary: f.summary ?? '', status: f.status?.name ?? '', updated: f.updated ?? '', links, fields: named, attachments, description: desc, comments, commentTotal };
}

const days = Number(opt('--days') ?? 2);
const raws = new Map<string, string>();
if (opt('--from')) { if (keys.length > 1) { console.error('--from takes one key'); process.exit(2); } raws.set(keys[0], readFileSync(opt('--from')!, 'utf8')); }
else for (const [k, t] of fromTranscripts(new Set(keys), days)) raws.set(k, t);
const missing = keys.filter(k => !raws.has(k));
if (missing.length) {
  console.error(`No getJiraIssue reply found for ${missing.join(', ')} in the last ${days} day(s) of transcripts. Call getJiraIssue on the atlassian server (fields ["*all"]) first, or pass --from.`);
  process.exit(1);
}
const tickets = keys.map(k => ticketOf(k, raws.get(k)!));

let file: string | null = null;
const out = opt('--out');
if (out) {
  mkdirSync(out, { recursive: true });
  const md = tickets.map(t => [
    `# ${t.key}: ${t.summary}`, '',
    `Source: Jira ${t.key}, read through the atlassian MCP server (getJiraIssue). Status ${t.status || '—'}; updated ${t.updated || '—'}.`, '',
    '## Spec links', '',
    `- PM: ${t.links.pm ?? '—'}`, `- Design: ${t.links.design ?? '—'}`, `- MX: ${t.links.mx ?? '—'}`,
    ...t.links.other.map(u => `- Other Figma link (role not stated): ${u}`), '',
    '## Fields', '', ...Object.entries(t.fields).map(([n, v]) => `- ${n}: ${v}`), '',
    '## Attachments', '', ...(t.attachments.length ? t.attachments.map(a => `- ${a.filename} (${a.size} bytes, attachment ${a.id})`) : ['- none']), '',
    '## Description', '', t.description, '',
    `## Comments (${t.commentTotal}, oldest first)`, '',
    ...(t.comments.length ? t.comments.flatMap(c => [`- **${c.author}**, ${c.created}:`, ...c.body.split('\n').map(l => `  ${l}`)]) : ['- none']),
    ...(t.commentTotal > t.comments.length ? ['', `Only ${t.comments.length} of ${t.commentTotal} comments came with the issue: read the rest with listJiraIssueComments and add them here.`] : []), '',
  ].join('\n')).join('\n---\n\n');
  file = join(out, `${keys.join(' + ')} Jira description.md`);
  writeFileSync(file, md);
}
console.log(JSON.stringify({ tickets: tickets.map(({ description, fields, comments, ...t }) => ({ ...t, comments: comments.length })), file }, null, 2));
