#!/usr/bin/env bash
# PreToolUse hook (approval gates G2 publish, G3 store, G4 email): forces Claude Code to ask Alep before any
# posting, store, email or sharing tool runs, and logs the request. Runs only where repo hooks run
# (Claude Code on a computer or Remote Control); cloud project threads rely on agent tool scoping and asking.
input=$(cat)
tool=$(printf '%s' "$input" | python3 -c 'import sys,json; print(json.load(sys.stdin).get("tool_name",""))' 2>/dev/null)
mkdir -p "$CLAUDE_PROJECT_DIR/kb"
printf '%s · gate request · %s\n' "$(date -u +%Y-%m-%dT%H:%MZ)" "$tool" >> "$CLAUDE_PROJECT_DIR/kb/approvals-requests.log"
cat <<JSON
{"hookSpecificOutput":{"hookEventName":"PreToolUse","permissionDecision":"ask","permissionDecisionReason":"Titik Sejarah approval gate: $tool publishes, sells, sends or shares. Alep must approve this exact action."}}
JSON
