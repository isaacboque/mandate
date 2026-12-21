# Review rules

Review with fresh context: the diff and this file, not the author's reasoning.

## Report as important
- Wrong behaviour, data loss, or a security hole, with the input that triggers it.
- Any path where money moves without a person's approval or a re-check at execution, or money held as a float.
- Catalog text reaching a system prompt, or a new agent tool that signs, amends, approves or pays.
- A test or check removed, skipped or loosened to make the change pass.
- Changes to `.claude/`, `.github/`, `scripts/check.sh` or this file: they decide what passes.

## Nits
At most five. Skip anything lint or typecheck already enforces.

## Output
The reviewer finds, the PR author fixes. Say "no important findings" when that is the case.
