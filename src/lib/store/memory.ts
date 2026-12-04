import type {
  AppStore,
  PromptRecord,
  PromptSummary,
  SavePromptInput,
  SaveSkillforgePackageInput,
  SkillforgePackageRecord,
  SkillforgePackageSummary,
} from "./types";

type MemoryState = {
  promptSeq: number;
  prompts: Map<number, PromptRecord>;
  packageSeq: number;
  packages: Map<number, SkillforgePackageRecord>;
};

const globalForMemory = globalThis as typeof globalThis & {
  __promptforgeMemoryStore?: MemoryState;
};

function state(): MemoryState {
  if (!globalForMemory.__promptforgeMemoryStore) {
    globalForMemory.__promptforgeMemoryStore = {
      promptSeq: 0,
      prompts: new Map(),
      packageSeq: 0,
      packages: new Map(),
    };
  }
  return globalForMemory.__promptforgeMemoryStore;
}

export function createMemoryStore(): AppStore {
  return {
    mode: "memory",

    async health() {
      return { ok: true, mode: "memory", detail: "in-process store (no DATABASE_URL)" };
    },

    async savePrompt(input: SavePromptInput): Promise<PromptRecord> {
      const s = state();
      s.promptSeq += 1;
      const row: PromptRecord = {
        id: s.promptSeq,
        rawPrompt: input.rawPrompt,
        title: input.title,
        industry: input.industry,
        industryId: input.industryId,
        brandName: input.brandName,
        spec: input.spec,
        megaPrompt: input.megaPrompt,
        wordCount: input.wordCount,
        createdAt: new Date(),
      };
      s.prompts.set(row.id, row);
      return row;
    },

    async listPrompts(limit: number): Promise<{ prompts: PromptSummary[]; total: number }> {
      const s = state();
      const all = [...s.prompts.values()].sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
      );
      const prompts = all.slice(0, limit).map((p) => ({
        id: p.id,
        rawPrompt: p.rawPrompt,
        title: p.title,
        industry: p.industry,
        industryId: p.industryId,
        brandName: p.brandName,
        wordCount: p.wordCount,
        createdAt: p.createdAt,
      }));
      return { prompts, total: all.length };
    },

    async getPrompt(id: number): Promise<PromptRecord | null> {
      return state().prompts.get(id) ?? null;
    },

    async deletePrompt(id: number): Promise<boolean> {
      return state().prompts.delete(id);
    },

    async saveSkillforgePackage(
      input: SaveSkillforgePackageInput,
    ): Promise<SkillforgePackageRecord> {
      const s = state();
      s.packageSeq += 1;
      const row: SkillforgePackageRecord = {
        id: s.packageSeq,
        title: input.title,
        brief: input.brief,
        categoryKey: input.categoryKey,
        categoryLabel: input.categoryLabel,
        accepted: input.accepted,
        previewStatus: input.previewStatus,
        graphHash: input.graphHash,
        catalogVersion: input.catalogVersion,
        exportMarkdown: input.exportMarkdown,
        preview: input.preview,
        createdAt: new Date(),
      };
      s.packages.set(row.id, row);
      return row;
    },

    async listSkillforgePackages(limit: number): Promise<SkillforgePackageSummary[]> {
      const all = [...state().packages.values()].sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
      );
      return all.slice(0, limit).map((p) => ({
        id: p.id,
        title: p.title,
        brief: p.brief,
        categoryKey: p.categoryKey,
        categoryLabel: p.categoryLabel,
        accepted: p.accepted,
        previewStatus: p.previewStatus,
        graphHash: p.graphHash,
        catalogVersion: p.catalogVersion,
        createdAt: p.createdAt,
      }));
    },

    async getSkillforgePackage(id: number): Promise<SkillforgePackageRecord | null> {
      return state().packages.get(id) ?? null;
    },
  };
}
