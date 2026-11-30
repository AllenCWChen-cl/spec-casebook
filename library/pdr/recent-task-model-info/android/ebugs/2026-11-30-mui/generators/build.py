# Builds the batch's drafts .md: head.md + Translation doubts (from the run's mui-doubts.md) + reconciliation.
import csv, re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
feat = os.path.abspath(os.path.join(here, '..', '..', '..'))
run = os.path.join(feat, 'runs', '2026-11-30-mui')
out = os.path.join(here, '..', '20261130_eBug_drafts_Recent-Task-Model-Info-MUI_16.9.0.md')
head = open(os.path.join(here, 'head.md'), encoding='utf-8').read().rstrip() + '\n\n'
tds = [l.rstrip('\n') for l in open(os.path.join(run, 'mui-doubts.md'), encoding='utf-8') if l.startswith('| TD-')]
rows = list(csv.DictReader(open(os.path.join(run, 'results.csv'), encoding='utf-8-sig')))
s = ['## Translation doubts', '',
     f'{len(tds)} doubts from the run (`runs/2026-11-30-mui/mui-doubts.md`, where each segment notes which it saw on the phone). '
     'TD-1 – TD-18 are the APK read (TC-047); TD-12 – TD-15 and TD-18 were not shown on any walk (no failed card, no Select All, no empty state) and TD-11 '
     '(HIN Deselect All cut in the resource) could not be reached. TD-26, TD-28, TD-35, TD-37 and TD-38 are other features\' strings seen on the walk (model picker, result page). '
     'None is drafted: pick File or Fine as is for each on the review page. Filed ones become translation entries grouped by language set (`[MUI]` only when every language has it), '
     'BugBelong PC-Doc; Fine as is goes into the feature\'s knowledge as a `decision` entry.', '',
     '| ID | Language | Screen | English | App shows | Why it seems off | Better wording |',
     '|---|---|---|---|---|---|---|'] + tds + ['']
r = ['## Reconciliation against the run', '', 'Every row of the MUI phase and every translation doubt.', '', '### Row-by-row map', '',
     '| Row | Result | Where it went |', '|---|---|---|']
where = {'TC-064': '1. ISS-RTM-10 (RTL layout, PM)', 'TC-068': '1. ISS-RTM-10 (RTL layout, PM)', 'TC-069': '1. ISS-RTM-10 (RTL layout, PM)',
         'TC-066': '2. ISS-RTM-11 (PLK result page, O-11)', 'TC-073': '3. ISS-RTM-12 (UKR result page, O-13)'}
for x in rows:
    ids = sorted(set(re.findall(r'TD-\d+', re.sub(r"AIGC Watermark's O-8 / TD-14", '', x['Actual']))), key=lambda t: int(t[3:]))
    parts = [where[x['ID']]] if x['ID'] in where else []
    if ids: parts.append('doubts ' + ', '.join(ids))
    if x['ID'] == 'TC-056': parts.append('O-6 (settles Q-4)')
    r.append(f"| {x['ID']} | {x['Result']} | {'; '.join(parts) or '—'} |")
for l in tds:
    r.append(f"| {l.split('|')[1].strip()} | doubt | Translation doubts (your call) |")
r += ['', '### Owner split', '', '| Owner | Entries |', '|---|---|',
      '| RD | 2. ISS-RTM-11, 3. ISS-RTM-12 |', '| PM | 1. ISS-RTM-10 |', '| PC-Doc | — (doubts marked File would go here) |', '',
      '### Open questions', '', '| Q | Outcome |', '|---|---|',
      '| Q-4 (tag width) | Determined by this run: RUS 「Gemini Omni Flas…」 cut with 「…」 and held 23 px short of 「Просмотреть」 (TC-056, O-6); `question-status.json`. |',
      '| Q-1, Q-2, Q-3, Q-5, Q-9, Q-10 | Not touched by the MUI rows (settled by R1). |', '',
      '### Filing order', '', 'On TR261125-0064 (16.9.0.2611251), after your decisions: 1 (PM), then 2 and 3 (RD).', '']
open(out, 'w', encoding='utf-8').write(head + '\n'.join(s) + '\n' + '\n'.join(r))
print(out)
