#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const rulesPath = fileURLToPath(new URL("../rules/AGENTS.md", import.meta.url));
const rules = readFileSync(rulesPath, "utf8");

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext: rules,
    },
  }) + "\n",
);
