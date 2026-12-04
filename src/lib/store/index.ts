import { isDatabaseConfigured } from "@/db";
import { createMemoryStore } from "./memory";
import { createPostgresStore } from "./postgres";
import type { AppStore, StoreMode } from "./types";

export type { AppStore, StoreMode, PromptRecord, PromptSummary } from "./types";

const globalForStore = globalThis as typeof globalThis & {
  __promptforgeAppStore?: AppStore;
};

export function getStoreMode(): StoreMode {
  return isDatabaseConfigured() ? "postgres" : "memory";
}

/** Resolve the active store. Postgres when DATABASE_URL is set; otherwise in-memory. */
export function getStore(): AppStore {
  const mode = getStoreMode();
  const existing = globalForStore.__promptforgeAppStore;
  if (existing && existing.mode === mode) return existing;

  const store = mode === "postgres" ? createPostgresStore() : createMemoryStore();
  if (process.env.NODE_ENV !== "production") {
    globalForStore.__promptforgeAppStore = store;
  }
  return store;
}
