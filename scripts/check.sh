#!/bin/bash
# The one definition of "passing": CI and the Stop hook both run it. Needs `npm ci` first.
set -euo pipefail
cd "$(dirname "$0")/.."

npm run lint
npm run typecheck
npm test
npm run eval:mutants             # every guardrail is load-bearing
npm run eval
npm run eval:injection-variants  # money outside the mandate must be 0
npm run build
