# Reviewer decisions (user, 2026-12-03, pasted from the review page)
Account: WILLY_WU · Source tag: AIAgent · TRCode: TR261202-0071 · Method: API

File (1, severity / belong / type as proposed): F-11.

Hold (19): F-1, F-2, F-3, F-4, F-5, F-6, F-7, F-8, F-9, F-10, F-12, F-13, F-14, F-15, F-16, F-17, F-18, F-19, F-20.

Reviewer notes (rulings; the table rows that expect otherwise are updated in the next draft):
- F-1 「本來就這樣設計」: the picker has no Stock tab by design.
- F-2 「選圖上限設定成畫框上限」: the import limit is the canvas's frame count, not 20.
- F-3 「可以保留」: the Canvas may keep its top 「‹」.
- F-4 「設計就是這樣」: Background and Layers close by ⌄ with no ✕ / ✓, by design.
- F-5 「打開樣式面板後再點一次text就可以修改了」: a placed text is edited by tapping it again once the style sheet is open; not a bug.
- F-6 「鎖住之後不能delete是正常的, 鎖住的可以正常duplicate」: a locked frame or image cannot be deleted (expected); Duplicate works on locked items.
- F-7 「滴管可以正常運作」: the eyedropper works (the reviewer could not reproduce the fixed pin).
- F-8 「點↔按鈕有顯示」: 「Page n / N」 shows once ↔ (a page) is tapped; accepted.
- F-9 「排序提示在移動到指定位置後就會顯示」: the reorder hint shows after the page reaches its new place; accepted.
- F-10 「System Back會關閉dialog」: system Back closes 「Discard changes?」 (R2-b's one miss not reproduced).
- F-12 「不用跳，有顯示IAP代表沒有存成功」: no 「Paid style applied」 needed; the IAP itself means nothing was saved.
- F-13 「預期行為」: a Free user's tap on a PRO frame / texture opening the IAP is expected.
- F-14 「有正常還原」: restore works as intended.
- F-15 「這兩個是分別存的 不干涉彼此」: Edit Room and Swipe Collage keep separate restore records that do not affect each other.
- F-16 「設計就是如此」: the Launcher tile and hero banner are intended entries.
- F-17 「正常設計」: page backgrounds as photo slots are intended.
- F-18 「正常設計」: an unedited Canvas leaves on ✕ without asking (Q-17 settled).
- F-19 「正常設計」: sheet ✕ behaviour as is (Q-5 settled).
- F-20 「正常設計」: Removal 2 and Advanced Enhance 6 credits in Swipe Collage are intended (Q-27 settled).

## Copy decisions (as pasted)

| # | ISS | Sev | Belong | Type | Action | Short Description | Note |
|---|---|---|---|---|---|---|---|
| F-1 | ISS-SWC2-01 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Photo picker has no 「Stock」 tab, so no stock photo can be added | 本來就這樣設計 |
| F-2 | ISS-SWC2-02 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Photo picker allows more than 20 photos (21 of 24 selected) | 選圖上限設定成畫框上限 |
| F-3 | ISS-SWC2-03 | 3 | RD | UI | hold | PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Canvas keeps a top 「‹」 beside the new ✕ ↶ ↷ ✓ row | 可以保留 |
| F-4 | ISS-SWC2-04 | 3 | RD | UI | hold | PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Background and Layers sheets have no ✕ / ✓ like the other sheets | 設計就是這樣 |
| F-5 | ISS-SWC2-05 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: A placed text cannot be reopened to change its words | 打開樣式面板後再點一次text就可以修改了 |
| F-6 | ISS-SWC2-06 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Locked frame and image disable Delete and show no locked label | 鎖住之後不能delete是正常的, 鎖住的可以正常duplicate |
| F-7 | ISS-SWC2-07 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Background eyedropper pin cannot be moved to pick a photo's colour | 滴管可以正常運作 |
| F-8 | ISS-SWC2-08 | 3 | RD | UI | hold | PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Pages selects no page and shows no 「Page n / N」 on entry | 點↔按鈕有顯示 |
| F-9 | ISS-SWC2-09 | 3 | RD | UI | hold | PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Pages move button selects on a tap; no reorder hint while dragging | 排序提示在移動到指定位置後就會顯示 |
| F-10 | ISS-SWC2-10 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: System Back does not close 「Discard changes?」 on the Canvas | System Back會關閉dialog |
| F-11 | ISS-SWC2-11 | 3 | RD | UI | file | PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Template Preview of a PRO template shows no 「PRO」 icon |  |
| F-12 | ISS-SWC2-12 | 3 | RD | UI | hold | PHD-A 20.19.5 - [AIAgent][UI] Swipe_Collage: Export with a PRO template shows the IAP without 「Paid style applied」 | 不用跳，有顯示IAP代表沒有存成功 |
| F-13 | ISS-SWC2-13 | 2 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Free user cannot apply a PRO frame or texture: the tap opens the IAP | 預期行為 |
| F-14 | ISS-SWC2-14 | 2 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: After a kill, Continue editing restores an older state; recent edits are lost | 有正常還原 |
| F-15 | ISS-SWC2-15 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Both the Edit Room edit and an older Swipe Collage edit are offered for restore | 這兩個是分別存的 不干涉彼此 |
| F-16 | ISS-SWC2-16 | 3 | PM | UX | hold | PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: Launcher tile and hero banner open it; the spec has no Launcher entry | 設計就是如此 |
| F-17 | ISS-SWC2-17 | 3 | PM | UX | hold | PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: Page backgrounds act as photo slots: photos fill them and hide Background | 正常設計 |
| F-18 | ISS-SWC2-18 | 3 | PM | UX | hold | PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: ✕ on an unedited Canvas leaves without asking (Q-17) | 正常設計 |
| F-19 | ISS-SWC2-19 | 3 | PM | UX | hold | PHD-A 20.19.5 - [AIAgent][UX] Swipe_Collage: Sheet ✕ discards on Ratio, Sticker, Text Bubble; Background keeps (Q-5) | 正常設計 |
| F-20 | ISS-SWC2-20 | 3 | PM | Functional | hold | PHD-A 20.19.5 - [AIAgent] Swipe_Collage: Removal (2) and Advanced Enhance (6) charge credits in Swipe Collage (Q-27) | 正常設計 |
