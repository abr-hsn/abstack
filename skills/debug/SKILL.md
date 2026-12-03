---
name: debug
description: Use for any bug, test failure, build failure, crash or unexpected behavior, before proposing a fix. Finds the root cause first, then makes one minimal fix and proves it.
---

# debug

**No fix without a root cause.** Guessing is slower than investigating, even for "simple" bugs.

## 1. Investigate
- Read the full error and stack trace. Note files, lines and codes.
- Reproduce it reliably. If you can't, gather more data. Don't guess.
- Check what changed: `git diff`, recent commits, dependencies, config, environment.
- Trace the bad value backward to where it starts. Fix at the source, not where it surfaces.
- In systems with several parts (CI → build → deploy, API → service → DB), log what goes in and out at each boundary. Run once and see where it breaks.

## 2. Compare
- Find similar code in the repo that works. List every difference, however small.
- If you're following a reference or docs, read them fully before applying them.

## 3. Hypothesize
- State one hypothesis: "X is the cause because Y."
- Test it with the smallest change possible, one variable at a time.
- Wrong? Undo the change and form a new hypothesis. Don't stack fixes.
- If you don't understand something, say so.

## 4. Fix
- Write a failing test (or a script) that reproduces the bug before you fix it.
- Make one fix for the root cause. No "while I'm here" changes.
- Confirm the test now passes and nothing else broke. Then use the `verify` skill.
- Remove any temporary logging and repro scripts you added.

## Three strikes
If three fixes have failed, or each fix exposes a new problem somewhere else, stop. The design is probably wrong. Explain what you found and discuss it with the user before trying again.

## Stop and go back to step 1 if you think
- "Quick fix now, investigate later"
- "Let me just try changing X"
- "It's probably X" without evidence
- "I'll change a few things and rerun the tests"
