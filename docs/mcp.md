# PromptForge MCP server

Expose the forge and prompt scorer to Claude Code, Cursor, Claude Desktop, or any MCP client over **stdio**. No API keys. No network calls at runtime.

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

## Cursor

Add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (user):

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
