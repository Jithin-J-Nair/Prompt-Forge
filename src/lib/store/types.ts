import type { EnhancedSpec } from "@/lib/engine/enhancer";
import type { CompositionPreview } from "@/lib/skillforge/types";

export type StoreMode = "postgres" | "memory";

export type PromptRecord = {
  id: number;
  rawPrompt: string;
  title: string;
  industry: string;
  industryId: string;
  brandName: string;
  spec: EnhancedSpec;
  megaPrompt: string;
  wordCount: number;
  createdAt: Date;
};

export type PromptSummary = {
  id: number;
  rawPrompt: string;
  title: string;
  industry: string;
  industryId: string;
  brandName: string;
  wordCount: number;
  createdAt: Date;
};

export type SkillforgePackageRecord = {
  id: number;
  title: string;
  brief: string;
  categoryKey: string;
  categoryLabel: string;
  accepted: boolean;
  previewStatus: string;
  graphHash: string;
  catalogVersion: string;
  exportMarkdown: string;
  preview: CompositionPreview;
  createdAt: Date;
};

export type SkillforgePackageSummary = {
  id: number;
  title: string;
  brief: string;
  categoryKey: string;
  categoryLabel: string;
  accepted: boolean;
  previewStatus: string;
  graphHash: string;
  catalogVersion: string;
  createdAt: Date;
};

export type SavePromptInput = {
  rawPrompt: string;
  title: string;
  industry: string;
  industryId: string;
  brandName: string;
  spec: EnhancedSpec;
  megaPrompt: string;
  wordCount: number;
};

export type SaveSkillforgePackageInput = {
  title: string;
  brief: string;
  categoryKey: string;
  categoryLabel: string;
  accepted: boolean;
  previewStatus: string;
  graphHash: string;
  catalogVersion: string;
  exportMarkdown: string;
  preview: CompositionPreview;
};

export interface AppStore {
  mode: StoreMode;
  health(): Promise<{ ok: boolean; mode: StoreMode; detail?: string }>;
  savePrompt(input: SavePromptInput): Promise<PromptRecord>;
  listPrompts(limit: number): Promise<{ prompts: PromptSummary[]; total: number }>;
  getPrompt(id: number): Promise<PromptRecord | null>;
  deletePrompt(id: number): Promise<boolean>;
  saveSkillforgePackage(input: SaveSkillforgePackageInput): Promise<SkillforgePackageRecord>;
  listSkillforgePackages(limit: number): Promise<SkillforgePackageSummary[]>;
  getSkillforgePackage(id: number): Promise<SkillforgePackageRecord | null>;
}
