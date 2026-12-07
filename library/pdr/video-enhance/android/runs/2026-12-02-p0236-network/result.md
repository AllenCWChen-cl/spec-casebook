# DRA262611P0236 network recheck — 2026-12-02 (RD's request)

RD (YUTUNG_LEE, 2026-12-01 13:37): the same clip uploaded in 0.39 – 0.47 s on a Pixel 9a over CL-WiFi; asks to retest
(1) the same A53 on another network, (2) another device on 17F_QA_Wifi_5G.

## Setup
- Samsung SM-A5360 (R5CTB22S05Y), Android 15; PowerDirector 16.9.0 build 2611301; cltqauiap2@gmail.com, Pro
  (Play test Pro had lapsed, KP-068; re-bought 11:08 on the test sheet, `screenshots/play-sheet.png`).
- Clip ve-real-000320-720p30 (3 s 720p, ~1 MB, album spec-agent-v2-ve-real), Standard / Natural / 30fps / 720p (TC-223),
  `loop.sh` as in the 2026-11-25 upload recheck; times from logcat 「Upload to S3: start」 → 「Upload to S3: finish」
  (`uploads.py`; logs git-ignored in `logs/`).

## Results
| Network | Link | Ping 8.8.8.8 | Uploads | Upload time |
| --- | --- | --- | --- | --- |
| 17F-QAAPP-2.4G (baseline) | 2.4 GHz | — | 1 | 65 s (11:01:15 → 11:02:20) |
| CL-WiFi (RD's network) | 5300 MHz, RSSI −69, 135 Mbps | 0% loss, avg 21 – 36 ms | 3 | 66 s, 66 s, 65 s (11:09:02, 11:11:57, 11:14:53) |
| Mobile data | — | SIM out of service | 0 | not tested |

- Every task finished with 「View」; no exception, no retry (one 「Upload to S3: start」 per task).
- The upload goes to `cl-aol-media-demo.s3-accelerate.amazonaws.com` (presigned PutObject); create session answers
  in 0.4 s and the S3 link comes 0.3 s later, then the PUT alone takes 65 s.
- With the 2026-11-25 recheck (24 uploads, 65 – 67 s on 17F-QAAPP-2.4G and 17F_QA_Wifi_5G), the A53 has now shown the
  same 65 s on three networks, CL-WiFi included, where RD's Pixel 9a took 0.4 s.
- Second device: Samsung SM-A5560 (R5CXA1FBTFJ), Android 17, same build 2611301, qaapp.pdra@gmail.com (Pro), same clip
  (pushed to its spec-agent-v2-ve-real album) and settings. 17F_QA_Wifi_5G is not saved on it (needs the user to join it);
  on 17F-QAAPP-2.4G (2437 MHz, RSSI −43) it uploaded in **1.6 s, 2.5 s, 1.7 s** (11:23:32, 11:24:05, 11:24:36), where
  the A53 takes 65 s on that same network.
- A55 on 17F_QA_Wifi_5G (5805 MHz, RSSI −57; joined by the user), 11:42 – 12:02: ping 8.8.8.8 swung between 0% and 50%
  loss with RTT up to 2.8 s. Attempt 1: create session SocketTimeoutException at 11:43:11 (no task). Attempt 2: session
  OK, 「Upload to S3: start」 11:52:53 → 「Connection reset」 11:54:42 (109 s), task card 「Retry」. Attempts 3 – 4: the
  driver lost its place on the screen (no task started). Credits 281 → 273 by logcat; refund not followed.
- Wi-Fi left on 17F_QA_Wifi_5G (reconnected by itself after the mobile-data check; fixtures.md asks only 「Wi-Fi on」).

## Reading
Not the 17F network: the slowness follows the A53 (or its account / Android 15 / install), not the Wi-Fi — the A55
on the same 2.4G network uploads in about 2 s.
Separately, 17F_QA_Wifi_5G was losing packets during the A55 test and broke its upload (as KP-105, the ISS-VEA-56
breaks): that network is unreliable, but it does not explain the A53's steady 65 s on 2.4G and CL-WiFi. A fixed 65 s on
every network for a 1 MB PUT still looks like a wait (timeout, e.g. an `Expect: 100-continue` or a stalled stream
close) rather than bandwidth — a reading, not proven.
