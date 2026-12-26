#!/bin/bash
# Wait for renders, check, make a review picture, upload, print the posts:  bash engine/t5batch.sh <review.jpg> <id>...
cd "$(dirname "$0")/.."; J=$1; shift
f() { grep -o "file: '[^']*'" episodes/ep$1.js | head -1 | cut -d"'" -f2; }
for i in "$@"; do n=0; until grep -q "^$i \(OK\|already\)" build/render_q.log && [ -s "output/$(f $i).mp4" ]; do grep -q "^$i FAILED" build/render_q.log && { echo "$i RENDER FAILED"; break; }; flock -n build/queue.lock true && [ $((n+=1)) -gt 3 ] && { echo "worker stopped before $i"; exit 1; }; sleep 10; done; done
bash ${STRIP:-engine/t5strip.sh} "$J" "$@" 2>&1 | tail -1
node engine/t5check.mjs "$@" | grep -v "^ok"; python3 engine/zup.py | grep -v " ok "; python3 engine/zcard.py "$@"
