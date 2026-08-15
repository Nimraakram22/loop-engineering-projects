---
description: "Fix divide, subtract, and average bugs in calculator.js with reviewer grading"
---

# Fix Calculator Bugs

Runs a multi-agent workflow to fix all three bugs in calculator.js in parallel, then has reviewers grade each fix.

## Usage

```
/fix-calculator-bugs
```

## What it does

1. **Fix Bugs** - Three agents fix each bug in parallel:
   - `divide`: Handle divide by zero (return Infinity for non-zero/0, NaN for 0/0)
   - `subtract`: Fix operand order (a - b instead of b - a)
   - `average`: Fix off-by-one loop error (i < length instead of i <= length)

2. **Review Fixes** - Reviewer agents grade each fix (PASS/FAIL) with feedback

3. **Synthesize** - Collects results and shows summary

## Workflow Script

Runs `.claude/workflows/fix-calculator-bugs.js`