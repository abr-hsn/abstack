# abstack

Personal agent skill stack for **Claude Code**, **OpenAI Codex**, and **Google Antigravity** (synced via Skillshare or native plugins).

## What's Inside

| Component | Path | Targets | Purpose |
|---|---|---|---|
| **Always-on `scal` rules** | `rules/AGENTS.md` | All | Think first, simplicity, surgical changes, goal-driven work, evidence before claims |
| **`code`** | `skills/code/SKILL.md` | All | Baseline → critique → ordered minimal cuts → verify → commit |
| **`debug`** | `skills/debug/SKILL.md` | All | Root cause first, one minimal fix, three-strikes stop |
| **`verify`** | `skills/verify/SKILL.md` | All | Fresh command evidence before claiming done, committing, or opening a PR |
| **`surg`** | `skills/surg/SKILL.md` | `antigravity`, `claude`, `universal` (T3 Code) | Driver/Worker orchestration separating dense frontier reasoning from bulky I/O (`Probe`) and bounded execution (`Build`), with zero-overhead longitudinal benchmarking |

> Note: There is intentionally **no** root `plugin.json` so Codex does not bypass `.codex-plugin/plugin.json` hooks (`openai/codex#39895`), and Antigravity loads `.antigravity-plugin/plugin.json` directly.

## Install via Skillshare

```bash
skillshare install abr-hsn/abstack --track --name abstack -g
skillshare sync -g
```

## Telemetry & Benchmarking (`surg-bench`)

`skills/surg/scripts/surg-bench.mjs` provides:
- **Zero-pollution hot path:** `baseline` and `audit --record` replace multi-command manual git verification (0 extra LLM turns; 0 overhead on inline tasks; O(1) append-only writes).
- **Out-of-band 3-harness usage harvesting (`harvest`):** Reads local Claude Code, OpenAI Codex, and Google Antigravity JSONL session logs offline to capture every token data point (`input`, `cache_read`, `cache_write_5m`, `cache_write_1h`, `output`, `thinking`/`reasoning`, `thinking_chars`, tool counts, and explicit `bench_overhead` separation so telemetry calls never pollute net metrics).
- **Git-synced SQLite database:** Accumulated data lives in a separate private telemetry repo (`abr-hsn/abstack-telemetry`) as per-host monthly JSONL shards (`events/<host>-YYYY-MM.jsonl`) auto-synced into local `surg.sqlite`.

```bash
# Harvest local Claude, Codex, and Antigravity usage offline
node skills/surg/scripts/surg-bench.mjs harvest

# View cross-project report & tuning diagnostics
node skills/surg/scripts/surg-bench.mjs report
node skills/surg/scripts/surg-bench.mjs report --format html --out dashboard.html

# Query SQLite directly (tables: sessions, tasks, llm_turns, annotations; views: v_tasks, v_daily_usage, v_model_efficiency)
node skills/surg/scripts/surg-bench.mjs sql "SELECT * FROM v_model_efficiency" --format table

# Sync telemetry shards to your private telemetry git repo
node skills/surg/scripts/surg-bench.mjs git-sync --pull --commit --push
```

## Credits

`scal` components built from MIT-licensed work. See `THIRD_PARTY_NOTICES.md`.
