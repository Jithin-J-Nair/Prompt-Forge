# Skill packages

> **Also in this folder:** [`promptforge/SKILL.md`](promptforge/SKILL.md) is a Claude Code / Cursor **agent skill** (YAML frontmatter + instructions) for drafting PromptForge-style 12-section build specs offline. It is **not** a SkillForge catalog package and does not use `skill.schema.json`.

Published SkillForge skills live in the runtime catalog (`src/lib/skillforge/catalog*.ts`) and must validate against [`skill.schema.json`](skill.schema.json).

Each skill includes all 13 expertise sections:

Identity, Mission, Principles, Mental Models, Decision Frameworks, Best Practices, Anti Patterns, Review Criteria, Quality Metrics, Acceptance Criteria, Output Contract, Examples, Failure States.

Catalog v1.4.2 applies depth enrichment so roles are playbooks—not empty job titles. Permissive GitHub skill packs (MIT/Apache/CC0) were studied and **adapted** into SkillForge’s 13-section contract (never pasted). WebGL/GSAP uses CloudAI-X + greensock research. See `knowledge/license-audit.md`. Skill text is advisory and never an authorization grant.
