// Validate the help people follow, without executing examples or importing scripts with side effects.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { CLAUDE_SKILLS, capabilityProblems, listFiles } from './skills.ts';

const skill = join(CLAUDE_SKILLS, 'capabilities');
const main = join(skill, 'SKILL.md'), refs = join(skill, 'references'), guide = join(refs, 'guides.md');
const read = (file: string) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const headings = (md: string) => new Set(Array.from(md.matchAll(/^#{1,6}\s+(.+)$/gm), m =>
  m[1].toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, '').trim().replace(/ /g, '-')));

// Allow the argument forms used by the scripts: literal flags, arg('name'), and parseArgs option keys.
function commandProblems(command: string, root: string, ids: readonly string[], npm: string[]): string[] {
  const problems: string[] = [];
  const script = /^(?:node (?:--test )?|python3 )((?:scripts|\.claude\/skills)\/[\w./-]+\.(?:ts|js|py))\b(.*)$/.exec(command);
  const task = /^npm (?:run ([\w:-]+)|(test))\b/.exec(command);
  if (task && !npm.includes(task[1] ?? task[2])) problems.push('unknown npm script ' + (task[1] ?? task[2]));
  if (!script) return problems;
  const [, file, args] = script;
  if (file.includes('..') || !existsSync(join(root, file))) return ['missing command ' + file];
  const code = read(join(root, file)).replace(/^\s*(?:\/\/|#).*$/gm, '');
  for (const [, name] of args.matchAll(/(?:^|\s|\[)--([a-z][\w-]*)/gi)) {
    if (!new RegExp(`['"]--${name}['"]|\\b(?:arg|has|opt|flag)\\(['"]${name}['"]|\\b${name}:\\s*\\{\\s*type:`).test(code))
      problems.push(`${file} has no option --${name}`);
  }
  // Substitute placeholders before splitting, so <run dir> and <product>/<feature> each count as one argument.
  const words = args.replace(/<[^>]+>/g, '_').trim().split(/\s+/);
  if (file === 'scripts/capabilities.ts') {
    const id = words.filter((w, i) => w && !w.startsWith('-') && words[i - 1] !== '--platform')[0];
    if (id && /^[a-z][\w-]*$/.test(id) && !ids.includes(id)) problems.push('unknown capability ' + id);
    const target = /--platform[= ]+([\w-]+)/.exec(args)?.[1];
    if (target && !['ios', 'android'].includes(target)) problems.push('unknown phone platform ' + target);
  }
  // Check literal verbs on the multi-command tools used by the question guides.
  const position: Record<string, number> = { 'hub.ts': 0, 'run-log.ts': 1, 'device.ts': 1, 'roadmap.ts': 1,
    'summary.ts': 2, 'cs.ts': 1, 'crash.ts': 2, 'design.ts': 2, 'zh-copy.ts': 2, 'figma-source.ts': 1 };
  const verb = words[position[file.slice('scripts/'.length)]];
  if (verb && /^[a-z][\w-]*$/.test(verb) && !new RegExp(`['"]${verb}['"]`).test(code))
    problems.push(`${file} has no command ${verb}`);
  return problems;
}

export function capabilityDocProblems(ids: readonly string[], root = process.cwd()): string[] {
  const problems: string[] = [];
  const path = (f: string) => join(root, f);
  const docs = [main, 'README.md', ...listFiles(path(refs)).filter(f => f.endsWith('.md')).map(f => join(refs, f))];
  for (const f of [main, guide, 'README.md']) if (!existsSync(path(f))) problems.push('missing ' + f);
  if (problems.length) return problems;
  const contents = new Map(docs.map(f => [f, read(path(f))]));
  const index = contents.get(main)!, readme = contents.get('README.md')!;
  problems.push(...capabilityProblems(ids, index, contents.get(guide)!));
  const npm = Object.keys(JSON.parse(read(path('package.json'))).scripts ?? {});
  const linked = new Set<string>();
  for (const [file, md] of contents) {
    const report = (at: number, problem: string) => problems.push(`${file}:${md.slice(0, at).split('\n').length}: ${problem}`);
    for (const m of md.matchAll(/\]\(([^)\s]+)\)/g)) {
      const href = m[1];
      if (/^(?:[a-z]+:|\/\/)/i.test(href)) continue;
      const [target, fragment] = href.split('#');
      let dest: string, anchor: string;
      try {
        dest = target ? relative(root, resolve(dirname(path(file)), decodeURIComponent(target))) : file;
        anchor = decodeURIComponent(fragment ?? '');
      } catch { report(m.index, 'invalid link ' + href); continue; }
      if (dest.startsWith('..') || isAbsolute(dest) || !existsSync(path(dest))) {
        report(m.index, 'broken link ' + href); continue;
      }
      if (file === main) linked.add(dest);
      if (anchor && dest.endsWith('.md') && !headings(contents.get(dest) ?? read(path(dest))).has(anchor))
        report(m.index, 'missing heading ' + href);
    }
    // Fence markers must not swallow examples as multi-line inline code. Preserve offsets for diagnostics.
    const examples = md.replace(/^[ \t]*```.*$/gm, line => ' '.repeat(line.length));
    for (const m of examples.matchAll(/`([^`]+)`|^[ \t]*((?:node|npm|python3) [^\n`]+)/gm)) {
      const text = (m[1] ?? m[2]).trim().replace(/\s+/g, ' ');
      for (const problem of commandProblems(text, root, ids, npm)) report(m.index, problem);
      if (file === 'README.md') continue;
      const ref = /^(?:[\w-]+\/)?references\/[\w.-]+\.md$/.test(text)
        ? join(text.startsWith('references/') ? skill : CLAUDE_SKILLS, text)
        : /^guides(?:-[\w-]+)?\.md$/.test(text) ? join(refs, text) : undefined;
      if (ref && !existsSync(path(ref))) report(m.index, 'missing reference ' + text);
    }
  }
  for (const f of docs.slice(2)) if (!linked.has(f)) problems.push(`${main}: unlinked reference ${f}`);

  // Every top-level script has a row, including internal helpers. Library and test modules are not commands.
  const table = readme.split(/^## Scripts\s*$/m)[1]?.split(/^## /m)[0] ?? '';
  const indexed = new Set<string>();
  for (const row of table.split('\n').filter(s => s.startsWith('|'))) {
    const cell = row.split(/(?<!\\)\|/)[1] ?? '';
    for (const [, name] of cell.matchAll(/`([\w-]+\.ts)\b/g)) indexed.add(name);
  }
  const files = readdirSync(path('scripts')).filter(f => f.endsWith('.ts') && statSync(path(join('scripts', f))).isFile());
  for (const name of files) if (!indexed.has(name)) problems.push(`README.md Scripts: undocumented scripts/${name}`);
  for (const name of indexed) if (!files.includes(name)) problems.push(`README.md Scripts: missing scripts/${name}`);
  return problems;
}
