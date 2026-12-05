#!/usr/bin/env node
/**
 * Run the committed benchmark set with a user-supplied API key.
 *
 *   PROMPT_FORGE_API_KEY=… npm run bench
 *   npm run bench -- --provider anthropic --limit 2
 *
 * Writes benchmarks/out/results.json and benchmarks/out/report.md
 * Does not fabricate scores. Keys are never written to disk.
 */

import {
  defaultBenchmarkPath,
  defaultModelFor,
  loadBenchmarkCases,
  parseProvider,
  resolveApiKeyFromEnv,
  runBenchmark,
  writeBenchmarkOutputs,
  type LlmProvider,
} from "../src/lib/eval";

function printHelp(): void {
  process.stdout.write(`PromptForge benchmark (BYOK)

Usage:
  npm run bench -- [options]
  PROMPT_FORGE_API_KEY=sk-… npm run bench

Options:
  --provider <openai|anthropic>   Default: openai (or ANTHROPIC if that key is set)
  --model <id>                    Runner model (provider default if omitted)
  --judge-model <id>              Judge model (defaults to --model)
  --base-url <url>                OpenAI- or Anthropic-compatible API base
  --api-key <key>                 Prefer env PROMPT_FORGE_API_KEY / OPENAI_API_KEY / ANTHROPIC_API_KEY
  --limit <n>                     Run only the first n cases
  --out <dir>                     Output directory (default: benchmarks/out)
  --cases <path>                  Benchmark JSON (default: benchmarks/prompts.json)
  -h, --help

Notes:
  - Bring-your-own-key only. No server default key.
  - Keys are never logged or written into results.
  - Results are only as real as the run you perform; empty out/ is expected until you run with a key.
`);
}

type BenchArgs = {
  provider: LlmProvider;
  model?: string;
  judgeModel?: string;
  baseUrl?: string;
  apiKey?: string;
  limit?: number;
  out: string;
  cases: string;
  help: boolean;
};

function parseArgs(argv: string[]): BenchArgs {
  const args: BenchArgs = {
    provider: "openai",
    out: "benchmarks/out",
    cases: defaultBenchmarkPath(),
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    if (a === "-h" || a === "--help") {
      args.help = true;
      continue;
    }
    if (a === "--provider") {
      args.provider = parseProvider(argv[++i]);
      continue;
    }
    if (a.startsWith("--provider=")) {
      args.provider = parseProvider(a.slice("--provider=".length));
      continue;
    }
    if (a === "--model") {
      args.model = argv[++i];
      continue;
    }
    if (a.startsWith("--model=")) {
      args.model = a.slice("--model=".length);
      continue;
    }
    if (a === "--judge-model") {
      args.judgeModel = argv[++i];
      continue;
    }
    if (a.startsWith("--judge-model=")) {
      args.judgeModel = a.slice("--judge-model=".length);
      continue;
    }
    if (a === "--base-url") {
      args.baseUrl = argv[++i];
      continue;
    }
    if (a.startsWith("--base-url=")) {
      args.baseUrl = a.slice("--base-url=".length);
      continue;
    }
    if (a === "--api-key") {
      args.apiKey = argv[++i];
      continue;
    }
    if (a.startsWith("--api-key=")) {
      args.apiKey = a.slice("--api-key=".length);
      continue;
    }
    if (a === "--limit") {
      args.limit = Number(argv[++i]);
      continue;
    }
    if (a.startsWith("--limit=")) {
      args.limit = Number(a.slice("--limit=".length));
      continue;
    }
    if (a === "--out") {
      args.out = argv[++i]!;
      continue;
    }
    if (a.startsWith("--out=")) {
      args.out = a.slice("--out=".length);
      continue;
    }
    if (a === "--cases") {
      args.cases = argv[++i]!;
      continue;
    }
    if (a.startsWith("--cases=")) {
      args.cases = a.slice("--cases=".length);
      continue;
    }
    throw new Error(`Unknown option: ${a}`);
  }

  return args;
}

async function main(): Promise<void> {
  let args: BenchArgs;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (err) {
    process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
    return;
  }

  if (args.help) {
    printHelp();
    return;
  }

  // Prefer anthropic if only that key is present and provider left default.
  if (
    args.provider === "openai" &&
    !resolveApiKeyFromEnv("openai", args.apiKey) &&
    resolveApiKeyFromEnv("anthropic", args.apiKey)
  ) {
    args.provider = "anthropic";
  }

  const apiKey = resolveApiKeyFromEnv(args.provider, args.apiKey);
  if (!apiKey) {
    process.stderr.write(
      "No API key found. Set PROMPT_FORGE_API_KEY (or OPENAI_API_KEY / ANTHROPIC_API_KEY),\n" +
        "or pass --api-key. Bring-your-own-key only — PromptForge does not ship a default key.\n" +
        "See benchmarks/README.md.\n",
    );
    process.exitCode = 1;
    return;
  }

  const model = args.model?.trim() || defaultModelFor(args.provider);
  const judgeModel = args.judgeModel?.trim() || model;
  const cases = loadBenchmarkCases(args.cases);

  process.stderr.write(
    `Running ${args.limit ? Math.min(args.limit, cases.length) : cases.length} benchmark case(s) via ${args.provider}/${model}…\n`,
  );

  const report = await runBenchmark({
    cases,
    limit: args.limit,
    config: {
      provider: args.provider,
      apiKey,
      model,
      judgeModel,
      baseUrl: args.baseUrl,
    },
    onProgress: ({ index, total, id, ok }) => {
      process.stderr.write(`  [${index}/${total}] ${id} ${ok ? "ok" : "FAIL"}\n`);
    },
  });

  const { jsonPath, mdPath } = writeBenchmarkOutputs(report, args.out);
  process.stderr.write(`Wrote ${jsonPath}\nWrote ${mdPath}\n`);
  if (report.agreementRate != null) {
    process.stderr.write(
      `Agreement rate: ${Math.round(report.agreementRate * 1000) / 10}% (${report.succeeded} succeeded, ${report.failed} failed)\n`,
    );
  }
  if (report.failed > 0 && report.succeeded === 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
