#!/bin/bash
# Render queue, one build at a time, skips finished ones: nohup bash engine/t5render.sh id id ... &
cd "$(dirname "$0")/.."; export TS_TTS=eleven
for i in "$@"; do f=$(grep -o "file: '[^']*'" episodes/ep$i.js | cut -d"'" -f2)
 [ -s "output/$f.mp4" ] && [ "output/$f.mp4" -nt "episodes/$(grep -o "t5b[0-9]*\|k5[a-z0-9_]*" episodes/ep$i.js | head -1).js" ] && { echo "$i already done"; continue; }
 s=$(date +%s); node engine/build.mjs $i > build/log_$i.txt 2>&1 && echo "$i OK $(($(date +%s)-s))s" || echo "$i FAILED"; done
