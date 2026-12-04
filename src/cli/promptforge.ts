#!/usr/bin/env node
/**
 * PromptForge CLI — forge a deterministic mega prompt without the web UI or a database.
 *
 * Usage:
 *   npx tsx src/cli/promptforge.ts "make a website for a gym"
 *   npm run forge -- "booking site for nine off-grid cabins" -o cabin-spec.md
 *   npm run forge -- "SaaS for freelance invoicing" --format claude -o CLAUDE.md
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { enhancePrompt } from "../lib/engine/enhancer";
import {
  defaultFilename,
  isExportFormat,
  renderExport,
  type ExportFormat,
} from "../lib/export/formats";

type CliOptions = {
  brief: string;
  format: ExportFormat;
  out?: string;
  json: boolean;
  help: boolean;
};

function printHelp(): void {
  process.stdout.write(`PromptForge — one-line brief → agent build spec (deterministic, no LLM)

Usage:
  npm run forge -- "<brief>" [options]
  npx tsx src/cli/promptforge.ts "<brief>" [options]

Options:
  -o, --out <path>       Write to a file instead of stdout
  -f, --format <name>    mega | claude | agents | cursor   (default: mega)
  --json                 Print machine-readable JSON (spec + export)
  -h, --help             Show this help

Examples:
  npm run forge -- "make a website for a gym"
  npm run forge -- "clinic landing page" --format agents -o AGENTS.md
  npm run forge -- "AI notes app called Quill" --format cursor -o .cursor/rules/quill.mdc
`);
}

function parseArgs(argv: string[]): CliOptions {
  const opts: CliOptions = {
    brief: "",
    format: "mega",
    json: false,
    help: false,
  };

  const positionals: string[] = [];

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
      continue;
    }
    if (arg === "--json") {
      opts.json = true;
      continue;
    }
    if (arg === "-o" || arg === "--out") {
      const next = argv[++i];
      if (!next) throw new Error(`${arg} requires a path`);
      opts.out = next;
      continue;
    }
    if (arg.startsWith("--out=")) {
      opts.out = arg.slice("--out=".length);
      continue;
    }
    if (arg === "-f" || arg === "--format") {
      const next = argv[++i];
      if (!next || !isExportFormat(next)) {
        throw new Error(`--format must be one of mega|claude|agents|cursor`);
      }
      opts.format = next;
      continue;
    }
    if (arg.startsWith("--format=")) {
      const value = arg.slice("--format=".length);
      if (!isExportFormat(value)) {
        throw new Error(`--format must be one of mega|claude|agents|cursor`);
      }
      opts.format = value;
      continue;
    }
    if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    }
    positionals.push(arg);
  }

  opts.brief = positionals.join(" ").trim();
  return opts;
}

function main(): void {
  let opts: CliOptions;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
    return;
  }

  if (opts.help || !opts.brief) {
    printHelp();
    process.exitCode = opts.help ? 0 : 1;
    return;
  }

  if (opts.brief.length < 3) {
    process.stderr.write("Brief must be at least 3 characters.\n");
    process.exitCode = 1;
    return;
  }
  if (opts.brief.length > 400) {
    process.stderr.write("Keep the brief under 400 characters.\n");
    process.exitCode = 1;
    return;
  }

  const spec = enhancePrompt(opts.brief);
  const body = renderExport(spec, opts.format);

  if (opts.json) {
    const payload = {
      format: opts.format,
      filename: defaultFilename(spec, opts.format),
      industryId: spec.industryId,
      brandName: spec.brand.name,
      confidence: spec.confidence,
      stats: spec.stats,
      export: body,
      spec,
    };
    const text = `${JSON.stringify(payload, null, 2)}\n`;
    if (opts.out) {
      const path = resolve(opts.out);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, text, "utf8");
      process.stderr.write(`Wrote ${path}\n`);
    } else {
      process.stdout.write(text);
    }
    return;
  }

  if (opts.out) {
    const path = resolve(opts.out);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, body, "utf8");
    process.stderr.write(
      `Forged ${spec.brand.name} (${spec.industryId}) → ${path} [${opts.format}]\n`,
    );
  } else {
    process.stdout.write(body.endsWith("\n") ? body : `${body}\n`);
  }
}

main();
