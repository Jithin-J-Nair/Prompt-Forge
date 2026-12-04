#!/usr/bin/env node
/**
 * PromptForge CLI — forge a deterministic mega prompt without the web UI or a database.
 *
 * Usage:
 *   npm run forge -- "make a website for a gym"
 *   npm run forge -- "booking site for nine off-grid cabins" -o cabin-spec.md
 *   npm run forge -- "immersive portfolio for a creative studio" --tier award -o award.md
 *   npm run forge -- award "sci-fi headphone launch" -o ./workspaces/headphone
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { forgeAward, isAwardTier, writeAwardWorkspace } from "../lib/award";
import { enhancePrompt } from "../lib/engine/enhancer";
import {
  defaultFilename,
  isExportFormat,
  renderExport,
  type ExportFormat,
} from "../lib/export/formats";

type CliOptions = {
  command: "forge" | "award";
  brief: string;
  format: ExportFormat;
  tier: "standard" | "award";
  out?: string;
  json: boolean;
  help: boolean;
};

function printHelp(): void {
  process.stdout.write(`PromptForge — one-line brief → agent build spec (deterministic, no LLM)

Usage:
  npm run forge -- "<brief>" [options]
  npm run forge -- award "<brief>" [-o <workspace-dir>]
  npx tsx src/cli/promptforge.ts "<brief>" [options]

Options:
  -o, --out <path>       Write to a file (or workspace dir for \`award\`)
  -f, --format <name>    mega | claude | agents | cursor   (default: mega)
  --tier <name>          standard | award   (default: standard)
  --json                 Print machine-readable JSON
  -h, --help             Show this help

Award tier:
  Produces a director-style immersive WebGL build contract: creative concept,
  storyboard/camera moves, shader recipes, transitions, sound, perf tiers,
  Phase 0 skill bootstrap, and a mandatory Wow Audit loop.

  npm run forge -- "immersive portfolio for a creative studio" --tier award
  npm run forge -- award "product launch site for a sci-fi headphone" -o ./out/headphone

Examples:
  npm run forge -- "make a website for a gym"
  npm run forge -- "clinic landing page" --format agents -o AGENTS.md
  npm run forge -- "AI notes app called Quill" --format cursor -o .cursor/rules/quill.mdc
`);
}

function parseArgs(argv: string[]): CliOptions {
  const opts: CliOptions = {
    command: "forge",
    brief: "",
    format: "mega",
    tier: "standard",
    json: false,
    help: false,
  };

  const positionals: string[] = [];
  const args = [...argv];

  if (args[0] === "award") {
    opts.command = "award";
    opts.tier = "award";
    args.shift();
  }

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
      continue;
    }
    if (arg === "--json") {
      opts.json = true;
      continue;
    }
    if (arg === "-o" || arg === "--out") {
      const next = args[++i];
      if (!next) throw new Error(`${arg} requires a path`);
      opts.out = next;
      continue;
    }
    if (arg.startsWith("--out=")) {
      opts.out = arg.slice("--out=".length);
      continue;
    }
    if (arg === "-f" || arg === "--format") {
      const next = args[++i];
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
    if (arg === "--tier") {
      const next = args[++i];
      if (!next || (next !== "standard" && !isAwardTier(next))) {
        throw new Error(`--tier must be standard|award`);
      }
      opts.tier = isAwardTier(next) ? "award" : "standard";
      continue;
    }
    if (arg.startsWith("--tier=")) {
      const value = arg.slice("--tier=".length);
      if (value !== "standard" && !isAwardTier(value)) {
        throw new Error(`--tier must be standard|award`);
      }
      opts.tier = isAwardTier(value) ? "award" : "standard";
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

  if (opts.command === "award" || opts.tier === "award") {
    const award = forgeAward(opts.brief);

    if (opts.command === "award") {
      const dir = resolve(opts.out ?? `./promptforge-award-${award.base.brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`);
      const root = writeAwardWorkspace(award, dir);
      process.stderr.write(
        `Award workspace for ${award.base.brand.name} → ${root}\n` +
          `  MASTER_PROMPT.md · CLAUDE.md · AGENTS.md · scripts/install-award-skills.sh · qa/CHECKLIST.md\n`,
      );
      if (opts.json) {
        process.stdout.write(
          `${JSON.stringify(
            {
              tier: "award",
              workspace: root,
              brandName: award.base.brand.name,
              conceptId: award.concept.id,
              techniques: award.techniques.map((t) => t.id),
              shots: award.stats.shots,
              stats: award.stats,
            },
            null,
            2,
          )}\n`,
        );
      }
      return;
    }

    const body =
      opts.format === "mega"
        ? award.masterPrompt.endsWith("\n")
          ? award.masterPrompt
          : `${award.masterPrompt}\n`
        : renderExport(award.base, opts.format);

    if (opts.json) {
      const payload = {
        tier: "award",
        format: opts.format,
        filename: defaultFilename(award.base, opts.format),
        industryId: award.base.industryId,
        brandName: award.base.brand.name,
        conceptId: award.concept.id,
        techniques: award.techniques.map((t) => t.id),
        confidence: award.base.confidence,
        stats: award.stats,
        export: body,
        award,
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
        `Forged ${award.base.brand.name} [award/${award.concept.id}] → ${path} [${opts.format}]\n`,
      );
    } else {
      process.stdout.write(body.endsWith("\n") ? body : `${body}\n`);
    }
    return;
  }

  const spec = enhancePrompt(opts.brief);
  const body = renderExport(spec, opts.format);

  if (opts.json) {
    const payload = {
      tier: "standard",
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
