# PromptForge GitHub Action (`prompt-lint`)

Composite action that scores agent prompt files with the **local** PromptForge linter. No secrets. No external model calls.

> This action is **not** enabled on PromptForge’s own CI by default. Consumers opt in.

## What it scores

By default:

- `AGENTS.md`
- `CLAUDE.md`
- `.cursor/rules/*.mdc` / `.cursor/rules/*.md`

Each file gets a 0–100 score (structure, constraints, acceptance, verification, clarity) plus fix suggestions. Results go to the job summary and `.promptforge/prompt-lint-report.md`.

## Consumer workflow example

```yaml
# .github/workflows/prompt-lint.yml
name: Prompt lint

on:
  pull_request:
    paths:
      - "AGENTS.md"
      - "CLAUDE.md"
      - ".cursor/rules/**"

permissions:
  contents: read
  pull-requests: write

jobs:
  score:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      # Pin to a tag/commit of Prompt-Forge, or vendor the action.
      - name: Lint prompts
        id: lint
        uses: Jithin-J-Nair/Prompt-Forge/.github/actions/prompt-lint@main
        with:
          paths: "AGENTS.md CLAUDE.md .cursor/rules/*.mdc"
          min-score: "60"
          comment: "true"

      - name: Comment report on PR
        if: github.event_name == 'pull_request'
        uses: actions/github-script@v7
        with:
          script: |
            const fs = require('fs');
            const body = fs.readFileSync('.promptforge/prompt-lint-report.md', 'utf8');
            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.issue.number,
              body,
            });
```

## Inputs

| Input | Default | Meaning |
| --- | --- | --- |
| `paths` | `AGENTS.md CLAUDE.md .cursor/rules/*.mdc .cursor/rules/*.md` | Files to score (missing skipped) |
| `min-score` | `0` | Fail the job when any file scores below this (0 = never fail) |
| `comment` | `true` | Append report to `GITHUB_STEP_SUMMARY` |

## Local equivalent

```bash
npx prompt-forge score AGENTS.md
npx prompt-forge score CLAUDE.md --json
```
