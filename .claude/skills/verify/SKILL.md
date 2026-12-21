---
name: verify
description: Run Mandate the way a shopper would and check a change works. Use after changes to the server, agent, guardrails or web UI, before opening a PR.
---

1. `bash scripts/check.sh`. Fix failures before going on.
2. `npm run dev` (demo mode, no keys): UI on :5173, API on :8787.
3. In the UI: draft a mandate, sign it, ask for something inside the limit and approve it; then ask for something over the limit and confirm it is refused. Screenshot both.
4. Never run the real-model commands listed in AGENTS.md unless asked.
