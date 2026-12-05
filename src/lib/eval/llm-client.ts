/**
 * Minimal BYOK LLM client for OpenAI- and Anthropic-compatible HTTP APIs.
 * Uses global fetch only — no SDK dependencies.
 * Callers must never log `apiKey` or full request headers.
 */

import { redactSecrets, safeErrorMessage } from "./redact";
import type { ChatMessage, LlmCallResult, LlmConfig, LlmProvider } from "./types";

export type ChatFn = (
  messages: ChatMessage[],
  opts?: { model?: string; temperature?: number; maxTokens?: number },
) => Promise<LlmCallResult>;

const DEFAULT_BASE: Record<LlmProvider, string> = {
  openai: "https://api.openai.com/v1",
  anthropic: "https://api.anthropic.com",
};

const DEFAULT_MODEL: Record<LlmProvider, string> = {
  openai: "gpt-4o-mini",
  anthropic: "claude-3-5-haiku-latest",
};

export function defaultModelFor(provider: LlmProvider): string {
  return DEFAULT_MODEL[provider];
}

export function resolveBaseUrl(config: LlmConfig): string {
  const raw = (config.baseUrl ?? DEFAULT_BASE[config.provider]).trim();
  return raw.replace(/\/+$/, "");
}

function assertKey(apiKey: string): void {
  if (!apiKey || apiKey.trim().length < 8) {
    throw new Error("API key is required (bring-your-own-key).");
  }
}

async function readErrorBody(res: Response): Promise<string> {
  try {
    const text = await res.text();
    return redactSecrets(text.slice(0, 500));
  } catch {
    return "";
  }
}

async function chatOpenAI(
  config: LlmConfig,
  messages: ChatMessage[],
  opts: { model?: string; temperature?: number; maxTokens?: number },
): Promise<LlmCallResult> {
  assertKey(config.apiKey);
  const model = opts.model ?? config.model;
  const base = resolveBaseUrl(config);
  const url = `${base}/chat/completions`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: opts.temperature ?? 0.2,
        max_tokens: opts.maxTokens ?? 1200,
        messages,
      }),
    });
  } catch (err) {
    throw new Error(`OpenAI-compatible request failed: ${safeErrorMessage(err)}`);
  }

  if (!res.ok) {
    const body = await readErrorBody(res);
    throw new Error(
      `OpenAI-compatible API error ${res.status}${body ? `: ${body}` : ""}`,
    );
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
    model?: string;
  };
  const text = data.choices?.[0]?.message?.content?.trim() ?? "";
  if (!text) {
    throw new Error("OpenAI-compatible API returned an empty completion.");
  }
  return {
    text,
    model: data.model ?? model,
    provider: "openai",
  };
}

async function chatAnthropic(
  config: LlmConfig,
  messages: ChatMessage[],
  opts: { model?: string; temperature?: number; maxTokens?: number },
): Promise<LlmCallResult> {
  assertKey(config.apiKey);
  const model = opts.model ?? config.model;
  const base = resolveBaseUrl(config);
  const url = `${base}/v1/messages`;

  const system = messages
    .filter((m) => m.role === "system")
    .map((m) => m.content)
    .join("\n\n");
  const nonSystem = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
      content: m.content,
    }));

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": config.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: opts.maxTokens ?? 1200,
        temperature: opts.temperature ?? 0.2,
        system: system || undefined,
        messages: nonSystem,
      }),
    });
  } catch (err) {
    throw new Error(`Anthropic-compatible request failed: ${safeErrorMessage(err)}`);
  }

  if (!res.ok) {
    const body = await readErrorBody(res);
    throw new Error(
      `Anthropic-compatible API error ${res.status}${body ? `: ${body}` : ""}`,
    );
  }

  const data = (await res.json()) as {
    content?: { type?: string; text?: string }[];
    model?: string;
  };
  const text =
    data.content
      ?.filter((c) => c.type === "text" && c.text)
      .map((c) => c.text)
      .join("\n")
      .trim() ?? "";
  if (!text) {
    throw new Error("Anthropic-compatible API returned an empty completion.");
  }
  return {
    text,
    model: data.model ?? model,
    provider: "anthropic",
  };
}

export function createChatClient(config: LlmConfig): ChatFn {
  const normalized: LlmConfig = {
    ...config,
    apiKey: config.apiKey.trim(),
    model: config.model.trim() || defaultModelFor(config.provider),
    judgeModel:
      config.judgeModel?.trim() ||
      config.model.trim() ||
      defaultModelFor(config.provider),
  };

  return async (messages, opts = {}) => {
    if (normalized.provider === "anthropic") {
      return chatAnthropic(normalized, messages, opts);
    }
    return chatOpenAI(normalized, messages, opts);
  };
}

/** Resolve BYOK key from explicit arg or common env vars (never logged). */
export function resolveApiKeyFromEnv(
  provider: LlmProvider,
  explicit?: string,
): string | undefined {
  if (explicit?.trim()) return explicit.trim();
  const shared = process.env.PROMPT_FORGE_API_KEY?.trim();
  if (shared) return shared;
  if (provider === "anthropic") {
    return process.env.ANTHROPIC_API_KEY?.trim() || undefined;
  }
  return process.env.OPENAI_API_KEY?.trim() || undefined;
}

export function parseProvider(raw: string | undefined): LlmProvider {
  const v = (raw ?? "openai").trim().toLowerCase();
  if (v === "anthropic" || v === "claude") return "anthropic";
  if (v === "openai" || v === "oai") return "openai";
  throw new Error(`Unknown provider "${raw}". Use openai or anthropic.`);
}
