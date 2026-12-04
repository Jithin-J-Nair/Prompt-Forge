/**
 * Deterministic prompt quality linter.
 * Pure local heuristics — no network, no LLM.
 */

export type ScoreDimensionId =
  | "structure"
  | "constraints"
  | "acceptance"
  | "verification"
  | "clarity";

export type ScoreSuggestion = {
  dimension: ScoreDimensionId;
  severity: "high" | "medium" | "low";
  message: string;
  fix: string;
};

export type DimensionScore = {
  id: ScoreDimensionId;
  label: string;
  score: number; // 0–100
  weight: number;
  notes: string[];
};

export type PromptScoreResult = {
  score: number; // 0–100 weighted
  grade: "A" | "B" | "C" | "D" | "F";
  dimensions: DimensionScore[];
  suggestions: ScoreSuggestion[];
  stats: {
    chars: number;
    words: number;
    lines: number;
    headings: number;
  };
};

const WEIGHTS: Record<ScoreDimensionId, number> = {
  structure: 0.25,
  constraints: 0.2,
  acceptance: 0.2,
  verification: 0.2,
  clarity: 0.15,
};

function clamp(n: number, lo = 0, hi = 100): number {
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

function gradeFor(score: number): PromptScoreResult["grade"] {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 55) return "D";
  return "F";
}

function countMatches(text: string, re: RegExp): number {
  const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
  return [...text.matchAll(new RegExp(re.source, flags))].length;
}

function scoreStructure(text: string): { score: number; notes: string[]; suggestions: ScoreSuggestion[] } {
  const notes: string[] = [];
  const suggestions: ScoreSuggestion[] = [];
  let score = 20;

  const headings = countMatches(text, /^#{1,3}\s+.+/m);
  const numbered = countMatches(text, /^\s*\d+[.)]\s+/m);
  const bullets = countMatches(text, /^\s*[-*+]\s+/m);
  const hasRole = /\b(you are|role:|act as|senior|agent)\b/i.test(text);
  const hasMission = /\b(mission|goal|objective|build|implement|create)\b/i.test(text);
  const sections =
    countMatches(text, /^##\s+/m) ||
    countMatches(text, /═{8,}|─{8,}|#{3,}/);

  if (headings >= 3 || sections >= 3) {
    score += 35;
    notes.push("Has clear section headings.");
  } else if (headings >= 1 || numbered >= 4) {
    score += 20;
    notes.push("Some structure present (headings or numbered steps).");
  } else {
    suggestions.push({
      dimension: "structure",
      severity: "high",
      message: "Prompt lacks sectioned structure.",
      fix: "Add ## Role, ## Requirements, ## Deliverables, ## Definition of Done headings.",
    });
  }

  if (hasRole) {
    score += 15;
    notes.push("Defines an agent/role.");
  } else {
    suggestions.push({
      dimension: "structure",
      severity: "medium",
      message: "No explicit role for the agent.",
      fix: "Open with “You are a senior … who …” so the model knows the posture.",
    });
  }

  if (hasMission) {
    score += 15;
    notes.push("States a mission or build goal.");
  }

  if (bullets + numbered >= 6) {
    score += 15;
    notes.push("Uses lists for scannable requirements.");
  } else if (text.trim().length > 400) {
    suggestions.push({
      dimension: "structure",
      severity: "low",
      message: "Long prose without lists is hard for agents to execute.",
      fix: "Convert requirements into bullet or numbered lists.",
    });
  }

  return { score: clamp(score), notes, suggestions };
}

function scoreConstraints(text: string): { score: number; notes: string[]; suggestions: ScoreSuggestion[] } {
  const notes: string[] = [];
  const suggestions: ScoreSuggestion[] = [];
  let score = 15;

  const must = countMatches(text, /\b(must|required|non-negotiable|shall)\b/gi);
  const never = countMatches(text, /\b(never|do not|don't|forbidden|avoid|no lorem)\b/gi);
  const stack = /\b(next\.?js|react|typescript|tailwind|three\.?js|postgres|drizzle)\b/i.test(text);
  const tokens = /\b(token|palette|spacing|typeface|font|radius)\b/i.test(text);
  const a11y = /\b(a11y|accessibility|prefers-reduced-motion|aria-|keyboard)\b/i.test(text);

  if (must >= 3) {
    score += 25;
    notes.push("Uses hard requirement language (must / required).");
  } else if (must >= 1) {
    score += 12;
  } else {
    suggestions.push({
      dimension: "constraints",
      severity: "high",
      message: "Few hard constraints — agents will invent defaults.",
      fix: "Add a short “Non-negotiables” list with MUST / NEVER lines.",
    });
  }

  if (never >= 2) {
    score += 20;
    notes.push("Includes negative constraints (never / forbidden).");
  } else {
    suggestions.push({
      dimension: "constraints",
      severity: "medium",
      message: "Missing anti-patterns / forbidden behaviors.",
      fix: "Add NEVER lines (e.g. no lorem ipsum, no fake metrics, no purple glow defaults).",
    });
  }

  if (stack) {
    score += 15;
    notes.push("Names a technical stack.");
  } else {
    suggestions.push({
      dimension: "constraints",
      severity: "medium",
      message: "Stack not specified.",
      fix: "Pin framework, language, and styling choices the agent must use.",
    });
  }

  if (tokens) {
    score += 10;
    notes.push("Mentions design tokens or typography.");
  }
  if (a11y) {
    score += 15;
    notes.push("Calls out accessibility constraints.");
  } else {
    suggestions.push({
      dimension: "constraints",
      severity: "low",
      message: "No accessibility requirements.",
      fix: "Require keyboard navigation, focus rings, and prefers-reduced-motion collapse.",
    });
  }

  return { score: clamp(score), notes, suggestions };
}

function scoreAcceptance(text: string): { score: number; notes: string[]; suggestions: ScoreSuggestion[] } {
  const notes: string[] = [];
  const suggestions: ScoreSuggestion[] = [];
  let score = 10;

  const hasDod =
    /\b(definition of done|acceptance criteria|done when|pass\/fail|checklist)\b/i.test(text);
  const checkboxes = countMatches(text, /^\s*[-*]\s*\[[ xX]\]/m);
  const measurable = countMatches(
    text,
    /\b(\d+%|≥\s*\d+|>=\s*\d+|lighthouse|fps|wcag|axe|0 (serious|critical))\b/gi,
  );
  const deliverables = countMatches(text, /\b(deliverable|output|artifact|ship|export)\b/gi);

  if (hasDod) {
    score += 35;
    notes.push("Includes definition of done / acceptance language.");
  } else {
    suggestions.push({
      dimension: "acceptance",
      severity: "high",
      message: "No definition of done.",
      fix: "Add a ## Definition of Done section with checklist items the agent must pass.",
    });
  }

  if (checkboxes >= 3 || measurable >= 2) {
    score += 30;
    notes.push("Acceptance items look checkable or measurable.");
  } else {
    suggestions.push({
      dimension: "acceptance",
      severity: "medium",
      message: "Acceptance criteria are not measurable.",
      fix: "Use checkboxes or numeric gates (Lighthouse ≥ 90, 0 axe critical, …).",
    });
  }

  if (deliverables >= 2) {
    score += 25;
    notes.push("Names deliverables / outputs.");
  } else if (deliverables >= 1) {
    score += 12;
  } else {
    suggestions.push({
      dimension: "acceptance",
      severity: "medium",
      message: "Deliverables are vague.",
      fix: "List exact files/routes/components the agent must produce.",
    });
  }

  return { score: clamp(score), notes, suggestions };
}

function scoreVerification(text: string): { score: number; notes: string[]; suggestions: ScoreSuggestion[] } {
  const notes: string[] = [];
  const suggestions: ScoreSuggestion[] = [];
  let score = 10;

  const hasVerify =
    /\b(verify|self-?qa|test|lint|typecheck|playwright|screenshot|audit|re-?score)\b/i.test(text);
  const hasLoop = /\b(loop|until|re-?(run|build|score|check)|max \d+ rounds)\b/i.test(text);
  const hasCommands = countMatches(text, /```[\s\S]*?```/g) + countMatches(text, /\bnpm run\b/gi);
  const hasBrowser = /\b(browser|screenshot|lighthouse|axe|keyboard path)\b/i.test(text);

  if (hasVerify) {
    score += 30;
    notes.push("Mentions verification / QA steps.");
  } else {
    suggestions.push({
      dimension: "verification",
      severity: "high",
      message: "No verification loop.",
      fix: "Require build + lint + a short self-QA checklist before claiming done.",
    });
  }

  if (hasLoop) {
    score += 25;
    notes.push("Describes an iterate-until-pass loop.");
  } else {
    suggestions.push({
      dimension: "verification",
      severity: "medium",
      message: "Verification is one-shot, not a loop.",
      fix: "Tell the agent to fix failures and re-run checks (cap rounds).",
    });
  }

  if (hasCommands >= 1) {
    score += 20;
    notes.push("Includes runnable commands or code fences.");
  } else {
    suggestions.push({
      dimension: "verification",
      severity: "medium",
      message: "No concrete commands to run.",
      fix: "Paste exact commands: `npm run build`, `npm run lint`, etc.",
    });
  }

  if (hasBrowser) {
    score += 15;
    notes.push("Includes browser / a11y / visual checks.");
  }

  return { score: clamp(score), notes, suggestions };
}

function scoreClarity(text: string): { score: number; notes: string[]; suggestions: ScoreSuggestion[] } {
  const notes: string[] = [];
  const suggestions: ScoreSuggestion[] = [];
  let score = 40;

  const words = text.trim().split(/\s+/).filter(Boolean);
  const vague = countMatches(
    text,
    /\b(beautiful|nice|modern|stunning|world-?class|amazing|etc\.?|something like| somehow|maybe|TBD|TODO|lorem)\b/gi,
  );
  const hedges = countMatches(text, /\b(might|perhaps|possibly|feel free|if you want)\b/gi);
  const brand = /\b(brand|named?|call(ed)?\s+[A-Z][A-Za-z0-9]+)\b/.test(text);
  const specificNouns = countMatches(
    text,
    /\b(page|route|component|section|hero|CTA|schema|endpoint|shader|camera)\b/gi,
  );

  if (words.length < 40) {
    score -= 25;
    suggestions.push({
      dimension: "clarity",
      severity: "high",
      message: "Prompt is very short — high ambiguity.",
      fix: "Expand with role, constraints, pages, and a definition of done (or forge a brief first).",
    });
  } else if (words.length < 120) {
    score -= 10;
    notes.push("Compact prompt — ensure critical constraints are not missing.");
  } else {
    score += 15;
    notes.push("Sufficient length for an executable contract.");
  }

  if (vague >= 3) {
    score -= 20;
    suggestions.push({
      dimension: "clarity",
      severity: "high",
      message: "Vague adjectives without craft constraints.",
      fix: "Replace “beautiful/modern” with concrete rules (composition, type, motion, forbidden patterns).",
    });
  } else if (vague >= 1) {
    score -= 8;
  } else {
    score += 10;
    notes.push("Low vague-adjective density.");
  }

  if (hedges >= 2) {
    score -= 10;
    suggestions.push({
      dimension: "clarity",
      severity: "medium",
      message: "Hedging language weakens the contract.",
      fix: "Prefer MUST / NEVER over “feel free” / “maybe”.",
    });
  }

  if (specificNouns >= 8) {
    score += 15;
    notes.push("Uses concrete product nouns (pages, components, routes).");
  } else if (specificNouns < 3) {
    suggestions.push({
      dimension: "clarity",
      severity: "medium",
      message: "Few concrete UI/system nouns.",
      fix: "Name pages, components, and data entities explicitly.",
    });
  }

  if (brand) {
    score += 10;
    notes.push("Mentions brand or naming.");
  }

  return { score: clamp(score), notes, suggestions };
}

/** Score a prompt string with deterministic heuristics. */
export function scorePrompt(raw: string): PromptScoreResult {
  const text = raw ?? "";
  const trimmed = text.trim();
  const lines = trimmed ? trimmed.split(/\n/).length : 0;
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  const headings = countMatches(trimmed, /^#{1,6}\s+/m);

  if (!trimmed) {
    return {
      score: 0,
      grade: "F",
      dimensions: (Object.keys(WEIGHTS) as ScoreDimensionId[]).map((id) => ({
        id,
        label: id,
        score: 0,
        weight: WEIGHTS[id],
        notes: ["Empty prompt."],
      })),
      suggestions: [
        {
          dimension: "structure",
          severity: "high",
          message: "Prompt is empty.",
          fix: "Paste a build prompt, or forge one from a one-line brief first.",
        },
      ],
      stats: { chars: 0, words: 0, lines: 0, headings: 0 },
    };
  }

  const structure = scoreStructure(trimmed);
  const constraints = scoreConstraints(trimmed);
  const acceptance = scoreAcceptance(trimmed);
  const verification = scoreVerification(trimmed);
  const clarity = scoreClarity(trimmed);

  const dimensions: DimensionScore[] = [
    { id: "structure", label: "Structure", score: structure.score, weight: WEIGHTS.structure, notes: structure.notes },
    { id: "constraints", label: "Constraints", score: constraints.score, weight: WEIGHTS.constraints, notes: constraints.notes },
    { id: "acceptance", label: "Acceptance", score: acceptance.score, weight: WEIGHTS.acceptance, notes: acceptance.notes },
    { id: "verification", label: "Verification", score: verification.score, weight: WEIGHTS.verification, notes: verification.notes },
    { id: "clarity", label: "Clarity", score: clarity.score, weight: WEIGHTS.clarity, notes: clarity.notes },
  ];

  const suggestions = [
    ...structure.suggestions,
    ...constraints.suggestions,
    ...acceptance.suggestions,
    ...verification.suggestions,
    ...clarity.suggestions,
  ].sort((a, b) => {
    const rank = { high: 0, medium: 1, low: 2 };
    return rank[a.severity] - rank[b.severity];
  });

  const weighted = dimensions.reduce((sum, d) => sum + d.score * d.weight, 0);
  const score = clamp(weighted);

  return {
    score,
    grade: gradeFor(score),
    dimensions,
    suggestions,
    stats: {
      chars: trimmed.length,
      words,
      lines,
      headings,
    },
  };
}

/** Pretty-print a score for CLI / Action comments. */
export function formatPromptScoreReport(result: PromptScoreResult, title = "Prompt quality score"): string {
  const lines: string[] = [
    `## ${title}`,
    "",
    `**Score: ${result.score}/100 (grade ${result.grade})**`,
    "",
    `| Dimension | Score | Weight |`,
    `| --- | ---: | ---: |`,
  ];
  for (const d of result.dimensions) {
    lines.push(`| ${d.label} | ${d.score} | ${Math.round(d.weight * 100)}% |`);
  }
  lines.push(
    "",
    `Stats: ${result.stats.words} words · ${result.stats.lines} lines · ${result.stats.headings} headings`,
    "",
  );
  if (result.suggestions.length) {
    lines.push("### Suggestions", "");
    for (const s of result.suggestions.slice(0, 12)) {
      lines.push(`- **[${s.severity}] ${s.dimension}:** ${s.message}`);
      lines.push(`  - Fix: ${s.fix}`);
    }
    lines.push("");
  } else {
    lines.push("No high-priority suggestions — contract looks executable.", "");
  }
  return lines.join("\n");
}
