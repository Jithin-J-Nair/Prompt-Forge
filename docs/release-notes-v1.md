# PromptForge v1.0.0 — release notes draft

Draft for the GitHub Release / npm tag. Owner fills the publish date before shipping.

**Live demo:** [https://prompt-forge-eta-six.vercel.app](https://prompt-forge-eta-six.vercel.app)

## Highlights

- **CLI** — `npx prompt-forge "<brief>"` forges a deterministic twelve-section mega prompt (or award-tier immersive contract) with zero API keys
- **MCP server** — `npx prompt-forge mcp` exposes `forge_prompt`, `list_industries`, and `score_prompt` to Claude Code / Cursor / Claude Desktop
- **Prompt quality score** — local 0–100 linter (structure, constraints, acceptance, verification, clarity) via UI `/score`, CLI `score`, and MCP
- **GitHub Action** — reusable `.github/actions/prompt-lint` composite for consumer repos (not enabled on this repo’s CI by default)
- **Zero-config app** — `npm run dev` / Vercel deploy work without `DATABASE_URL`; optional Postgres for a durable library
- **Award tier** — director-style WebGL build contracts (`--tier award` / `award` subcommand)

## Install

```bash
npx prompt-forge "make a website for a gym"
npx prompt-forge score AGENTS.md
npx prompt-forge mcp
```

## Honest limits

- The forge does **not** call an external LLM
- Award-tier specs raise the ceiling; they do not guarantee Site-of-the-Day results
- No invented star counts, benchmarks, or user metrics in this release

## Upgrade notes

First public `1.0.0` npm package name is `prompt-forge` (binaries: `prompt-forge` and `promptforge`).
