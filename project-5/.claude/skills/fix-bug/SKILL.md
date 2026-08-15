---
name: fix-bug
description: >-
  Fixes a specific bug in an isolated git worktree, then hands off to a
  reviewer agent for PASS/FAIL grading before opening a PR.
---

# Fix a bug

1. Create an isolated worktree on a new branch: `claude/<short-slug>`
2. Draft the smallest fix that solves the one problem. Do not bundle changes.
3. Run `npm test` and show the output.
4. Send the diff to a separate reviewer subagent. Wait for PASS or FAIL.
5. If PASS: open a pull request titled `fix: <one line>`.
6. If FAIL: report why, do not open a PR.