## Not raised

| Finding | Why |
|---|---|
| TC-011: a tap on an empty area does not close the keyboard | The spec only says the keyboard can be closed without losing the text (R-016): a question for PM |
| TC-014, TC-027: a text over 5,000 characters is kept with a red limit message, not cut | Q-8: the build warns and disables Generate; the row's 「cut」 is an assumption |
| TC-029: the panel 「Upload up to 10 photos」 shows only after the first pick | The PM board draws the panel only with two photos picked; 「(0/10)」 is the row's own reading |
| TC-037: no ⓘ at the reference images | Q-19: as the Design draws it |
| TC-056: no message when the music is ready | Q-5: no frame draws one |
| TC-143, TC-144: 「Newest」 / 「Oldest」 go by the time of the heart | R-076 does not say which time |
| TC-183: the phone's full-screen keyboard hides the landscape Rename dialog | No landscape frame or spec line covers it |
| TC-185: no search in the landscape Music library | No landscape frame draws the entry |
| O-5, O-6: untranslated texts, a missing gap in Arabic | For the MUI rows (not in this phase) |
| O-10: Credit Details once opened without the current month | One time only, came back on reopening; as KP-070 |
| O-23: which side wins, description or settings | Q-25: the PM asks to record it only |
| O-26: deleting a song also deletes its file in the phone's Music folder | Q-14: whether that file counts as the user's saved copy is open |
| O-27: 「Generated」 opens scrolled to the top favorite | No spec covers the position |
| O-33: total time 00:00 in a project holding only a song | The editor does the same with any other audio file (checked at the wrap-up): not this feature |
| O-36: no credit mark on the entry buttons | PM draws it, the Design does not |

## Reconciliation against the report

@COUNTS@ 21 entries. One case can hold several defects and several cases one, so the numbers differ by design.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
@MAP@

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21 |

### Filing order

**1**, **3**, **10**, **8**, **12**, **13**, **20**, **2**, **4**, **6**, **7**, **9**, **11**, **14**, **15**, **18**, **5**, **16**, **17**, **19**, **21**. Nothing is filed until the review page's decisions come back.
