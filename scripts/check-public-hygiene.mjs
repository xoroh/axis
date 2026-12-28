#!/usr/bin/env node
/**
 * Public repository hygiene guard (Xoroh universal baseline).
 *
 * Fails fast on:
 *   1. Misplaced root scratch plans (PLAN.md, SCRATCH.md, TODO.local.md).
 *   2. Local absolute user filesystem paths (file:///home/, file:///Users/)
 *      in docs, agent instructions, or skills.
 *   3. Internal private-network domain references (*.xoroh.net) in public docs,
 *      agent instructions, skills, or manifests.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const FORBIDDEN_ROOT_FILES = ["PLAN.md", "SCRATCH.md", "TODO.local.md"];
const SKIP_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  "build",
  ".tanstack",
  ".expo",
  ".worktrees",
  "test-results",
]);

const CONTENT_PATTERNS = [
  {
    label: "local filesystem path",
    re: /file:\/\/\/(?:home|Users)\//,
  },
  {
    label: "internal private-network hostname",
    re: /\b[a-z0-9-]+\.xoroh\.net\b/i,
  },
];

function* walkMarkdownAndMeta(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      yield* walkMarkdownAndMeta(join(dir, entry.name));
      continue;
    }
    if (/\.(md|mdx|json|ya?ml)$/.test(entry.name)) {
      yield join(dir, entry.name);
    }
  }
}

const errors = [];

for (const name of FORBIDDEN_ROOT_FILES) {
  if (existsSync(join(ROOT, name))) {
    errors.push(`unexpected root scratch file: ${name}`);
  }
}

const scanRoots = [
  join(ROOT, "AGENTS.md"),
  join(ROOT, "README.md"),
  join(ROOT, "docs"),
  join(ROOT, ".agents"),
];

for (const target of scanRoots) {
  if (!existsSync(target)) continue;
  const files = target.endsWith(".md")
    ? [target]
    : [...walkMarkdownAndMeta(target)];
  for (const file of files) {
    let text;
    try {
      text = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const rel = relative(ROOT, file);
    for (const { label, re } of CONTENT_PATTERNS) {
      const m = text.match(re);
      if (m) {
        errors.push(`${rel}: contains ${label} (${m[0]})`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error("check-public-hygiene FAILED:");
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log("check-public-hygiene OK");
