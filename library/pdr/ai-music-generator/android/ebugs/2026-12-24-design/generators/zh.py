# Traditional Chinese reading copy of each entry (review page only, never filed). Result and Expect reuse the 摘要 lines.
GEN=['開啟 App','點「AI Magic」','點「AI Music Generator」卡片']
HIS=GEN+['點右上角的歷史紀錄圖示']
P='在文字框輸入「Blend musical elements from different cultures to create a unique fusion.」'
RUN=GEN+[P,'點「Generate Song」','點「Go to My AI Music」']
MAN=HIS+['點「Manage」']
FAIL=GEN+['在文字框輸入「Make the song "Let It Go" from the Disney film Frozen, with exactly the same melody and the same original words」','點「Generate Song」','關閉錯誤對話框','點右上角的歷史紀錄圖示','等到任務顯示「- Failed」']
MUS=['開啟 App','開啟一個專案','點「Audio」','點「Music」']
LOG='沒有附 log：這張只談外觀，而且這次的 app log 沒有失敗任務的紀錄。格式檢查會要求附 log，是因為步驟會產生失敗的歌曲。'
OLD='舊單 DRA252508-0146（15.2.1，Chromebook，QA Propose Won’t Fix，未記錄原因）曾提到 Music 分頁的字型與大小不一致。'
# 標題, 判斷依據, 步驟, QA 註記
ZH=[
('唯一的任務還在生成時，「Manage」不見了','直向設計稿在生成中仍顯示藍色的「Manage」。可能和 DRA262612P0269 同一個原因，請優先看。',
 ['開啟 App','用「My AI Music」裡沒有任何歌曲的帳號登入']+GEN[1:]+[P,'點「Generate Song」','點「Go to My AI Music」','在歌曲生成中查看頁面右上角'],
 'DRA262612P0269（NeedCodeReview）講的是空白頁，「Manage」應該變暗；這張是清單裡已有生成中的任務。app 似乎只計算已完成的任務，所以帶有該修正的 build 出來後要再測一次。清單裡同時有已完成的任務時，「Manage」會正常顯示。橫向設計稿在生成中把它畫成變暗（Q-13，暫以直向為準），但沒有任何一張稿是拿掉它。'),
('橫向時，語言選單蓋住自己的欄位和「Generate Song」','橫向設計稿的選單往上展開；直向的 app 正常，只有橫向有問題。',
 GEN+['開啟「Vocal」','把手機轉成橫向','往上滑到「Settings」','點「Language」的欄位','查看選單展開的位置'],
 '橫向設計稿高 816 pt，手機只顯示其中一部分，欄位上方空間較少；但目前完全看不到開啟中的欄位。語言的排列順序不在這張單的範圍內。'),
('失敗歌曲的警示圖示是紅色，不是灰藍色','兩張失敗任務的設計稿都畫成灰藍色。',FAIL+['查看每首歌左側的圖示'],'直向和橫向都有。'+LOG),
('「Select All」、「Deselect All」、「Cancel」比設計稿細','七個選取畫面都一樣，是同一條操作列。',MAN+['查看「Select All」與「Cancel」'],
 '「Favorite」、「Generated」和橫向都有。字重取自 app 自己的畫面資料，並換算成 Android 對應字重（Semibold 600 對應 Roboto Medium 500，KP-066）。'),
('「Select All」與「Cancel」之間少了分隔線','七個選取畫面都一樣，是同一條操作列。',MAN+['查看「Select All」與「Cancel」之間'],
 '和上一張是同一條操作列。分成兩張，是因為一個是文字樣式，一個是缺少元件；如果 RD 會一次改完，可以合併。'),
('勾選框的藍色不同，還多了白框','五個畫面都一樣。',MAN+['點一首歌','查看它的勾選框'],'「Favorite」、「Generated」和橫向都有。'),
('停用中的垃圾桶圖示幾乎看不見','同一列的分享圖示是對的，只有垃圾桶太暗。',MAN+['不選任何歌曲，查看垃圾桶圖示'],'「Generated」與「Favorite」都有。分享圖示正常，所以不是螢幕亮度的問題。'),
('「- Generating...」和「- Failed」跟日期一樣粗','設計稿只有日期是粗的。生成中與失敗的任務、直向與橫向都有。',RUN+['查看顯示日期與狀態的那一行'],'app 把日期和狀態當成同一段文字顯示。'),
('「View Details」比設計稿粗','只是文字樣式的小差異。',FAIL+['查看「View Details」'],'每首失敗的歌都一樣，直向和橫向都有。'+LOG),
('生成中歌曲的播放鍵幾乎看不見','同一列的其他圖示亮度是對的。',RUN+['查看生成中歌曲的播放鍵'],'同一列的愛心、加入、⋮ 圖示變暗的程度都正確。'),
('波形的紫色比設計稿深','只有顏色不同。',HIS+['點一首歌的播放鍵','查看波形'],'播放線該停在哪裡是要問 Design 的問題，不在這張單的範圍內。'),
('Favorite 空狀態的內容位置偏低','和 DRA262612P0270 同一頁，但是另一個問題。',HIS+['在沒有收藏歌曲時點「Favorite」','查看圖片與文字的位置'],
 'app 似乎是在分頁下方的區域內置中。這頁的圖片錯誤和缺少引號屬於 DRA262612P0270，不在這張單的範圍內。'),
('對話框和彈出選單背後的頁面太暗','四種彈出畫面都用同樣的暗度。',HIS+['點一首歌的 ⋮','查看選單背後的頁面'],
 '「Generated」與「Favorite」的 ⋮ 選單、「Sort By」和生成頁的「Generating...」對話框都有（對話框約 88% 黑）。對話框出現時，螢幕最上方那一條變暗較少，會看到一道邊界。'),
('點數外框沒有漸層','14 個生成頁畫面都有；app 自己的 AI Magic 頁已經有漸層。',GEN+['查看右上角點數的外框'],'直向和橫向都有。'),
('「Vocal」關閉時，開關的圓鈕看起來像停用','八個畫面都有；開啟時圓鈕是白色。',GEN+['在「Vocal」關閉時查看開關'],'直向和橫向都有。開關功能正常。'),
('選單的方角凸出圓角外框','兩個選單都有。',GEN+['開啟「Vocal」','點「Vocal Gender」的欄位','查看選單的角落'],'「Language」選單也一樣。橫向時兩輪複查看法不一致，所以這張只主張直向。'),
('「Personal Library」標題比設計稿大也比較粗','這是共用的 Music 頁：如果設計稿沒有要改這一頁的樣式，就不要開。',MUS+['查看「Personal Library」標題'],'這個樣式可能在這個功能之前就有了。'+OLD),
('Music 頁未選取的分頁是中性灰，不是藍灰色','這是共用的 Music 頁：如果設計稿沒有要改這一頁的樣式，就不要開。',MUS+['查看沒有選取的分頁'],'「Meta」也一樣，可能在這個功能之前就有了。紫色的「Pro」標籤是要問 Design 的問題，不在這張單的範圍內。'+OLD),
]
def block(n,steps,rz,ez):
    t,w,s,q=ZH[n-1]; assert len(s)==len(steps),(n,len(s),len(steps))
    L=[f'**標題：** {t}','',f'**判斷依據：** {w}','','**重現步驟：**']+[f'{i}. {x}  ' for i,x in enumerate(s,1)]+['',f'**結果：** {rz}','',f'**預期結果：** {ez}','',f'**QA 註記：** {q}']
    return '**中文（閱讀用，不貼入 eBug）：**\n\n'+'\n'.join(('> '+x) if x else '>' for x in L)
