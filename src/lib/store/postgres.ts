import { desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { prompts, skillforgePackages } from "@/db/schema";
import type { EnhancedSpec } from "@/lib/engine/enhancer";
import type { CompositionPreview } from "@/lib/skillforge/types";
import type {
  AppStore,
  PromptRecord,
  SavePromptInput,
  SaveSkillforgePackageInput,
  SkillforgePackageRecord,
} from "./types";

function toPromptRecord(row: typeof prompts.$inferSelect): PromptRecord {
  return {
    id: row.id,
    rawPrompt: row.rawPrompt,
    title: row.title,
    industry: row.industry,
    industryId: row.industryId,
    brandName: row.brandName,
    spec: row.spec as unknown as EnhancedSpec,
    megaPrompt: row.megaPrompt,
    wordCount: row.wordCount,
    createdAt: row.createdAt,
  };
}

function toPackageRecord(row: typeof skillforgePackages.$inferSelect): SkillforgePackageRecord {
  return {
    id: row.id,
    title: row.title,
    brief: row.brief,
    categoryKey: row.categoryKey,
    categoryLabel: row.categoryLabel,
    accepted: row.accepted,
    previewStatus: row.previewStatus,
    graphHash: row.graphHash,
    catalogVersion: row.catalogVersion,
    exportMarkdown: row.exportMarkdown,
    preview: row.preview as unknown as CompositionPreview,
    createdAt: row.createdAt,
  };
}

export function createPostgresStore(): AppStore {
  return {
    mode: "postgres",

    async health() {
      try {
        const db = getDb();
        await db.execute(sql`select 1`);
        return { ok: true, mode: "postgres" };
      } catch (err) {
        return {
          ok: false,
          mode: "postgres",
          detail: err instanceof Error ? err.message : "database unreachable",
        };
      }
    },

    async savePrompt(input: SavePromptInput): Promise<PromptRecord> {
      const db = getDb();
      const [row] = await db
        .insert(prompts)
        .values({
          rawPrompt: input.rawPrompt,
          title: input.title,
          industry: input.industry,
          industryId: input.industryId,
          brandName: input.brandName,
          spec: input.spec as unknown as Record<string, unknown>,
          megaPrompt: input.megaPrompt,
          wordCount: input.wordCount,
        })
        .returning();
      return toPromptRecord(row);
    },

    async listPrompts(limit: number) {
      const db = getDb();
      const rows = await db
        .select({
          id: prompts.id,
          rawPrompt: prompts.rawPrompt,
          title: prompts.title,
          industry: prompts.industry,
          industryId: prompts.industryId,
          brandName: prompts.brandName,
          wordCount: prompts.wordCount,
          createdAt: prompts.createdAt,
        })
        .from(prompts)
        .orderBy(desc(prompts.createdAt))
        .limit(limit);

      const [agg] = await db.select({ total: sql<number>`count(*)::int` }).from(prompts);
      return { prompts: rows, total: agg?.total ?? rows.length };
    },

    async getPrompt(id: number): Promise<PromptRecord | null> {
      const db = getDb();
      const [row] = await db.select().from(prompts).where(eq(prompts.id, id)).limit(1);
      return row ? toPromptRecord(row) : null;
    },

    async deletePrompt(id: number): Promise<boolean> {
      const db = getDb();
      const [row] = await db
        .delete(prompts)
        .where(eq(prompts.id, id))
        .returning({ id: prompts.id });
      return Boolean(row);
    },

    async saveSkillforgePackage(
      input: SaveSkillforgePackageInput,
    ): Promise<SkillforgePackageRecord> {
      const db = getDb();
      const [row] = await db
        .insert(skillforgePackages)
        .values({
          title: input.title,
          brief: input.brief,
          categoryKey: input.categoryKey,
          categoryLabel: input.categoryLabel,
          accepted: input.accepted,
          previewStatus: input.previewStatus,
          graphHash: input.graphHash,
          catalogVersion: input.catalogVersion,
          exportMarkdown: input.exportMarkdown,
          preview: input.preview as unknown as Record<string, unknown>,
        })
        .returning();
      return toPackageRecord(row);
    },

    async listSkillforgePackages(limit: number) {
      const db = getDb();
      const rows = await db
        .select({
          id: skillforgePackages.id,
          title: skillforgePackages.title,
          brief: skillforgePackages.brief,
          categoryKey: skillforgePackages.categoryKey,
          categoryLabel: skillforgePackages.categoryLabel,
          accepted: skillforgePackages.accepted,
          previewStatus: skillforgePackages.previewStatus,
          graphHash: skillforgePackages.graphHash,
          catalogVersion: skillforgePackages.catalogVersion,
          createdAt: skillforgePackages.createdAt,
        })
        .from(skillforgePackages)
        .orderBy(desc(skillforgePackages.createdAt))
        .limit(limit);
      return rows;
    },

    async getSkillforgePackage(id: number): Promise<SkillforgePackageRecord | null> {
      const db = getDb();
      const [row] = await db
        .select()
        .from(skillforgePackages)
        .where(eq(skillforgePackages.id, id))
        .limit(1);
      return row ? toPackageRecord(row) : null;
    },
  };
}
