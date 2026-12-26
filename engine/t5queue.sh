#!/bin/bash
# One render worker. Add work with: bash engine/t5queue.sh add <id>...   Starts itself if not running (lock file, no process-name matching).
cd "$(dirname "$0")/.."; Q=build/queue.txt; touch $Q
if [ "$1" = add ]; then shift; printf '%s\n' "$@" >> $Q; setsid nohup bash engine/t5queue.sh work >> build/render_q.log 2>&1 < /dev/null & exit; fi
exec 9> build/queue.lock; flock -n 9 || exit 0
while i=$(head -1 $Q); [ -n "$i" ]; do sed -i 1d $Q; bash engine/t5render.sh "$i" 9>&-; done; echo "queue empty $(date -u +%H:%M)"
