---
name: verify
description: Use before claiming work is done, fixed or passing, and before committing, pushing or opening a PR. Runs the commands that prove the claim and reports with evidence.
---

# verify

**No completion claim without fresh evidence.** If you haven't run the check in this turn, you can't say it passes.

## The gate
1. **Identify** the command that proves the claim.
2. **Run** it in full, fresh. Not an earlier run, not a subset.
3. **Read** the whole output: exit code, failure count, warnings.
4. **Compare** the output to the claim.
5. **Report** the result with the evidence: the command and its key output. If it fails, say so plainly.

## What counts as proof
| Claim | Proof | Not proof |
|---|---|---|
| Tests pass | Test run: 0 failures | An earlier run, "should pass" |
| Build works | Build command exits 0 | Linter passing |
| Bug fixed | The original symptom no longer reproduces | Code changed |
| Regression test works | Fails without the fix, passes with it | Passes once |
| Requirements met | Each requirement checked off against the request | Tests passing |
| Subagent finished | You read the diff and ran the checks | Its report says success |

## Before reporting, also check
- `git diff` holds only changes the task needed. No debug prints, commented-out code or stray files.
- The repo's linter, formatter and type checker pass, if it has them.
- Anything the checks don't cover is listed as **needs manual testing**.

## Stop if you catch yourself
- Writing "should", "probably" or "seems to" about the result
- Saying "Done!" or "Perfect!" before running anything
- About to commit or push without having run the checks
- Trusting a partial check, or a subagent's word
