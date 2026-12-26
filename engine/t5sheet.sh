#!/bin/bash
# Layout check without paid voice: bash engine/t5sheet.sh <outdir> <id>...  -> one contact sheet per episode (frame at the end of every line)
O=$1; shift; mkdir -p "$O"; cd "$(dirname "$0")/.."
one(){ find build/stills -name "ep$2_*.jpg" -delete; TS_TTS=${TTS:-silent} node engine/build.mjs $2 --stills lines --lint 2>&1 | grep -E "LINT|Error|error" | grep -v 'covered by "a drawing"' | sed "s/^/$2 /"
 ffmpeg -loglevel error -y -pattern_type glob -i "build/stills/ep$2_*.jpg" -vf "scale=${W:-360}:-1,tile=${T:-9x3}:padding=6" -frames:v 1 $1/sh_$2.jpg; }
export -f one; printf '%s\n' "$@" | xargs -P 3 -I{} bash -c "one $O {}"
