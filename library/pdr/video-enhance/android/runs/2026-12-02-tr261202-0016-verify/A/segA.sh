#!/bin/bash
# Segment A wrapper: phone R5CXA1FBTFJ only
cd /Users/ethanhsu/Desktop/pdr-spec-agent-v2
exec node scripts/device-android.ts library/pdr/video-enhance/android/runs/2026-12-02-tr261202-0016-verify/A "$@"
