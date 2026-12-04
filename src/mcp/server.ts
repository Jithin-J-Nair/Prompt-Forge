/**
 * PromptForge MCP server (stdio).
 * Start via: npx prompt-forge mcp
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import {
  forgePromptTool,
  listIndustriesTool,
  scorePromptTool,
} from "./tools";

const TOOLS = [
  {
    name: "forge_prompt",
    description:
      "Forge a deterministic website build prompt from a one-line brief. No LLM is called. Tiers: standard | award. Formats: mega | claude | agents | cursor.",
    inputSchema: {
      type: "object" as const,
      properties: {
        brief: {
          type: "string",
          description: "One-line project brief (3–400 chars)",
        },
        tier: {
          type: "string",
          description: "standard (default) or award",
          enum: ["standard", "award"],
        },
        format: {
          type: "string",
          description: "Export format (default mega)",
          enum: ["mega", "claude", "agents", "cursor"],
        },
      },
      required: ["brief"],
    },
  },
  {
    name: "list_industries",
    description:
      "List PromptForge industry profiles the forge can classify briefs into.",
    inputSchema: {
      type: "object" as const,
      properties: {},
    },
  },
  {
    name: "score_prompt",
    description:
      "Score any prompt 0–100 with deterministic local heuristics (structure, constraints, acceptance, verification, clarity) and actionable fix suggestions. No network.",
    inputSchema: {
      type: "object" as const,
      properties: {
        prompt: {
          type: "string",
          description: "Full prompt text to lint",
        },
      },
      required: ["prompt"],
    },
  },
];

export async function startMcpServer(): Promise<void> {
  const server = new Server(
    { name: "prompt-forge", version: "1.0.0" },
    { capabilities: { tools: {} } },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: TOOLS,
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const name = request.params.name;
    const args = (request.params.arguments ?? {}) as Record<string, unknown>;

    try {
      if (name === "forge_prompt") {
        const result = forgePromptTool({
          brief: String(args.brief ?? ""),
          tier: args.tier != null ? String(args.tier) : undefined,
          format: args.format != null ? String(args.format) : undefined,
        });
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      if (name === "list_industries") {
        const result = listIndustriesTool();
        return {
          content: [{ type: "text" as const, text: JSON.stringify(result, null, 2) }],
        };
      }

      if (name === "score_prompt") {
        const result = scorePromptTool({ prompt: String(args.prompt ?? "") });
        return {
          content: [
            { type: "text" as const, text: result.report },
            {
              type: "text" as const,
              text: JSON.stringify(
                {
                  score: result.score,
                  grade: result.grade,
                  dimensions: result.dimensions,
                  suggestions: result.suggestions,
                  stats: result.stats,
                },
                null,
                2,
              ),
            },
          ],
        };
      }

      return {
        content: [{ type: "text" as const, text: `Unknown tool: ${name}` }],
        isError: true,
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        content: [{ type: "text" as const, text: message }],
        isError: true,
      };
    }
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
}
