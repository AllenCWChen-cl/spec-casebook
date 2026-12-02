#!/usr/bin/env python3
"""Evidence for the R5 batch (Video Enhance Android, 16.9.0 build 2611301): red-boxed JPEGs and log excerpts from the R5
run (runs/2026-12-01-r5-full/) into the batch's images folder. Nothing is drawn but red boxes (boxes.json lists them).
Run from the repo root: python3 library/pdr/video-enhance/android/ebugs/2026-12-01-r5/generators/images.py
"""
import json, os, re
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
RUN = f"{ROOT}/runs/2026-12-01-r5-full"
BATCH = f"{ROOT}/ebugs/2026-12-01-r5"
IMG = f"{BATCH}/20261202_eBug_drafts_Video-Enhance-R5_16.9.0_images"
BOXES = json.load(open(f"{BATCH}/boxes.json"))


def boxed(src, sub, dst):
    os.makedirs(f"{IMG}/{sub}", exist_ok=True)
    im = Image.open(f"{RUN}/{src}").convert("RGB")
    w, h = im.size
    d = ImageDraw.Draw(im)
    for b in BOXES[dst]:
        d.rectangle((b[0] * w, b[1] * h, b[2] * w, b[3] * h), outline=(255, 0, 0), width=8)
    im.save(f"{IMG}/{sub}/{dst}", "JPEG", quality=82)
    print(sub, dst, im.size)


SECRET = re.compile(r"bearer|authorization|token|x-amz|signature|password|https?://\S+\?", re.I)


def excerpt(src, sub, dst, start, end, pattern, header):
    os.makedirs(f"{IMG}/{sub}", exist_ok=True)
    keep = [header]
    for line in open(f"{RUN}/{src}", encoding="utf-8", errors="replace"):
        parts = line.split(" ", 2)
        if len(parts) < 2 or not (start <= parts[1] < end):
            continue
        if re.search(pattern, line) and not SECRET.search(line):
            keep.append(line.rstrip()[:240])
    open(f"{IMG}/{sub}/{dst}", "w").write("\n".join(keep) + "\n")
    print(sub, dst, len(keep) - 1, "lines")


# ISS-VEA-63: the offline toast cut at two lines (TC-100)
boxed("screenshots/TC-100-tap1-1.png", "01_ISS-VEA-63", "16.9.0_vea63_offline_toast_cut.jpg")
excerpt("logs/R5-d-20261201-202001/logcat-live.txt", "01_ISS-VEA-63", "16.9.0_vea63_offline_toast_log.txt",
        "20:18:30", "20:18:45", r"Toast",
        "# PowerDirector 16.9.0.2611301, SM-A5360 / Android 15. Wi-Fi off; 「Enhance」 tapped 20:18:35 and 20:18:42: one "
        "toast each, nothing uploaded or charged.")
# ISS-VEA-64 (Q-34): the strip still empty after the panel opens from Add Media, full at once from the editor
boxed("screenshots/TC-372-rec-2.2s.png", "02_ISS-VEA-64", "16.9.0_vea64_strip_empty_from_ai_magic.jpg")
boxed("screenshots/TC-373-rec-2.75s.png", "02_ISS-VEA-64", "16.9.0_vea64_strip_full_from_editor.jpg")
# ISS-VEA-65: the Recent task page that opens after Enhance has only ⌂ (top left), which goes to the Launcher
boxed("screenshots/TC-267-first.png", "03_ISS-VEA-65", "16.9.0_vea65_recent_after_enhance.jpg")
boxed("screenshots/TC-141-s1.png", "03_ISS-VEA-65", "16.9.0_vea65_launcher_after_tap.jpg")
excerpt("logs/R5-f-20261201-221035/logcat-live.txt", "03_ISS-VEA-65", "16.9.0_vea65_top_left_log.txt",
        "21:49:50", "21:49:53", r"onBackInvoked|Project2Activity: (GDPR|Account)|WindowStopped on .*Project2Activity",
        "# PowerDirector 16.9.0.2611301, SM-A5360 / Android 15. Top-left button of the Recent task page that opened after "
        "Enhance, tapped 21:49:51: the page closes and the Launcher (Project2Activity) opens; the panel is gone.")
