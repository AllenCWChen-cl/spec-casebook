#!/usr/bin/env python3
"""Writes the R1 draft file, its images folder and boxes.json. Usage: python3 generators/make_drafts.py (from anywhere).
Log excerpts are rebuilt from the run's own logs: ledger lines and network errors only, no keys or tokens."""
import collections, csv, json, pathlib, re, shutil, subprocess
B = pathlib.Path(__file__).resolve().parent.parent
RUN = B.parent.parent / 'runs/2026-12-22-r1-full'
STEM = '20261222_eBug_drafts_AI-Music-Generator-R1_17.1.0'
IMG = B / f'{STEM}_images'
DS = 'https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id='
PM = 'https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id='
MAIN, GEN, TASK, ERR, OTHER, LAND = (DS + n for n in ('2897-14681', '2907-19955', '2914-23123', '2971-6602', '2914-61700', '2985-54875'))
def ds(board, what, url): return f'Spec Link: Design, {board} board ({what}) -\n{url}'
def pm(board, what, url=PM + '0-1'): return f'Spec Link: PM, {board} board ({what}) -\n{url}'

def ledger(seg, t0, t1):
    f = sorted(RUN.glob(f'logs/{seg}-2026*/logcat-live.txt'))[-1]; best = collections.Counter()
    for l in open(f, errors='replace'):
        if 'getCreditHistory' not in l: continue
        c = collections.Counter()
        for u, a, cat, t, det in re.findall(r'creditUsage=(-?\d+), featureId=\w+.*?actionId=(\w+).*?category=(\w+),.*?createTime=([\d:T-]+).*?detail=(.*?), eventId', l):
            if t0 <= t <= t1: c[f'{t}Z  {u:>3}  {cat:<9} {a:<24} {det}'] += 1
        best |= c   # the most lines any one reading of the ledger held
    return [f'{k}  (x{n})' if n > 1 else k for k, n in sorted(best.items())]
def net(seg, t0, t1):
    f = sorted(RUN.glob(f'logs/{seg}-2026*/logcat-live.txt'))[-1]
    return [l.strip()[:240] for l in open(f, errors='replace') if 'UnknownHostException' in l and t0 <= l[11:19] <= t1][:8]
LOGS = {
 'amg10_log.txt': ['logcat getCreditHistory (createTime is UTC, phone time = UTC+8): the six-song task of 14:28'] + ledger('R1-c', '2026-12-22T06:28', '2026-12-22T06:29:59')
   + ['', 'files of the task: song 2 and song 4 are both 3,543,076 bytes, md5 2d9ca3e0... (byte-identical, 02:27)'],
 'amg11_log.txt': ['logcat 14:32:55 - 14:33:35 phone time, airplane mode on, Generate Song tapped at 14:32:59 and 14:33:20; no dialog or toast line'] + net('R1-c', '14:32:55', '14:33:35'),
 'amg12_log.txt': ['logcat getCreditHistory (createTime is UTC, phone time = UTC+8): the song cut off at 14:33:53 has no returned line'] + ledger('R1-d', '2026-12-22T06:30', '2026-12-22T06:43'),
 'amg13_log.txt': ['logcat getCreditHistory (createTime is UTC, phone time = UTC+8): both refused tries'] + ledger('R1-f', '2026-12-22T09:02', '2026-12-22T09:05')
   + ['', 'The refusal reason itself is not written to logcat.'],
}
FULL = [[.02, .10, .98, .87]]; EDITOR = [[.02, .21, .98, .47]]
# id, short title, class, sev, report, repro, qa, sd, steps, result, zh, [(file, source png, boxes)], expect, zh, spec string, note lines, extra Basis
E = []
def add(*a): E.append(a)
add('01', 'The demo page never opens, from any entry', 'Functional', 'S2', 'TC-001, TC-201, TC-205, TC-209, TC-213 (blocks TC-002 to TC-006, TC-184, TC-186)', '8/8',
 'One cause, five entries: the AI Magic card, Editor › Audio, Editor › AI Magic, the Music page tab and 「Try it」 in Search Music all start the generator page directly (logcat: AIMusicGeneratorActivity starts, no demo page and no error). On the AI Magic card four openings, three of them after an app-data clear, so 「Don’t show again」 was never ticked. The build holds a flag KEY_IS_SHOWN_DEMO_PAGE_AI_MUSIC but none of the page\'s strings. The other four entries were tried once each. Q-10 (whether every entry shows it) is settled by the PM arrows, which all lead to the demo page.',
 '[AIAgent] AI Music Generator: demo page never opens, every entry goes straight to the generator page',
 ['Launch the APP', 'Tap 「AI Magic」', 'Scroll to 「AI Music Generator」', 'Tap the card 「AI Music Generator」', 'Check the page that opens'],
 'The generator page opens directly; the demo page is never shown, from any of the five entries.', '直接開啟生成頁，五個入口都不會出現 demo page。',
 [('amg01_generator_opens.jpg', 'TC-001-demo', FULL), ('amg01_audio_entry.jpg', 'TC-201-2', FULL)],
 'The demo page opens first, on every opening until 「Don’t show again」 is ticked.', '應先開啟 demo page，直到勾選「Don’t show again」為止。',
 'Now with Google Lyria 3, create studio-quality music in seconds.', [ds('Main flow', 'AI Magic card to the demo page', MAIN), pm('Entry points and demo page', 'arrow from the editor\'s Audio panel to the demo page', PM + '48-1851')])
add('02', 'Leaving the generator page opened from AI Magic lands in an empty editor', 'Functional', 'S3', 'TC-010, TC-187', '2/2',
 'The same with ‹ and with system Back. AI Magic is then reached only through the editor\'s home icon and the AI Magic tab. No project is left behind in the Project tab. Opened from inside the editor, the Music page or Search Music, ‹ returns to the right page (O-35). Related, open: DRA252509-0087 (the timeline flashes before the feature opens), probably the same editor behind the page, but another symptom. The input is dropped without a question; no spec covers that (Q-18).',
 '[AIAgent] AI Music Generator: leaving the page opened from AI Magic lands in an empty video editor',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap ‹', 'Check the page that opens'],
 'An empty video editor opens (「Tap to insert media on main track.」) instead of the AI Magic tab.', '返回後進入空白的影片編輯器，而不是 AI Magic 頁。',
 [('amg02_back_lands_in_editor.jpg', 'TC-010-left', EDITOR), ('amg02_system_back.jpg', 'TC-187-left', EDITOR)],
 '‹ and system Back close the page to the AI Magic tab it was opened from.', '‹ 與系統返回鍵都應回到開啟前的 AI Magic 頁。', None,
 [ds('Main flow', 'the generator page opens from the AI Magic tab, ‹ at the top', MAIN)])
add('03', 'System Back leaves the page behind an open menu, sheet, dialog or larger view', 'Functional', 'S2', 'TC-189, TC-190, TC-194, TC-196, TC-199, O-21 (TC-197)', '17/17',
 'One cause, one card: Back is handled by the page and not by what is open over it. Generator page: the larger text view (2 of 2) and the Vocal Gender / Language menus (3 of 3): the whole page closes and the typed text and settings are lost. My AI Music: the ⋮ sheet, 「Sort By」, 「Permanently Delete」 and the 「An Error Has Occurred」 dialog (3 of 3 each): the page closes to the generator page. With the phone\'s on-screen Back button too. Only the 「Rename」 dialog behaves (TC-195). Data loss of typed text is why S2.',
 '[AIAgent] AI Music Generator: system Back closes the whole page instead of the open menu, sheet or dialog',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Type a description', 'Turn 「Vocal」 on', 'Tap the 「Language」 field', 'Press the system Back button', 'Check the page'],
 'The menu and the whole page close together; the text and settings are lost. Sheets and dialogs do the same.', '選單與整個頁面一起關閉，輸入內容遺失；其他面板與對話框也相同。',
 [('amg03_language_menu_open.jpg', 'TC-190-1', [[.40, .34, .93, .655]]), ('amg03_after_back.jpg', 'TC-190-2', EDITOR), ('amg03_more_sheet_open.jpg', 'TC-194-open', [[.0, .71, 1, .94]]), ('amg03_sheet_after_back.jpg', 'TC-194-back', FULL)],
 'Back closes only the open menu, sheet, dialog or larger view; the page and its input stay.', '返回鍵只應關閉目前的選單、面板、對話框或放大檢視，頁面與輸入內容保留。', None,
 [ds('AI Music Generator (form states)', 'the Language menu and the larger text view open over the page', GEN), ds('Recent Task (My AI Music)', 'the ⋮ sheet and Sort By panel open over My AI Music', TASK), 'Basis: In-product — the 「Rename」 dialog of the same page: Back closes only the dialog'])
add('04', 'Unselecting a tag cuts its word out of another tag', 'Functional', 'S3', 'TC-028', '2/2',
 'PM rule: matching is on the whole word, and unselecting a tag removes the matching text. 「Drill」 is part of the CMS tag 「Sexy Drill」, and the app also shows 「Drill」 as selected when only 「Sexy Drill」 is in the text. The CMS has other such pairs (「House」 in 「Tech House」). The Mood tag 「Sexy」, never tapped, ends up selected.',
 '[AIAgent] AI Music Generator: unselecting tag 「Drill」 also breaks 「Sexy Drill」 into 「Sexy」',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap 「Genre」', 'Tap 「Drill」', 'Scroll to 「Sexy Drill」', 'Tap 「Sexy Drill」', 'Tap 「Drill」 again', 'Check the text box'],
 'The text 「Drill, Sexy Drill」 becomes 「Sexy」; 「Sexy Drill」 is unselected and the Mood tag 「Sexy」 is selected.', '文字變成「Sexy」，「Sexy Drill」被取消選取，未點過的「Sexy」反而被選取。',
 [('amg04_after.jpg', 'TC-028-3', [[.04, .15, .2, .18]]), ('amg04_before.jpg', 'TC-028-2', []), ('amg04_mood_sexy.jpg', 'TC-028-mood', [[.42, .53, .58, .575]])],
 'Only 「Drill」 is unselected and removed; 「Sexy Drill」 stays whole in the text and selected.', '只應移除並取消「Drill」，「Sexy Drill」文字與選取狀態保留。', None,
 [pm('Generator form, tags, Add Media, languages', 'tag matching rules: whole word, case-sensitive')])
add('05', 'Picked photos are numbered 1 and 2 instead of 01 and 02', 'UI', 'S4', 'TC-030', '1/1',
 'PM-only: the Add Media frame has no Design version yet. The number shows top left on each picked photo; the photos on the shots are test pictures that carry a large number of their own. Drop this card if the shared picker\'s single digits are accepted.',
 '[AIAgent][UI] AI Music Generator: picked reference photos are numbered 「1」 「2」 instead of 「01」 「02」',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the reference image box', 'Tap one photo', 'Tap another photo', 'Check the numbers on the picked photos'],
 'The picked photos are numbered 「1」 and 「2」 in the grid.', '已選照片在格線中的編號為「1」、「2」。',
 [('amg05_picks.jpg', 'TC-030-1', [[.04, .258, .12, .297], [.36, .258, .44, .297]])],
 'The picked photos are numbered 「01」 and 「02」.', '已選照片的編號應為「01」、「02」。', '01',
 [pm('Generator form, tags, Add Media, languages', 'Add Media with two picked photos', PM + '60-6130')])
add('06', 'The shortest song length is 00:30, not 00:10', 'Functional', 'S3', 'TC-046, TC-061, TC-174 (Q-2)', '3/3',
 'PM board: 「10 sec to 3 min (Model Limitation)」. The upper end, 03:00, is right. The slider\'s left end reads 00:30 in portrait and landscape, and one song made there is 29 s. 17.0.0 allowed 00:10 (KP-086), so this may be on purpose for Lyria 3: if RD confirms a new limit, the PM board has to change (Q-2).',
 '[AIAgent] AI Music Generator: 「Estimated song length」 cannot go below 00:30, spec says 10 seconds',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Drag the 「Estimated song length」 slider to its left end', 'Check the value'],
 'The shortest length is 00:30.', '最短長度為 00:30。',
 [('amg06_left_end.jpg', 'TC-046-1', [[.04, .60, .95, .665]])],
 'The length can be set from 10 seconds to 3 minutes.', '長度應可設定為 10 秒至 3 分鐘。', '10 sec to  3 min (Model Limitation)',
 [pm('Generator form, tags, Add Media, languages', 'the range of Estimated song length')])
add('07', 'Songs come out far longer than the length asked for', 'Functional', 'S3', 'O-9, O-15, O-18, O-22 (TC-168, TC-090, TC-061)', '31/39',
 'With 「Estimated song length」 at 00:30, 31 of the 39 songs of the voice rows are longer than 00:33, up to 01:22 (TC-090, Korean), and one instrumental song is 02:24, nearly five times the setting. The label says 「Estimated」 and no spec gives a tolerance, so a few seconds are not the point. Songs set to 01:30 are mostly 01:22 to 01:29. Reproduce counts those 39 sung songs. Likely the server or the model; the price does not depend on the length.',
 '[AIAgent] AI Music Generator: a song set to 00:30 comes out up to 02:24 long',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Type 「A calm solo piano piece about a quiet snowy morning」', 'Drag the 「Estimated song length」 slider to 00:30', 'Drag the 「Number of song」 slider to 1', 'Tap 「Generate Song」', 'Wait for the song', 'Check its length in My AI Music'],
 'The song is 02:24 long although 00:30 was set; most sung songs set to 00:30 are 00:35 to 01:22.', '設定 00:30，產出的歌曲卻長達 02:24；多數人聲歌曲為 00:35 至 01:22。',
 [('amg07_song_0224.jpg', 'TC-168-play', [[.14, .28, .27, .312]]), ('amg07_form_0030.jpg', 'TC-168-form', [[.04, .60, .95, .665]])],
 'The song\'s length is close to the length set.', '歌曲長度應接近設定的長度。', None,
 [ds('AI Music Generator (form states)', 'the setting Estimated song length', GEN)])
add('10', 'One task returned the same song twice and charged both', 'Functional', 'S2', 'TC-062', '1/2',
 'First try, six songs at 03:00: songs 2 and 4 are byte-identical files, both charged 5 credits; song 1 failed (server error) and its 5 credits came back at once. The second try with the same form gave six different songs, so it is intermittent. The two songs were compared by file size and md5 on the computer.',
 '[AIAgent] AI Music Generator: one task returns the same song twice and charges both',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Type 「A short instrumental acoustic guitar piece, warm and relaxing.」', 'Drag the 「Estimated song length」 slider to 03:00', 'Drag the 「Number of song」 slider to 6', 'Tap 「Generate Song」', 'Wait for the songs', 'Compare the songs in My AI Music'],
 'Songs 2 and 4 of the task are the very same recording (02:27), and both are charged 5 credits.', '同一次生成的第 2 首與第 4 首是完全相同的錄音，且都扣 5 點。',
 [('amg10_songs_2_and_4.jpg', 'TC-062-done', [[.02, .342, .98, .388], [.02, .492, .98, .54]]), ('amg10_ledger.jpg', 'TC-062-ledger', [[.04, .56, .97, .94]])],
 'Each song of a task is a different song.', '同一次生成的每首歌應各不相同。', None,
 [ds('Main flow', 'a finished task with its numbered songs', MAIN)], 'amg10_log.txt')
add('11', 'Generate Song does nothing and says nothing while offline', 'Functional', 'S3', 'TC-064 (Q-17)', '2/2',
 'Two taps 20 s apart in airplane mode: no dialog, toast or banner in the screenshots or the recording; logcat shows only the unknown host. Nothing is charged and the inputs stay. No frame draws an offline message (Q-17): its wording is for PM, but a tap with no reaction at all is wrong whichever message is chosen.',
 '[AIAgent] AI Music Generator: 「Generate Song」 does nothing and shows no message while offline',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Type a description', 'Turn airplane mode on', 'Tap 「Generate Song」', 'Wait 10 seconds', 'Check the page'],
 'Nothing happens after the tap: no dialog, toast or banner says that the network is missing.', '點擊後沒有任何反應，也沒有網路連線提示。',
 [('amg11_after_tap_offline.jpg', 'TC-064-msg', [[.10, .82, .90, .905]])],
 'A message tells the user that there is no network connection.', '應顯示訊息告知使用者沒有網路連線。', None,
 [ds('Main flow', 'Generate Song on the generator page; no frame draws the offline state', MAIN), 'Basis: In-product — AI Video Enhance shows a no-network toast'], 'amg11_log.txt')
add('12', 'A song that fails because the network is lost is not refunded', 'Functional', 'S2', 'TC-065', '1/1',
 'Airplane mode was turned on 3 s after Generate and off again after a minute. The task ends as 「Dec 22 - Failed」. The -5 of 14:33 has no matching return: read again at 14:45, 14:48, 16:27 and 18:52, over four hours later. Every returned line of the day belongs to another failed song (14:28, 14:38, 17:02, 17:04), each returned within about 30 s. Refunds can come hours late (KP-174), so read the ledger once more before filing. A song whose app was only closed was recovered (TC-055).',
 '[AIAgent] AI Music Generator: song failed by a network loss is not refunded',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Type a description', 'Drag the 「Number of song」 slider to 1', 'Tap 「Generate Song」', 'Turn airplane mode on within 5 seconds', 'Wait 1 minute', 'Turn airplane mode off', 'Open My AI Music', 'Open Credit Details from the credit page', 'Check for a returned line'],
 'The song is shown as failed, but its 5 credits are still not returned more than four hours later.', '歌曲顯示失敗，但超過四小時後 5 點仍未退還。',
 [('amg12_ledger.jpg', 'TC-065-ledger-k2', [[.04, .735, .97, .822]]), ('amg12_failed_song.jpg', 'TC-065-off-4', [[.02, .205, .98, .305]])],
 'The credits of a failed song are returned.', '生成失敗的歌曲應退還點數。', 'The credits have been refunded.',
 [ds('Error', 'a failed song and its text, the credits have been refunded', ERR)], 'amg12_log.txt')
add('13', 'A refused request says 「Server error. Try again」 instead of 「Try Different Content」', 'Functional', 'S3', 'TC-163 (blocks TC-197, TC-180)', '2/2',
 'The refusal is inferred: the same request failed 2 of 2 (credits returned after 9 and 11 s) while the 14 songs before it in the segment all finished. The reason is not in logcat. The credits were returned both times. The refused text and images promised by RD (TC-161, TC-164 to TC-166) were not available, so only the copyrighted-song case was seen.',
 '[AIAgent] AI Music Generator: refused content shows 「Server error. Try again」, not 「Try Different Content」',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Type 「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」', 'Turn 「Vocal」 on', 'Drag the 「Number of song」 slider to 1', 'Tap 「Generate Song」', 'Wait until the task fails', 'Tap 「View Details」'],
 'The dialog reads 「An Error Has Occurred / Server error. Try again to proceed.」, though every try is refused.', '顯示伺服器錯誤並要求重試，但每次重試都會被拒絕。',
 [('amg13_dialog.jpg', 'TC-163-details2', [[.14, .405, .86, .57]])],
 'The dialog 「Try Different Content」 tells the user to change the prompt or the reference image.', '應顯示「Try Different Content」，請使用者修改提示詞或參考圖。',
 'We couldn\'t generate your music as your content may violate our Terms of Service. The credits have been refunded. Revise your prompt or use a different reference image and then try again.',
 [ds('Error', 'the dialog Try Different Content', ERR), pm('My AI Music, moderation error, timeline', 'copyrighted songs are a moderation error')], 'amg13_log.txt')
add('14', 'My AI Music is empty after the app data is cleared, though tasks are 「stored on the cloud」', 'Functional', 'S2', 'TC-137, O-1', '2/2',
 'Same account before and after (24,056 credits both times), 25 s wait and a second opening each time. The sign-in dialog itself says 「Your credits and cloud AI tasks are now stored under this account.」. Seen after the clear in the first segment (a 17.0.0 task was lost) and after the one in the last segment (some 60 tasks were lost). The song files in the phone\'s Music folder stay. Not tried: a second phone with the same account.',
 '[AIAgent] AI Music Generator: 「My AI Music」 is empty after clearing app data and signing in again',
 ['Launch the APP', 'Generate a song in AI Music Generator', 'Clear the app data in the phone\'s Settings', 'Launch the APP', 'Sign in to the same account', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Check the 「Generated」 tab'],
 '「Generated」 shows 「No Generated Music」; none of the account\'s earlier songs come back.', '「Generated」顯示沒有音樂，帳號先前生成的歌曲都沒有回來。',
 [('amg14_after_sign_in.jpg', 'TC-137-after2', [[.02, .10, .75, .14], [.2, .57, .8, .635]]), ('amg14_before.jpg', 'TC-137-before2', [])],
 'The songs of the last year are listed again after signing in to the same account.', '重新登入同一帳號後，一年內的歌曲應再次列出。', 'Tasks are stored on the cloud for 1 Year.',
 [ds('Recent Task (My AI Music)', 'the notice that tasks are stored on the cloud for 1 year', TASK)])
add('15', '「Report」 is missing from the ⋮ menu of a song', 'Functional', 'S2', 'TC-126, TC-140, TC-179 (blocks TC-134)', '4/4',
 'On 「Generated」 and 「Favorite」, portrait and landscape, songs of several tasks: only 「Share」, 「Rename」 and 「Delete」. Dragging the sheet up shows nothing more. 17.0.0 did have 「Report」 there (KP-087). Q-15 (what it opens) could not be reached.',
 '[AIAgent] AI Music Generator: 「Report」 is missing from the ⋮ menu of a song in My AI Music',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Tap ⋮ on a song', 'Check the menu'],
 'The menu has only 「Share」, 「Rename」 and 「Delete」.', '選單只有「Share」、「Rename」與「Delete」。',
 [('amg15_menu.jpg', 'TC-126-sheet', [[.0, .74, .5, .90]])],
 'The menu has 「Share」, 「Rename」, 「Delete」 and 「Report」.', '選單應有「Share」、「Rename」、「Delete」與「Report」。', 'Report',
 [ds('Recent Task (My AI Music)', 'the ⋮ menu with four entries', TASK)])
add('16', 'A renamed song is still shared and added to the timeline under its old name', 'Functional', 'S3', 'O-24, O-34 (TC-127, TC-135)', '3/3',
 'Rename changes only the name in the list; the file keeps the old one. Shared: 「Project 01」 is offered as 「2. A cheerful ukulele tune about a picnic.mp3」, the same with a 299-character name. Timeline: 「1. Apple」 becomes the clip 「1. A cheerful ukulele tune about a picnic_….m4a」. The PM board draws Rename and Share but does not say that the file follows the name.',
 '[AIAgent] AI Music Generator: renamed song is shared and added to the timeline under its old name',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Tap ⋮ on a song', 'Tap 「Rename」', 'Type 「Project 01」', 'Tap 「OK」', 'Tap ⋮ on the same song', 'Tap 「Share」', 'Check the file name'],
 'The share sheet offers the file under the song\'s old name; the timeline clip also keeps the old name.', '分享的檔案與時間軸片段仍使用改名前的名稱。',
 [('amg16_share_old_name.jpg', 'O-renamed-share', [[.02, .585, .98, .675]]), ('amg16_renamed_in_list.jpg', 'O-renamed-list', [[.02, .625, .60, .69]])],
 'The shared file and the timeline clip carry the new name.', '分享的檔案與時間軸片段應使用新名稱。', None,
 [pm('My AI Music, moderation error, timeline', 'the menu entry Rename and its dialog', PM + '60-29178'), pm('My AI Music, moderation error, timeline', 'the menu entry Share', PM + '60-28813')])
add('17', 'The delete dialog\'s text is not the one of the spec', 'UI', 'S3', 'TC-132 (also TC-153, TC-183)', '3/3',
 'PM-only: the dialog has no Design frame. The same text shows for one song, for several in Manage and in landscape. RD because the PM board states the text and the app shows another; the app\'s own wording is also hard to read in English.',
 '[AIAgent][UI] AI Music Generator: 「Permanently Delete」 dialog text differs from the spec',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Tap ⋮ on a song', 'Tap 「Delete」', 'Check the text of the dialog'],
 'The dialog reads 「Songs irretrievable once deleted. Make sure to have saved a copy of them.」', '對話框內文與規格不同。',
 [('amg17_dialog.jpg', 'TC-132-dialog', [[.17, .445, .83, .515]])],
 'The dialog shows the text of the spec.', '對話框應顯示規格中的文字。',
 'You will not be able to retrieve the music once deleted. Please make sure you have saved a copy.',
 [pm('My AI Music, moderation error, timeline', 'the dialog Permanently Delete', PM + '60-29907')], None,
 '[AI Recommendation]\nTitle: Permanently Delete\nBody: You will not be able to retrieve the music once deleted. Please make sure you have saved a copy.\nButtons: Cancel / Delete')
add('18', '「Manage」 is missing instead of dimmed when My AI Music is empty', 'UI', 'S4', 'TC-120, TC-138', '2/2',
 'On the empty 「Generated」 and the empty 「Favorite」 tab, portrait and landscape; not in the page source either. The Design draws it dimmed on both empty states.',
 '[AIAgent][UI] AI Music Generator: 「Manage」 is missing, not dimmed, when My AI Music is empty',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Tap 「Favorite」 with no favorite song', 'Check the top right of the page'],
 'There is no 「Manage」 on the empty 「Generated」 and 「Favorite」 tabs.', '空的「Generated」與「Favorite」分頁都沒有「Manage」。',
 [('amg18_generated_empty.jpg', 'TC-120-1', [[.02, .095, .98, .14]]), ('amg18_favorite_empty.jpg', 'TC-138-favorite', [[.02, .095, .98, .14]])],
 '「Manage」 is shown dimmed next to the storage notice.', '「Manage」應以灰色停用狀態顯示在說明文字旁。', 'Manage',
 [ds('Recent Task (My AI Music)', 'the Empty frames of Generated and Favorite', TASK)])
add('19', 'The empty 「Favorite」 tab shows the wrong picture and hint', 'UI', 'S4', 'TC-138, TC-178', '2/2',
 'The Design draws a heart on a disc for 「Favorite」 and the headphones only for 「Generated」; the build uses the headphones for both, in portrait and landscape. The hint also lacks the quotation marks around Favorite. The picture was compared at the wrap-up on TC-138\'s and TC-178\'s screenshots.',
 '[AIAgent][UI] AI Music Generator: empty 「Favorite」 tab shows the headphones picture and a hint without quotes',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Tap 「Favorite」 with no favorite song', 'Check the picture and the hint'],
 'The headphones picture of 「Generated」 is shown, and the hint reads 「Tap the heart to add it to Favorite!」', '顯示「Generated」的耳機圖，且提示文字缺少引號。',
 [('amg19_favorite_empty.jpg', 'TC-138-favorite', [[.33, .46, .67, .595], [.22, .64, .78, .672]])],
 'The heart picture is shown, and the hint has quotation marks around Favorite.', '應顯示愛心圖示，提示文字的 Favorite 應加引號。', 'Tap the heart to add it to "Favorite"!',
 [ds('Recent Task (My AI Music)', 'the Empty frame of Favorite', TASK)], None,
 '[AI Recommendation]\nTitle: No favorite music yet.\nBody: Tap the heart to add it to "Favorite"!')
add('20', '「Copy & Generate」 stays active in 「Manage」 and leaves it', 'Functional', 'S3', 'TC-148', '1/1',
 'A tap on it while songs are being selected drops the selection and opens the generator page. The play buttons also keep their normal look, although they no longer play (a tap ticks the song); the Design dims them.',
 '[AIAgent] AI Music Generator: 「Copy & Generate」 stays active in 「Manage」 and leaves the selection',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Tap 「Manage」', 'Tap 「Copy & Generate」 on a task', 'Check the page'],
 '「Copy & Generate」 stays on every task and opens the generator page; play is not dimmed either.', '選取狀態下「Copy & Generate」仍可點並跳到生成頁，播放鍵也未變暗。',
 [('amg20_manage.jpg', 'TC-148-1', [[.18, .208, .49, .246], [.02, .263, .13, .308]]), ('amg20_after_tap.jpg', 'TC-148-copy', FULL)],
 'While songs are being selected, 「Copy & Generate」 is hidden and the play buttons are dimmed.', '選取歌曲時應隱藏「Copy & Generate」，播放鍵變暗。', None,
 [ds('Recent Task (My AI Music)', 'the unselect frame of Generated', TASK)])
add('21', 'The sort icon disappears in 「Manage」 instead of being dimmed', 'UI', 'S4', 'TC-154', '1/1',
 'On 「Favorite」 only. Drawn dimmed in all three selecting frames of the Design. Its own card because the fix is not the one of 「Copy & Generate」.',
 '[AIAgent][UI] AI Music Generator: sort icon of 「Favorite」 disappears in 「Manage」 instead of being dimmed',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Tap the history icon', 'Tap 「Favorite」', 'Tap 「Manage」', 'Check the right end of the tabs'],
 'The sort icon is gone.', '排序圖示消失。',
 [('amg21_manage.jpg', 'TC-154-1', [[.87, .145, .98, .19]]), ('amg21_before.jpg', 'TC-154-0', [])],
 'The sort icon stays in place, dimmed.', '排序圖示應保留並呈現灰色停用狀態。', None,
 [ds('Recent Task (My AI Music)', 'the unselect frame of Favorite', TASK)])
add('22', 'In landscape each tag box shows only its first tag', 'Functional', 'S2', 'TC-171', '4/4',
 'Genre, Mood and Theme alike, on a page turned to landscape and on one opened in landscape. The one chip is stretched and cut off at the right, a swipe moves nothing: 35 of 36 Genre, 25 of 26 Mood and 23 of 24 Theme tags cannot be reached. Turning back to portrait shows them all. The phone was turned with adb (window rotation lock).',
 '[AIAgent] AI Music Generator: [Landscape] each tag box shows only its first tag, the rest are lost',
 ['Launch the APP', 'Tap 「AI Magic」', 'Tap the card 「AI Music Generator」', 'Turn the phone to landscape', 'Tap 「Genre」', 'Swipe the tag row to the left', 'Check the tags'],
 'Only 「Acoustic」 is shown, stretched and cut off; swiping does not show any other tag.', '只顯示「Acoustic」且被拉長截斷，滑動也看不到其他標籤。',
 [('amg22_genre_landscape.jpg', 'TC-171-Genre-1', [[.115, .595, .45, .69]]), ('amg22_theme_landscape.jpg', 'TC-171-Theme-2', [[.115, .595, .35, .69]]), ('amg22_genre_portrait.jpg', 'TC-171-port', [])],
 'The tags are one row that scrolls sideways, and every tag can be reached.', '標籤應排成一列並可橫向捲動，所有標籤都可選。', None,
 [ds('Landscape — AI Music Generator', 'the open tag box is one row that scrolls sideways', LAND)])
add('23', 'The bubble 「Start creating with Lyria 3」 does not close on a tap elsewhere', 'Functional', 'S4', 'TC-208 (Q-20)', '2/2',
 'On two fresh app data. Taps on an empty spot, the top bar and the 「Personal Library」 heading and a scroll leave it open over 「See All」; a tap on the bubble closes it, and it is not shown again once the page is left. The Design draws the bubble but not how it closes: the comparison is the generator page\'s own bubble, which closes on the first tap anywhere (TC-066).',
 '[AIAgent] Music (AI Music Generator): bubble 「Start creating with Lyria 3」 stays open on a tap elsewhere',
 ['Launch the APP after a fresh install', 'Open a project', 'Tap 「Audio」', 'Tap 「Music」', 'Tap an empty spot of the page', 'Check the bubble'],
 'The bubble stays open and covers 「See All」 until the bubble itself is tapped.', '提示泡泡不會關閉，持續遮住「See All」，直到點擊泡泡本身。',
 [('amg23_after_tap.jpg', 'TC-208-2', [[.46, .20, .94, .265]])],
 'A tap anywhere else on the page closes the bubble.', '點擊頁面其他位置時，泡泡應關閉。', None,
 [ds('Other new entry', 'the bubble at the AI Music Generator tab', OTHER), 'Basis: In-product — the generator page\'s bubble 「Your generated music is here!」 closes on a tap elsewhere'])

HEAD = open(B / 'generators/head.md', encoding='utf-8').read()
TAIL = open(B / 'generators/tail.md', encoding='utf-8').read()
if IMG.exists(): shutil.rmtree(IMG)
boxes, out = {}, [HEAD]
for n, a in enumerate(E, 1):
    num, title, cls, sev, rep, prob, qa, sd, steps, res, zh, imgs, exp, ezh, spec, notes, *rest = a
    log = rest[0] if rest else None; rec = rest[1] if len(rest) > 1 else None
    iid = f'ISS-AMG-{n:02d}'; slug = f'amg{n:02d}'; old = f'amg{num}'
    d = IMG / f'{n:02d}_{iid}'; d.mkdir(parents=True)
    cites = []
    for f, src, bx in imgs:
        name = '17.1.0_' + f.replace(old, slug, 1)
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '1600', str(RUN / f'screenshots/{src}.png'), '--out', str(d / name)], check=True, capture_output=True)
        boxes[name] = bx; cites.append('{%s}' % name)
    if log:
        name = '17.1.0_' + log.replace(old, slug, 1); txt = '\n'.join(LOGS[log]) + '\n'
        assert not re.search(r'Bearer|authorization|eyJ|token|key=', txt, re.I), name
        (d / name).write_text(txt, encoding='utf-8'); cites.append('{%s}' % name)
    s = '\n'.join(f'{i}. {x}' for i, x in enumerate(steps, 1))
    spec = f'\nSpec string: 「{spec}」' if spec else ''; rec = f'\n\n{rec}' if rec else ''
    out.append(f"""## {n}. {iid} — {title}  ·  Class: {cls}  ·  Severity: {sev}  ·  Owner: RD

**Report step:** {rep}  ·  **Reproduce:** {prob}  ·  **Verified on:** 17.1.0.2612211

> **QA note — not pasted into eBug.** {qa}

**Short Description:**

```
PDR-A 17.1.0 - {sd}
```

**Description:**

```
Repro Steps:
{s}

Result:
{res}
摘要：{zh}
{' '.join(cites)}

Expect Result:
{exp}
摘要：{ezh}{spec}{rec}

Note:
Device: Samsung SM-A5360 / Android 15
{chr(10).join(notes)}
<Claude Reviewed>
```

**Images:** `{STEM}_images/{n:02d}_{iid}/`

---
""")
out.append(TAIL)
MAP = {1: 'TC-001 TC-201 TC-205 TC-209 TC-213 TC-002 TC-003 TC-004 TC-005 TC-006 TC-184 TC-186', 2: 'TC-010 TC-187', 3: 'TC-189 TC-190 TC-194 TC-196 TC-199 O-21',
 4: 'TC-028', 5: 'TC-030', 6: 'TC-046 TC-061 TC-174', 7: 'O-9 O-15 O-18 O-22', 8: 'TC-062', 9: 'TC-064', 10: 'TC-065', 11: 'TC-163 TC-197 TC-180', 12: 'TC-137 O-1',
 13: 'TC-126 TC-140 TC-179 TC-134', 14: 'O-24 O-34', 15: 'TC-132', 16: 'TC-120 TC-138', 17: 'TC-138', 18: 'TC-148', 19: 'TC-154', 20: 'TC-171', 21: 'TC-208'}
rows = {r['ID']: r for r in csv.DictReader(open(RUN / 'results.csv', encoding='utf-8-sig'))}
obs = dict(re.findall(r'^## (O-\d+) · (\w+)', (RUN / 'observations.md').read_text(encoding='utf-8'), re.M))
became = collections.defaultdict(list)
for n, ids in MAP.items():
    for i in ids.split(): became[i].append(f'{n}. ISS-AMG-{n:02d}')
lines = []
for i, r in rows.items():
    if r['Result'] not in ('Fail', 'Blocked'): continue
    b = ', '.join(became[i]) or 'not raised'
    if r['Result'] == 'Blocked': b = f'blocked by {b}' if became[i] else 'not raised (not run: fixture, account or no such control)'
    assert became[i] or r['Disposition'] != 'defect', i
    lines.append(f"| {i} | {r['Result']} | {r['Disposition']} | {b} |")
for o, c in obs.items(): lines.append(f"| {o} | observation ({c}) | — | {', '.join(became[o]) or 'not raised'} |")
tally = collections.Counter(r['Result'] for r in rows.values())
disp = collections.Counter((r['Result'], r['Disposition']) for r in rows.values() if r['Result'] in ('Fail', 'Blocked'))
T = ', '.join(f'{tally[k]} {k}' for k in ('Pass', 'Fail', 'Blocked', 'Inconclusive') if tally[k])
C = f'{len(rows)} rows: {T}. ' + '; '.join(f'{k[0]} as {k[1]}: {v}' for k, v in sorted(disp.items())) + f'; {len(obs)} observations.'
out = [x.replace('@TALLY@', T).replace('@COUNTS@', C).replace('@MAP@', '\n'.join(lines)) for x in out]
print(C)
(B / f'{STEM}.md').write_text('\n'.join(out), encoding='utf-8')
(B / 'boxes.json').write_text(json.dumps(boxes, indent=1), encoding='utf-8')
print(len(E), 'entries;', len(boxes), 'images')
for n, a in enumerate(E, 1): print(n, a[1])
