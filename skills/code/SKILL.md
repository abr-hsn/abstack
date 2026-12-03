---
name: code
description: Precise review-and-fix of one piece of code (file, function, line range, diff or path). Finds bugs and bloat by file:line, makes minimal behavior-preserving fixes, tests and commits. Use when asked to review, clean up, simplify or de-bloat code.
---

# code

Target: the file, function, symbol, line range, diff, commit or path named in the request. If it isn't clear, ask. Work like a scalpel: cut only what's needed, inside the target.

## 1. Scope and baseline
- Pin down the exact target, including uncommitted changes to it (`git status`, `git diff`, `git diff --staged`). Never discard someone's uncommitted work.
- Read the project's `AGENTS.md` / `CLAUDE.md` and style config. Its conventions win over this skill's defaults.
- Map what touches the target: callers, callees, the tests that cover it, and whether it's actually built and those tests actually run.
- Build and run the relevant tests **before changing anything**. Record the result as the baseline.
- Record the current commit (`git rev-parse HEAD`) as `<base>`.

## 2. Critique
Start with a verdict: is the approach right? If the design itself is wrong, say so and propose an alternative. Don't silently redesign.

Then list findings as `file:line — problem — fix`, grouped:
- **Bugs**: wrong behavior
- **Dead or unreachable code**
- **Duplicated logic or validation**
- **Over-defensive checks**: re-checking guaranteed invariants, impossible null checks, try/catch that only re-throws or hides errors. Keep validation at trust boundaries (user input, I/O, public APIs).
- **Needless indirection**: passthrough functions, trivial wrappers or files used in one place; abstractions with one implementation; options nobody sets
- **Deep nesting** that early returns or merged conditions would flatten
- **Hand-rolled code** the language, stdlib or framework already provides
- **Debug scaffolding**: prints, commented-out code, temp flags, stale TODOs

Before calling anything dead or single-use, grep for every use, including reflection, config, string lookups, exports and other packages.

**Review-only gate:** if the user asked only for a review, stop here and ask before branching, editing or committing.

## 3. Cut
If you're on the default branch, create a branch first. If no test covers the behavior you're about to touch, write a small one that pins down the current behavior. If you can't, say the change is unverified.

Apply the cuts in this order, so each pass works on smaller code:
1. Delete dead code and debug scaffolding.
2. Inline single-use passthrough functions and trivial wrappers, and simplify the call site. Keep helpers that name a distinct step or keep a function readable.
3. Remove over-defensive checks.
4. Flatten nesting: early returns, merged and inverted conditions.
5. Fold duplicates into the existing helper. If a helper has several callers, simplify it together with them.

Rules for every cut:
- Make the smallest change that fixes the finding. No drive-by refactors or reformatting outside the target.
- Cleanup must preserve behavior: same API, outputs, errors, side effects and performance.
- Fewer lines is the goal, not code golf. Keep it readable.
- Bug fixes change behavior, so keep them separate and flag each one. If a fix is risky or ambiguous, report it instead of applying it.
- Touch code outside the target only when a change requires it, such as callers of a removed duplicate.

## 4. Verify
- Rerun the baseline tests and compare. Then use the `verify` skill.
- Fix regressions in the code. Never delete, skip or loosen a test to make it pass.
- Report failures that were already in the baseline. Don't hide them.

## 5. Commit and report
- If the target had uncommitted edits you didn't make, don't commit. Leave your changes unstaged and say which hunks are yours.
- Otherwise commit only your own changes, following the repo's message style, with cleanup and bug fixes in separate commits. Don't push unless asked.
- Net change: `git diff --shortstat <base>`.
- Short summary:
  - **Verdict**
  - **What was wrong**: top findings
  - **What changed**: plus net lines (+X / −Y)
  - **Tests**: baseline vs. after
  - **Needs manual testing**: paths the tests don't cover
