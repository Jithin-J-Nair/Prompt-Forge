#!/usr/bin/env node
/**
 * PromptForge CLI — forge a deterministic mega prompt without the web UI or a database.
 *
 * Usage:
 *   npx prompt-forge "make a website for a gym"
 *   npx prompt-forge score AGENTS.md
 *   npx prompt-forge eval "make a website for a gym"
 *   npx prompt-forge mcp
 *   npm run forge -- award "sci-fi headphone launch" -o ./workspaces/headphone
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { forgeAward, isAwardTier, writeAwardWorkspace } from "../lib/award";
import {
  defaultModelFor,
  formatEvalReport,
  parseProvider,
  resolveApiKeyFromEnv,
  runEval,
  safeErrorMessage,
  type LlmProvider,
} from "../lib/eval";
import { enhancePrompt } from "../lib/engine/enhancer";
import {
  defaultFilename,
  isExportFormat,
  renderExport,
  type ExportFormat,
} from "../lib/export/formats";
import {
  formatPromptScoreReport,
  scorePrompt,
} from "../lib/score/prompt-score";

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
  process.stdout.write(`PromptForge — one-line brief → agent build spec (deterministic forge; BYOK eval)

Usage:
  npx prompt-forge "<brief>" [options]
  npx prompt-forge award "<brief>" [-o <workspace-dir>]
  npx prompt-forge score <file.md> [--json]
  npx prompt-forge eval "<brief>" [eval options]
  npx prompt-forge mcp
  npm run forge -- "<brief>" [options]

Options:
  -o, --out <path>       Write to a file (or workspace dir for \`award\`)
  -f, --format <name>    mega | claude | agents | cursor   (default: mega)
  --tier <name>          standard | award   (default: standard)
  --json                 Print machine-readable JSON
  -h, --help             Show this help

Subcommands:
  score <file>           Lint a prompt file with the local quality scorer (0–100)
  eval "<brief>"         Before/after BYOK eval (raw vs forged → model → judge)
  mcp                    Start the MCP server on stdio (forge_prompt, list_industries, score_prompt, eval_prompt)

Eval options (also: PROMPT_FORGE_API_KEY / OPENAI_API_KEY / ANTHROPIC_API_KEY):
  --provider <name>      openai | anthropic
  --model <id>           Runner model
  --judge-model <id>     Judge model (defaults to --model)
  --base-url <url>       Compatible API base URL
  --api-key <key>        Prefer env vars; never logged

Award tier:
  Produces a director-style immersive WebGL build contract: creative concept,
  storyboard/camera moves, shader recipes, transitions, sound, perf tiers,
  Phase 0 skill bootstrap, and a mandatory Wow Audit loop.

Examples:
  npx prompt-forge "make a website for a gym"
  npx prompt-forge "clinic landing page" --format agents -o AGENTS.md
  npx prompt-forge score CLAUDE.md
  PROMPT_FORGE_API_KEY=sk-… npx prompt-forge eval "make a website for a gym"
  npx prompt-forge mcp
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

async function runScore(argv: string[]): Promise<void> {
  const json = argv.includes("--json");
  const file = argv.find((a) => !a.startsWith("-"));
  if (!file) {
    process.stderr.write("Usage: prompt-forge score <file.md> [--json]\n");
    process.exitCode = 1;
    return;
  }
  const path = resolve(file);
  let body: string;
  try {
    body = readFileSync(path, "utf8");
  } catch {
    process.stderr.write(`Could not read ${path}\n`);
    process.exitCode = 1;
    return;
  }
  const result = scorePrompt(body);
  if (json) {
    process.stdout.write(`${JSON.stringify({ file: path, ...result }, null, 2)}\n`);
  } else {
    const report = formatPromptScoreReport(result, `Prompt quality score — ${file}`);
    process.stdout.write(report.endsWith("\n") ? report : `${report}\n`);
  }
}

type EvalCliOptions = {
  brief: string;
  provider: LlmProvider;
  model?: string;
  judgeModel?: string;
  baseUrl?: string;
  apiKey?: string;
  json: boolean;
  help: boolean;
};

function parseEvalArgs(argv: string[]): EvalCliOptions {
  const opts: EvalCliOptions = {
    brief: "",
    provider: "openai",
    json: false,
    help: false,
  };
  const positionals: string[] = [];
  const args = [...argv];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
      continue;
    }
    if (arg === "--json") {
      opts.json = true;
      continue;
    }
    if (arg === "--provider") {
      opts.provider = parseProvider(args[++i]);
      continue;
    }
    if (arg.startsWith("--provider=")) {
      opts.provider = parseProvider(arg.slice("--provider=".length));
      continue;
    }
    if (arg === "--model") {
      opts.model = args[++i];
      continue;
    }
    if (arg.startsWith("--model=")) {
      opts.model = arg.slice("--model=".length);
      continue;
    }
    if (arg === "--judge-model") {
      opts.judgeModel = args[++i];
      continue;
    }
    if (arg.startsWith("--judge-model=")) {
      opts.judgeModel = arg.slice("--judge-model=".length);
      continue;
    }
    if (arg === "--base-url") {
      opts.baseUrl = args[++i];
      continue;
    }
    if (arg.startsWith("--base-url=")) {
      opts.baseUrl = arg.slice("--base-url=".length);
      continue;
    }
    if (arg === "--api-key") {
      opts.apiKey = args[++i];
      continue;
    }
    if (arg.startsWith("--api-key=")) {
      opts.apiKey = arg.slice("--api-key=".length);
      continue;
    }
    if (arg.startsWith("-")) {
      throw new Error(`Unknown eval option: ${arg}`);
    }
    positionals.push(arg);
  }
  opts.brief = positionals.join(" ").trim();
  return opts;
}

async function runEvalCommand(argv: string[]): Promise<void> {
  let opts: EvalCliOptions;
  try {
    opts = parseEvalArgs(argv);
  } catch (err) {
    process.stderr.write(`${safeErrorMessage(err)}\n`);
    process.exitCode = 1;
    return;
  }

  if (opts.help || !opts.brief) {
    process.stdout.write(
      `Usage: prompt-forge eval "<brief>" [--provider openai|anthropic] [--model id] [--json]\n` +
        `Env: PROMPT_FORGE_API_KEY or OPENAI_API_KEY / ANTHROPIC_API_KEY\n`,
    );
    process.exitCode = opts.help ? 0 : 1;
    return;
  }

  if (
    opts.provider === "openai" &&
    !resolveApiKeyFromEnv("openai", opts.apiKey) &&
    resolveApiKeyFromEnv("anthropic", opts.apiKey)
  ) {
    opts.provider = "anthropic";
  }

  const apiKey = resolveApiKeyFromEnv(opts.provider, opts.apiKey);
  if (!apiKey) {
    process.stderr.write(
      "No API key. Set PROMPT_FORGE_API_KEY (or OPENAI_API_KEY / ANTHROPIC_API_KEY) or pass --api-key.\n",
    );
    process.exitCode = 1;
    return;
  }

  const model = opts.model?.trim() || defaultModelFor(opts.provider);
  const judgeModel = opts.judgeModel?.trim() || model;

  try {
    const result = await runEval({
      brief: opts.brief,
      config: {
        provider: opts.provider,
        apiKey,
        model,
        judgeModel,
        baseUrl: opts.baseUrl,
      },
    });
    if (opts.json) {
      process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    } else {
      process.stdout.write(formatEvalReport(result));
    }
  } catch (err) {
    process.stderr.write(`${safeErrorMessage(err)}\n`);
    process.exitCode = 1;
  }
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  if (argv[0] === "mcp") {
    const { startMcpServer } = await import("../mcp/server");
    await startMcpServer();
    return;
  }
  if (argv[0] === "score") {
    await runScore(argv.slice(1));
    return;
  }
  if (argv[0] === "eval") {
    await runEvalCommand(argv.slice(1));
    return;
  }

  let opts: CliOptions;
  try {
    opts = parseArgs(argv);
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

main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
