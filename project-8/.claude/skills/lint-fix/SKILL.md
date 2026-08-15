---
name: lint-fix
description: >-
  Runs a lint sweep, drafts safe fixes in an isolated worktree, has a
  reviewer grade the diff, and opens a PR only on PASS.
---

# Lint sweep

1. Read progress.md first — don't redo what's marked "Done".
2. Run `npx eslint src/` and collect issues.
3. For each fixable issue, create an isolated worktree on branch `claude/lint-<date>`.
4. Draft the smallest fix. Do not bundle unrelated changes.
5. Send diff to a separate reviewer subagent for PASS/FAIL.
6. If PASS and low-risk: open a PR titled `lint: fix <issue>`.
7. If FAIL or risky: log to progress.md under "Open / needs a human".
8. Update progress.md: move finished items to "Done" with today's date.

## Rules
- Never touch more than 5 files in one run.
- Never edit test files.
- Budget: stop after 10 minutes or $0.50 of usage, whichever first.

## Budget
- Max: $0.50/day, 10 min/run
- Alert if 3 consecutive runs fail