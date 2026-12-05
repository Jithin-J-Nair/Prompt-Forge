# Changelog

All notable changes to PromptForge are documented here.

## [1.0.0] — Unreleased

### Added

- Publishable npm package `prompt-forge` with `npx prompt-forge` / `npx promptforge` binaries
- MCP stdio server (`prompt-forge mcp`) with tools `forge_prompt`, `list_industries`, `score_prompt`, `eval_prompt`
- Deterministic prompt quality scorer (0–100) — CLI `score`, UI `/score`, MCP `score_prompt`
- BYOK before/after eval — UI `/eval`, CLI `eval`, MCP `eval_prompt`, harness `npm run bench` + `benchmarks/prompts.json`
- Composite GitHub Action `.github/actions/prompt-lint` for consumer repos
- CI `npm pack` CLI smoke step; Actions pinned to commit SHAs
- Docs: `docs/mcp.md`, `docs/publishing.md`, `docs/prompt-lint-action.md`, `docs/release-notes-v1.md`, `ROADMAP.md`, `benchmarks/README.md`
- Additional good-first-issue drafts in `docs/good-first-issues.md`
- Live demo link: https://prompt-forge-eta-six.vercel.app

### Notes

- Optional `DATABASE_URL` remains optional for durable library storage
- Forge / score / MCP list+forge paths make no model network calls; eval/bench call only the user-keyed API
- API keys for eval are never logged or stored; no server-side default key
