# Changelog

All notable changes to PromptForge are documented here.

## [1.0.0] — Unreleased

### Added

- Publishable npm package `prompt-forge` with `npx prompt-forge` / `npx promptforge` binaries
- MCP stdio server (`prompt-forge mcp`) with tools `forge_prompt`, `list_industries`, `score_prompt`
- Deterministic prompt quality scorer (0–100) — CLI `score`, UI `/score`, MCP `score_prompt`
- Composite GitHub Action `.github/actions/prompt-lint` for consumer repos
- Docs: `docs/mcp.md`, `docs/publishing.md`, `docs/prompt-lint-action.md`, `docs/release-notes-v1.md`, `ROADMAP.md`
- Additional good-first-issue drafts in `docs/good-first-issues.md`
- Live demo link: https://prompt-forge-eta-six.vercel.app

### Notes

- Optional `DATABASE_URL` remains optional for durable library storage
- No telemetry or runtime third-party network calls in the forge/MCP/scorer paths
