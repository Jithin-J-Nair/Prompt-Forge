# PromptForge benchmarks

Committed raw briefs across industry profiles. Use them to measure whether the local 0–100 prompt score agrees with a BYOK judge model on before/after outputs.

## Run (bring-your-own-key)

```bash
# OpenAI-compatible
export PROMPT_FORGE_API_KEY=sk-…
npm run bench

# Anthropic-compatible
export ANTHROPIC_API_KEY=sk-ant-…
npm run bench -- --provider anthropic

# Smoke a couple of cases
npm run bench -- --limit 2 --out benchmarks/out
```

Outputs (gitignored under `benchmarks/out/`):

- `results.json` — full structured report
- `report.md` — markdown summary table

## What it measures

1. Forge each brief into a mega prompt (deterministic, no LLM).
2. Score raw vs forged with the local 0–100 linter.
3. Run raw and forged through your model (plan-style completion).
4. Judge both outputs with a rubric.
5. Report whether local preference agrees with the judge.

## Empty state

`benchmarks/out/` is intentionally empty in git. **Do not commit fabricated scores.** If you have not run the harness with a real key, there are no numbers to publish.
