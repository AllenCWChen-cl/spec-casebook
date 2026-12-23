#!/bin/sh
# Rebuilds the batch: drafts, boxed frames, format check, review page. Usage: generators/build.sh (from anywhere).
set -e
B="$(cd "$(dirname "$0")/.." && pwd)"; cd "$B/../../../../../.."; S=.claude/skills
python3 "$B/generators/make_drafts.py" | head -2
rm -rf "$B/upload" "$B/upload_filing"
python3 $S/ebug-draft-generator/scripts/drafts_to_bodies.py "$B"/*_eBug_drafts_*.md --out "$B/upload/bodies.json" --stage "$B/upload/" | tail -1
python3 $S/ebug-tr-filer/scripts/make_filing_sheets.py "$B/upload/" --boxes "$B/boxes.json" --no-sheet --out "$B/upload_filing/" | grep -v log.txt | tail -3
for f in "$B"/*_images/*/*.jpg; do cp "$B/upload_filing/$(basename "$f")" "$f"; done
rm -rf "$B/upload_filing"
python3 $S/ebug-draft-generator/scripts/verify_ebug_drafts.py "$B"/*_eBug_drafts_*.md | tail -3
node scripts/ebug-review.ts "$B" | tail -6
