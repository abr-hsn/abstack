# abstack

Personal agent skill stack for **Claude Code**, **OpenAI Codex**, and **Google Antigravity** (synced via Skillshare or native plugins).

## What's Inside

| Component | Path | Targets | Purpose |
|---|---|---|---|
| **Always-on `scal` rules** | `rules/AGENTS.md` | All | Think first, simplicity, surgical changes, goal-driven work, evidence before claims |
| **`code`** | `skills/code/SKILL.md` | All | Baseline → critique → ordered minimal cuts → verify → commit |
| **`debug`** | `skills/debug/SKILL.md` | All | Root cause first, one minimal fix, three-strikes stop |
| **`verify`** | `skills/verify/SKILL.md` | All | Fresh command evidence before claiming done, committing, or opening a PR |
| **`surg` (v3.1)** | `skills/surg/SKILL.md` + `scripts/surg-mcp.mjs` | `antigravity`, `claude`, `universal` (T3 Code + MCP) | Always-on `surg-mcp` token-compression server (471-token footprint: `code_outline`, `read_slice`, `search_compact`, `run_compact` with reversible failure diagnostics, `session_pulse` with EOQ 55k/85k + cache-thrash + pricing-cliff alarms, `surg_gate`) + T3 Code Driver/Worker acceleration (State Capsule resets, safe parallel `Probe`/`worktree` `Build`, `--require` Step-0 pre-flight, clipped hash-locked oracles, Strong-Judge Asymmetry, cliff-aware FEU & Wilson stats) |

> Note: There is intentionally **no** root `plugin.json` so Codex does not bypass `.codex-plugin/plugin.json` hooks (`openai/codex#39895`), and Antigravity loads `.antigravity-plugin/plugin.json` directly.

## Install via Skillshare

```bash
skillshare install abr-hsn/abstack --track --name abstack -g
skillshare sync -g
```

## Telemetry, Quality & Closed-Loop Engine (`surg-bench` v3.1)

`skills/surg/scripts/surg-bench.mjs` provides:
- **Zero-pollution hot path:** `baseline` (with optional `--require "<paths>"` deterministic Step-0 pre-flight check), `oracle` (hash-verifies & clips output to 20 lines + temp log), `audit --record` (hardened against C++/Qt/Python/JS/Go/Rust test-skipping & linter suppressions), `recon` (≤35-line repo snapshot + active gotchas), and `capsule` (≤1.5k-token verified-boundary handoff for fresh threads).
- **Complete 3-harness usage harvesting (`harvest` / `harvest --backfill`):** Reads local Claude Code/Swarm, OpenAI Codex (`sessions/` + `archived_sessions/`, filtering Codex Desktop 0-token mirrors & capturing `rate_limits` when present), and Google Antigravity transcripts (structured path-based repo attribution, `gate` vs `telemetry` overhead separation, cliff-aware & Carbon-3×-adjusted FEU proxy).
- **Statistical verification & continuously improving loop:** `stats` (Wilson 95% CIs with explicit `insufficient n (<10)` abstention + per-pool tokens per accepted task), `advise` (Wilson-gated routing + 85k context / `<70%` cache-thrash / 272k cliff / Carbon-3× / 45-day stale-lesson advisor), `evolve` (weekly human-approved evolution digest), `rework` (14-day git rework detector), `lesson` (execution-grounded repo gotchas capped at 10/project), and `replay` (frozen paired-task A/B evaluation).
- **Research & Deep Research runner:** `docs/research/knowledge-base.md`, `docs/research/gemini-deep-research-report.md`, `docs/research/gemini-deep-research-prompt.md`, and zero-dependency `skills/surg/scripts/deep-research.mjs` (Google Interactions API).
- **Git-synced SQLite database:** Accumulated data lives in a separate private telemetry repo (`abr-hsn/abstack-telemetry`) as per-host monthly JSONL shards under `events/` auto-synced into local `surg.sqlite`.

```bash
# Harvest local Claude, Codex (live + archived), and Antigravity usage offline
node skills/surg/scripts/surg-bench.mjs harvest
node skills/surg/scripts/surg-bench.mjs harvest --backfill

# Statistical health (Wilson 95% CIs, per-pool tokens, context bloat diagnostics)
node skills/surg/scripts/surg-bench.mjs stats --by worker
node skills/surg/scripts/surg-bench.mjs report --format html --out dashboard.html

# Execution-grounded repo gotchas & frozen paired replay sets
node skills/surg/scripts/surg-bench.mjs lesson list --project Probar --format md
node skills/surg/scripts/surg-bench.mjs replay compare --set core

# Check 14-day git rework on accepted runs & sync telemetry shards
node skills/surg/scripts/surg-bench.mjs rework --cwd D:/path/to/repo
node skills/surg/scripts/surg-bench.mjs git-sync --pull --commit --push
```

## Credits

`scal` components built from MIT-licensed work. See `THIRD_PARTY_NOTICES.md`.
