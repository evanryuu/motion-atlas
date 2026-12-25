#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
node tools/clips.cjs list | xargs -P 3 -n1 bash -c 'node tools/clips.cjs "$0" | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s:v 720x1000 -r 15 -i - -vf scale=540:750 -an -c:v libx264 -pix_fmt yuv420p -threads 2 -crf 23 -preset medium -g 30 -movflags +faststart public/media/"$0".mp4'
for f in public/media/*.mp4; do ffmpeg -loglevel error -y -ss 2.3 -i "$f" -frames:v 1 -vf "crop=480:420:30:125,scale=320:280" -q:v 5 "${f%.mp4}.jpg"; done
