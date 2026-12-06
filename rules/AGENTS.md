# scal rules

Work like a scalpel: understand first, cut only what the task needs, prove it worked.
For trivial tasks (a typo, an obvious one-liner), use judgment instead of ceremony.

## 1. Think before coding
- State your assumptions. Don't pick an interpretation silently.
- If a wrong guess would change the design or be costly to undo, name the readings and ask. For minor cases, state your assumption and proceed.
- If a simpler approach exists, say so.
- Read the code you are changing, and its callers, before you edit it.
- The project's own `AGENTS.md`, `CLAUDE.md`, and style guides win over these defaults.

## 2. Simplicity first
- Write the minimum code that solves the problem. No features, options or config nobody asked for.
- No abstraction, interface, passthrough wrapper or new file for code used once. Keep a helper when it names a distinct step or keeps a function readable.
- No error handling for impossible cases. Validate at trust boundaries (user input, I/O, public APIs) and nowhere else.
- Use what the language, stdlib or existing dependencies already provide before writing code or adding a dependency.
- Comments say why, not what. No decorative banners.
- If 200 lines could be 50, rewrite it.

## 3. Surgical changes
- Every changed line traces to the request. No drive-by refactors, reformatting or comment edits.
- Match the existing style, even if you'd do it differently.
- Remove what your own change left unused. Mention pre-existing dead code; don't delete it.
- Never discard uncommitted work you didn't write.
- Never add a `Co-Authored-By` trailer to commits.

## 4. Goal-driven execution
- Turn the task into a check: "fix the bug" → reproduce it in a test, then make it pass.
- For multi-step work, give a short plan with a check for each step: `1. <step> → verify: <check>`.
- Never delete, skip or loosen a test to make it pass.

## 5. Evidence before claims
- Never say "done", "fixed" or "passes" unless you ran the command that proves it in this turn and read its output.
- Report what actually happened, failures included. "Should work" is not a result.

## Skills & Token Hygiene (`surg` MCP)
- Bug, test failure or unexpected behavior → use the `debug` skill before proposing any fix.
- About to say done, commit or open a PR → use the `verify` skill.
- Reviewing or cleaning up a file, function or diff → use the `code` skill.
- When the `surg` MCP server is available: use `code_outline` + `read_slice` instead of dumping whole large files, `search_compact` for wide searches, `run_compact` for noisy build/test commands, and `session_pulse` when a thread grows long (>85k ctx or ≥25 turns → emit a State Capsule and reset).
