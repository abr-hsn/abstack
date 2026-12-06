# abstack

Personal agent coding-craft stack for **Claude Code**, **OpenAI Codex**, and **Google Antigravity** (synced via Skillshare or native plugins).

> Looking for `/surg` (always-on `surg-mcp` token-compression server, dynamic 1/N-provider T3 Code Driver/Worker orchestration, Ready/Idle State Capsule rotation, and 1-command `maintain` telemetry)? It now lives in its own dedicated repository: **[abr-hsn/surg](https://github.com/abr-hsn/surg)**.

## What's Inside

| Component | Path | Targets | Purpose |
|---|---|---|---|
| **Always-on `scal` rules** | `rules/AGENTS.md` | All | Think first, simplicity, surgical changes, goal-driven work, evidence before claims (+ optional bridge to `surg` MCP when installed) |
| **`code`** | `skills/code/SKILL.md` | All | Baseline → critique → ordered minimal cuts → verify → commit |
| **`debug`** | `skills/debug/SKILL.md` | All | Root cause first, one minimal fix, three-strikes stop |
| **`verify`** | `skills/verify/SKILL.md` | All | Fresh command evidence before claiming done, committing, or opening a PR |

> Note: There is intentionally **no** root `plugin.json` so Codex does not bypass `.codex-plugin/plugin.json` hooks (`openai/codex#39895`), and Antigravity loads `.antigravity-plugin/plugin.json` directly.

## Install via Skillshare

```bash
# Core coding-craft stack (scal rules + code/debug/verify)
skillshare install abr-hsn/abstack --track --name abstack -g

# Companion token-compression MCP + T3 Code orchestration (optional, standalone)
skillshare install abr-hsn/surg --track --name surg -g

skillshare sync -g
```

## Credits

`scal` components built from MIT-licensed work. See `THIRD_PARTY_NOTICES.md`.
