/**
 * Strip secrets from strings before any logging or error surfacing.
 * Never store or return API keys.
 */

const KEY_PATTERNS: RegExp[] = [
  /\bsk-[A-Za-z0-9_-]{8,}\b/g,
  /\bsk-ant-[A-Za-z0-9_-]{8,}\b/g,
  /\bBearer\s+[A-Za-z0-9._\-+=/]{8,}/gi,
  /\bx-api-key\s*[:=]\s*["']?[A-Za-z0-9._\-+=/]{8,}/gi,
  /\bapi[_-]?key\s*[:=]\s*["']?[A-Za-z0-9._\-+=/]{8,}/gi,
];

export function redactSecrets(input: string): string {
  let out = input;
  for (const re of KEY_PATTERNS) {
    out = out.replace(re, "[REDACTED]");
  }
  return out;
}

export function safeErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    return redactSecrets(err.message);
  }
  return redactSecrets(String(err));
}
