#!/bin/bash
# Cloud sessions only: Claude cannot stop while scripts/check.sh fails.
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 2

# Nothing changed (a question, not a code task): don't spend a build on it.
[ -z "$(git status --porcelain)" ] && git diff --quiet origin/main...HEAD 2>/dev/null && exit 0

tries=/tmp/mandate-check.tries
if bash scripts/check.sh > /tmp/mandate-check.log 2>&1 < /dev/null; then
  rm -f "$tries"; exit 0
fi

# Still failing after three tries: let Claude stop and say so.
echo try >> "$tries"
if [ "$(wc -l < "$tries")" -gt 3 ]; then
  rm -f "$tries"
  echo '{"systemMessage": "scripts/check.sh is still failing after three tries"}'
  exit 0
fi

echo "scripts/check.sh failed:" >&2
tail -n 80 /tmp/mandate-check.log | tail -c 8000 >&2
echo "If a check is wrong or you can't reach something, don't work around it. Say what's blocking you." >&2
exit 2
