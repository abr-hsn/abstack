# `/surg` v2.0 Knowledge Base — Frontier Intelligence & 20× Usage Leverage

*Synthesized from 2025–2026 agentic systems research + 10-day local telemetry audit (`2026-11-27` – `2026-12-06`, **510.61M tokens**, **3,210 turns** across Antigravity, Claude, and Codex).*

---

## 1. Empirical Ground Truth From Our Own Telemetry (Nov 27 – Dec 06, 2026)

### A. Where Tokens Actually Burn (Quadratic Context Compounding)
Across our 15 heaviest sessions, **context bloat—not raw output volume—dominates quota burn**:

| Session / Project | Harness / Model | Turns | Avg Ctx / Turn | Peak Ctx | Total Tokens | Output Tokens | Input:Output Ratio |
|---|---|---:|---:|---:|---:|---:|---:|
| ProBar Thread (pre-`/surg`, runs 1–48) | Antigravity / `gemini-4-neon` | 588 | 317.7k | 511.6k | 187.65M | 859.6k | **218 : 1** |
| ProBar Thread (during `/surg` v1.1, runs 49–57) | Antigravity / `gemini-4-neon` | 139 | 312.8k | 511.0k | 43.66M | 178.1k | **245 : 1** |
| ProBar Codex Long Session | Codex / `gpt-6.2-sol` | 214 | 221.3k | 312.1k | 47.44M | 94.0k | **505 : 1** |
| `24-AI DESIGN` Calendar 2027 (Dec 5) | Claude / `claude-opus-5-5` | 188 | 205.3k | — | 38.60M | 200.0k | **193 : 1** |
| `abn-chrome` (Dec 3) | Antigravity / `gemini-4-neon` | 138 | 178.1k | 376.8k | 24.77M | 188.0k | **132 : 1** |

**Key Law:** Even with **95%–98.7% prompt cache hit rates**, total tokens grow quadratically ($\mathcal{O}(N^2)$) inside long-lived threads. Running `/surg` v1.1 inside a 48-run thread kept Driver context at **313k/turn** for 139 turns (`43.66M` Neon tokens), reducing overall leverage on ProBar Batch 4 (+8,091 LOC, 107 files) to **2.3×** even though `gpt-6.2-sol@high` delivered **100% write-build quality** and **0 safety-gate violations** across `22.09M` worker tokens!

### B. Five Data-Integrity Bugs Discovered in `surg-bench` v1.1
1. **Missing `~/.codex/archived_sessions/`:** T3 Code archives completed Codex child threads there; v1.1 silently missed **18 sessions (351 turns, 29.59M tokens)**, including 5 of 7 ProBar Batch 4 workers (`14.35M` tokens).
2. **Codex Desktop 0-token mirror pollution:** Every 12 hours (`05:46Z` / `17:46Z`), Codex Desktop mirrors Claude sessions into `~/.codex/sessions/` (`originator: "Codex Desktop"`, empty `model: ""`) with synthetic `token_count` events (`input=0, output=0, total≈3k`), injecting phantom Codex rows (`Admin`, `Adult Chapters`, etc.).
3. **Antigravity `"Out"` project mis-tagging:** `inferProjectFromAgyToolCalls()` only matched `dev|projects|repos|work|scratch` prefixes (missing `D:\06-ABR\Probar`) and regex-scanned `JSON.stringify(tc.args)` *including* `write_file` `Content`, tagging 102 ProBar Driver turns as `project = "Out"` and breaking `matched_run_id` attribution.
4. **Misleading `1st-pass = 28.6%` KPI:** Dividing `accepted / all_dispatches` lumped clean read-only `step0_stop` spec-catches (which *saved* ~20m throwaway builds by catching Illustrator SDK header bugs) and rescued upstream `provider_error` runs (53/54 passing files) into worker failures.
5. **Conflated gate turns vs. telemetry overhead + unpriced quota weights:** Median `baseline`+`audit` runtime was `1.07s`, yet 10 standalone Driver turns in a 313k-ctx thread burned `1.92M` tokens calling `surg-bench.mjs` alone; `rates.json` had `models: {}`, leaving cost & Frontier Leverage (`Nx`) unmeasured.

---

## 2. Synthesized 2025–2026 Research & Cross-Family Peer Review (Opus 5.5 XHigh + GPT-6.2 Astra High)

Independent blind reviews of the initial v2.0 draft by **Claude Opus 5.5 (XHigh)** and **GPT-6.2 Astra (High)** converged on six critical engineering corrections that govern the final v2.0 architecture:

### Correction 1 — Additive Cost Accounting & Honest Primary Metrics (Anti-Goodhart)
- **Do not multiply overlapping levers across different denominators:** Context resets and Driver turn reduction both shrink Driver spend, while worker routing and effort calibration shrink Worker spend. True task cost is **additive**:
  $$\text{Total Task Cost} = \text{Driver} + \text{Worker} + \text{Judge/Review} + \text{Retries/Stops} + \text{Reintegration}$$
- **Drop gameable metrics:** Never optimize *"cost per 1k LOC"* (rewards code bloat) or *"Work Turns × Ref Ctx"* (rewards slow workers).
- **Honest Primary Metrics:**
  1. **Per-Pool Tokens per Accepted Task** (median, tracked separately for `antigravity`, `claude`, and `codex`, because the 3 subscriptions enforce separate 5h/weekly caps).
  2. **Direct Provider Quota Delta** (`rate_limits.primary.used_percent` / `secondary.used_percent` when Codex emits non-null values).
  3. **14-Day Rework Rate:** Fraction of accepted `/surg` runs whose changed files/lines require rework in later git commits within 14 days.
  4. **Wilson 95% Confidence Intervals** on Write-Build Quality, Dispatch-to-Green, and Step-0 Spec Catch rates — explicitly reporting `insufficient n (<10)` when evidence is sparse instead of overfitting to small samples.
  5. **Frozen Replay Set (`surg-bench.mjs replay`):** Paired A/B tasks from identical `BASE` commits and hash-locked oracles comparing inline vs. `/surg` across skill versions (eliminating cohort confounding).
  6. **FEU (Frontier-Equivalent Units):** Retained strictly as an optional, transparent **secondary proxy** (`rates.json`), never a substitute for per-pool consumption.

### Correction 2 — What We Kept vs. Cut for v2.0
- **KEPT (Proven High-Leverage Core):**
  1. **State Capsule (`surg-bench.mjs capsule`):** Highest-payoff lever backed directly by our 510M-token telemetry (`313k → ~45k` avg Driver context). Emits a ≤1.5k-token verified-boundary handoff (commits, run ledger, decisions, rejected alternatives, open risks, source anchors, active gotchas) and instructs the user to open a fresh thread (honoring T3's `t3_thread_launch` rule).
  2. **Clipped Oracle Runner (`surg-bench.mjs oracle --run <id>`):** Hash-verifies oracle files first, executes the oracle, saves raw output to a temp file, and returns ONLY exit code + elapsed ms + last 20 lines + log path — stopping 5,000-line test/build dumps from permanently poisoning Driver context.
  3. **Cross-Family Second-Strike Worker Escalation:** Instead of burning Frontier Driver quota inline immediately after 1 failed worker write attempt (on implementation errors, not spec flaws), retry once on a **different model family** worker with the failure trail before escalating inline.
  4. **Narrow Cross-Family Adversarial `Judge` Mode:** Triggered ONLY on consequential security, concurrency, schema/data migrations, public contracts, or invariants the oracle cannot mechanically test (never arbitrary LOC count). Receives diff + invariant + affected callers/tests; outputs only concrete `file:line` + failing input or `NO FINDINGS`.
  5. **Worker Hygiene & Step-0 Consumer Guard:** Name affected downstream consumers/exports in Step 0 and stop on unverified cross-boundary assumptions; cap worker turns at ~25 (preventing Codex 400 cliffs observed at 23–48 turns); redirect >30-line command output to temp files; keep green report ≤40 lines.
  6. **Execution-Grounded Repo Lessons (`surg-bench.mjs lesson` + `## surg gotchas`):** Keyed to distinct `run_id`s (preventing retry double-counting) + reproducible check, hard-capped at ≤10 active bullets per repo, with explicit retirement of contradicted lessons.
  7. **All 5 (+1 Backfill) Harvester & Reporting Fixes:** Scan `~/.codex/archived_sessions/`, filter Codex Desktop 0-token mirrors, fix Antigravity `"Out"` project inference via structured paths + canonical repo roots, separate safety-gate vs. telemetry overhead, add `harvest --backfill` for in-place re-attribution, and compute Wilson 95% CIs.
  8. **Budget-Capped `recon`, Wilson-Gated `advise`, & Weekly `evolve` Digest (Neon Override):** Keeping a strict ≤35-line single-call `recon` eliminates 4–8 sequential exploratory Driver turns (compounding quadratically in context); `advise` surfaces turn-level context/quota/reliability alarms immediately while strictly abstaining on effort downshifts until `n >= 10` write builds pass the 95% Wilson LCB ≥ 80% floor; `evolve` produces a human-reviewed weekly evolution digest combining `stats`, `rework`, `replay`, and `lessons` without silent drift.
- **CUT (Premature Complexity):**
  - Unconstrained 1,000-arm Thompson Sampling bandit (replaced by Wilson 95% CI–gated `advise`).
  - Unsupervised auto-mutation of `SKILL.md` (replaced by `evolve` proposals + frozen paired `replay` sets).

### Honest Leverage Expectation
- **Vs. Stale Long-Lived Thread (real-world habit observed in ProBar `6f0ae3c4`):** ~**15×–25×** reduction in Frontier Driver quota consumption (eliminating 313k-context quadratic drag + 139→~50 Driver turns + clipped oracle logs + worker offloading).
- **Vs. Clean Fresh Monolithic Frontier Thread:** ~**6×–12×** blended usage leverage (and **~15×–20×** pure Frontier-pool preservation) while maintaining or exceeding frontier quality via Step-0 consumer guards, hash-locked oracles, cross-family second-strike retries, and targeted cross-family adversarial `Judge` reviews.

---

## 3. Quota-Unit Proxy Model (FEU — Optional Secondary Metric)

Because T3 Code runs across **separate flat-rate subscription pools** (Antigravity / Claude / Codex) with independent 5-hour rolling + 7-day weekly caps, **per-pool tokens per accepted task** is always the primary metric. As an optional secondary proxy (`rates.json` `quota_weights`, editable), `surg-bench.mjs` v2.0 also computes **FEU (Frontier-Equivalent Units)** normalized to a `1.0×` Frontier baseline (with `0.1×` cache-read discount and `5×` output weighting):
- Tier 3 Frontier (`opus`, `neon`, `astra`, `terra`): `1.00`
- Tier 2 Workhorse (`sonnet`, `sol`, `carbon`, `fable`): `0.20`
- Tier 1 Fast/Cheap (`haiku`, `hydrogen`, `luna`, `mini`, `flash`): `0.06`

