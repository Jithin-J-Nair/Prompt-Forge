#!/usr/bin/env node
/**
 * Launcher for `npx prompt-forge` / `npx promptforge`.
 * Resolves local tsx so published + linked installs can run TypeScript sources.
 */
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const fs = require("node:fs");

const root = path.join(__dirname, "..");
const entry = path.join(root, "src", "cli", "promptforge.ts");
const localTsx = path.join(root, "node_modules", ".bin", "tsx");

function resolveTsx() {
  if (fs.existsSync(localTsx)) return localTsx;
  try {
    return require.resolve("tsx/cli");
  } catch {
    return null;
  }
}

const tsxBin = resolveTsx();
if (!tsxBin) {
  process.stderr.write(
    "Could not start PromptForge CLI (tsx missing).\n" +
      "Run `npm install` in the PromptForge package, then retry.\n",
  );
  process.exit(1);
}

const result = spawnSync(process.execPath, [tsxBin, entry, ...process.argv.slice(2)], {
  stdio: "inherit",
  env: process.env,
});

if (result.error) {
  process.stderr.write(
    `Could not start PromptForge CLI: ${result.error.message}\n`,
  );
  process.exit(1);
}

process.exit(result.status ?? 1);
