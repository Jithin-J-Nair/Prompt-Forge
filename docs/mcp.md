# PromptForge MCP server

Expose the forge, prompt scorer, and optional BYOK eval to Claude Code, Cursor, Claude Desktop, or any MCP client over **stdio**.

`forge_prompt`, `list_industries`, and `score_prompt` need **no API keys** and make **no network calls**. `eval_prompt` uses a bring-your-own-key from the MCP server environment (`PROMPT_FORGE_API_KEY` or `OPENAI_API_KEY` / `ANTHROPIC_API_KEY`) and only calls the user-configured model API.

## Start

```bash
npx prompt-forge mcp
```

Tools:

| Tool | Args | Result |
| --- | --- | --- |
| `forge_prompt` | `brief` (required), `tier?` (`standard`\|`award`), `format?` (`mega`\|`claude`\|`agents`\|`cursor`) | Forged prompt + brand/industry metadata |
| `list_industries` | _(none)_ | Industry id + label list |
| `score_prompt` | `prompt` | 0–100 score, dimensions, suggestions, markdown report |
| `eval_prompt` | `brief` (required), `provider?`, `model?`, `judgeModel?`, `baseUrl?` | Before/after eval + agreement; key from env only |

## Cursor

Add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (user):

```json
{
  "mcpServers": {
    "prompt-forge": {
      "command": "npx",
      "args": ["-y", "prompt-forge", "mcp"],
      "env": {
        "PROMPT_FORGE_API_KEY": "sk-…-optional-for-eval_prompt-only"
      }
    }
  }
}
```

Omit `env` if you only need forge/score tools.

## Claude Code

```bash
claude mcp add prompt-forge -- npx -y prompt-forge mcp
```

Or in `.mcp.json`:

```json
{
  "mcpServers": {
    "prompt-forge": {
      "command": "npx",
      "args": ["-y", "prompt-forge", "mcp"]
    }
  }
}
```

## Claude Desktop

Edit Claude Desktop config (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "prompt-forge": {
      "command": "npx",
      "args": ["-y", "prompt-forge", "mcp"]
    }
  }
}
```

Restart Claude Desktop after saving.

## Local checkout (dev)

From a clone with dependencies installed:

```json
{
  "mcpServers": {
    "prompt-forge": {
      "command": "npx",
      "args": ["tsx", "src/cli/promptforge.ts", "mcp"],
      "cwd": "/absolute/path/to/Prompt-Forge"
    }
  }
}
```

## Example prompts to the agent

- “Use forge_prompt for `make a website for a gym` in award tier.”
- “List industries PromptForge knows.”
- “Score this AGENTS.md and suggest fixes.”
- “Run eval_prompt on `make a website for a gym` and tell me if the local score agrees with the judge.”
