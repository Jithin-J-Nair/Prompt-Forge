#!/usr/bin/env node
/**
 * Thin launcher so `npx promptforge` / `npm exec promptforge` resolve a bin
 * once the package is linked or published. Locally prefer: npm run forge -- "…"
 */
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const entry = path.join(__dirname, "..", "src", "cli", "promptforge.ts");
const tsxBin = path.join(__dirname, "..", "node_modules", ".bin", "tsx");
const result = spawnSync(tsxBin, [entry, ...process.argv.slice(2)], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (result.error) {
  process.stderr.write(
    "Could not start PromptForge CLI. Run `npm install` then `npm run forge -- \"your brief\"`.\n",
  );
  process.exit(1);
}

process.exit(result.status ?? 1);
