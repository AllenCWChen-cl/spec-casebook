# DRA262611P0236 network recheck — 2026-12-02 (REQ-059)

RD (YUTUNG_LEE, 2026-12-01, NeedMoreInfo): the same clip uploaded in 0.39 – 0.47 s on a Pixel 9a on CL-WiFi; asked for
the A53 on another network and another device on 17F_QA_Wifi_5G. The user asked for the Samsung (A55) on a different
Wi-Fi.

## Setup
- Samsung SM-A5560 (Galaxy A55, R5CXA1FBTFJ), PowerDirector 16.9.0 build 2611301, Stage server (`[AID]Stage_Server`),
  app language 繁體中文.
- Clip: album spec-agent-v2-ve, the 00:03 720p 30 fps synthetic clip (ve-000300 / ve-000320, 0.43 – 0.47 MB; the real
  1.02 MB `ve-real-000320-720p30` is not on this phone or computer). Standard, Natural, 30 fps, 720p (4 credits each).
- Upload time from logcat: 「Upload to S3: start」 → 「Upload to S3: finish」 (each preceded by 「upload response code->200」).
  Logs and screenshots: `logs/`, `screenshots/` (git-ignored).

## Results
| Network | Link | Case | Start | Finish | Upload |
| --- | --- | --- | --- | --- | --- |
| 17F-QAAPP-2.4G | 2437 MHz, RSSI −38, 0% ping loss | A55-24G-1 | 11:02:29.178 | 11:02:31.599 | 2.4 s |
| 17F-QAAPP-2.4G | | A55-24G-2 | 11:03:19.481 | 11:03:21.640 | 2.2 s |
| 17F-QAAPP-2.4G | | A55-24G-3 | 11:03:42.181 | 11:03:52.841 | 10.7 s |
| CL-WiFi | 5 GHz, RSSI −67, 0% ping loss | A55-CL-1 | 11:05:08.647 | 11:05:09.140 | 0.5 s |
| CL-WiFi | | A55-CL-2 | 11:05:31.305 | 11:05:31.720 | 0.4 s |
| CL-WiFi | | A55-CL-3 | 11:05:54.340 | 11:05:54.694 | 0.4 s |

No exception, no retry; every upload one start and one 200.

## Reading
- No 65 s wait on the A55 on either network today. CL-WiFi matches RD's Pixel (0.4 s). 17F-QAAPP-2.4G is slower and
  uneven (2 – 11 s) but nowhere near a minute.
- Earlier on the A53 (R5CTB22S05Y): 65 – 67 s on both 17F-QAAPP-2.4G and 17F_QA_Wifi_5G (2026-11-25, build 2611231,
  `2026-11-25-r3-upload-recheck/`), 65 s on 17F_QA_Wifi_5G when filed (2611181). So the A55 on 17F-QAAPP-2.4G today is
  fast where the A53 on the same network was not a week ago: either the phone (A53) or something that changed since
  (build 2611301, server side). Not settled by this run: the A53 was not connected, and 17F_QA_Wifi_5G is not saved on
  the A55 (its password was not entered).
- Next check that would settle it: the A53 on 2611301, one upload on 17F-QAAPP-2.4G and one on CL-WiFi.
- Wi-Fi left on 17F-QAAPP-2.4G, as found.
