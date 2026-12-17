# Credits

## KF-001 Billed seconds are the ceiling of the video track's own length
- kind: fact · platform: android · use: analysis, run · tags: credits, price, duration
- source: Video Enhance Android run 2026-11-10-r1-full O-5, O-7, O-8, O-19; P0076 check 2026-11-11; Video Enhance Android run 2026-11-18-r2-full O-9, O-14, O-30; Video Enhance Android run 2026-11-24-r3-full R3 TC-269, TC-270; corrected by Video Enhance Android run 2026-11-26-r4-full O-4, O-10, O-26 · verified: 16.9.0 build 2611251 (2026-11-26)

The price is rate × the video track's media length (mdhd) rounded up to whole seconds; the MP4 edit list that trims
encoder padding is ignored. ffmpeg / x264 files with B-frames carry ~33 ms of padding (track 1,033 ms for a file that
plays 1.000 s), so an exact 1.000 s one bills 2 s; a 1.000 s file without padding (`-bf 0`, audio or not) bills 1, and
a phone-camera video has none (track = movie length). MediaStore's duration is the longest track (AAC adds ~21 ms), not
what the app bills. Since 2611251 (P0075 fix) 「Selected Length」 rounds up like billing (10.03 s reads 「00:11」, 3.2 s
「00:04」, a padded 00:30 Timeline clip 「00:31」 and bills 31), while the Preview total still truncates (150.055 s:
「02:31」 vs 「00:00/02:30」); up to 2611231 it truncated. Recent task cards round up the same way. Price rows quote the
video track length (`mp4box`-style read of mdhd, or a padding-free fixture), never ffprobe's.

## KF-002 A charge is stamped at create session
- kind: fact · platform: android · use: run · tags: credits, ledger, logs
- source: Video Enhance Android run 2026-11-10-r1-full O-13, O-17; Video Enhance Android run 2026-11-26-r4-full O-22; corrected by Video Enhance Android run 2026-12-01-r5-full O-10, O-24 (inbox I-041) · verified: 16.9.0 build 2611301 (2026-12-01)

The Credit Details row 「Video Enhancer」 −N is the logcat 「create session response code->200」 call. Up to 2611251 it
came at the Enhance tap; on 2611301 it comes after the local transcode (20:58:52.9 for a 20:58:06 tap, 43 s for 01:30
1080p; about 3 s for a short clip), and a task waiting behind a left upload is charged only when that upload ends
(KF-010). The ledger shows minutes only: match rows to the create-session minute, not the tap. (PM says credits are
taken when the upload reaches the server: that gap is the table's Q-2, not settled here.)

## KF-003 A task that never uploaded is refunded hours later
- kind: quirk · platform: android · use: run · tags: credits, refund, failure
- source: Video Enhance Android run 2026-11-10-r1-full O-11, O-29 and the wrap-up recheck; Video Enhance Android run 2026-11-18-r2-full O-15, O-23; Video Enhance Android run 2026-11-24-r3-full O-8, O-10, O-16; Video Enhance Android run 2026-11-26-r4-full O-15, O-23, O-25; Video Enhance Android run 2026-12-01-r5-full O-12, O-17, O-23; TR261208-0047 verify on SM-A5360 Segment B (inbox I-114) · verified: 17.0.0 build 2612081 (2026-12-09)

Two 30-credit tasks left during the upload (「Leave」 18:38, Home 18:44) stayed charged with 「Retry」 cards, then got
「Generation failed, credits returned +30」 at 21:40 and 22:00 with no app call around them: the server refunds such
tasks about 3 h later. R2 saw the same for a Leave (3 h 9 min) and for tasks whose upload failed with HTTP 400 or 401
(3 h 19 min, 3 h 36 min); R3 (2611231) for S3 upload errors (「unexpected end of stream」, 「Broken pipe」), a Leave and an
apply-effect 401: 3 h 7 min – 3 h 39 min after the charge; R4 (2611251) for a Leave during a 52-min upload (−180,
3 h 2 min) and a task left waiting behind it (−4, 3 h 4 min). Only a task that reached the server and ended `applyEffect
status: Error` was refunded at once. R5 (2611301): left tasks charged ~21:0x and 21:25 got +180 at 00:00:00 and +4 at
00:40:00 (about 3 h later, on a whole minute), although their 「Error」 card's 「View Details」 already said 「Credits have been
refunded.」. Read the ledger again at the end of the run before calling a refund missing.
On 2612081 a Wi-Fi loss before create session (during the local conversion) ends in 「Error」 / 「View Details」 with no
charge; one at 「Upload to S3: start」 ends the same way with the charge kept until the server refund.

## KF-012 The panel's credit pill opens My Credits
- kind: howto · platform: android · use: run · tags: credits, buy-more, panel
- source: Video Enhance Android run 2026-11-18-r2-full O-13 · verified: 16.9.0 build 2611091 (2026-11-18)

Tapping the credit pill on the Video Enhance panel opens My Credits with the full balance, so 「Buy More」 is reachable
without draining the balance first.
