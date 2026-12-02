// Mirrors the project_status Postgres enum (src/lib/db/schema/work.ts).
// The underlying enum values are unchanged (no migration) — only the
// *display* labels shift toward the new identity's Built/In progress/
// Exploring vocabulary.
export const PROJECT_STATUSES = ["LIVE", "IN_PROGRESS", "EXPERIMENT", "ARCHIVED"] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  LIVE: "Built",
  IN_PROGRESS: "In progress",
  EXPERIMENT: "Exploring",
  ARCHIVED: "Archived",
};

// Mirrors the project_category Postgres enum. Lab projects (isLab=true)
// are always "Experiment" in the UI regardless of this field — see
// categoryLabel below.
export const PROJECT_CATEGORIES = ["PROFESSIONAL", "INDEPENDENT"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  PROFESSIONAL: "Professional work",
  INDEPENDENT: "Independent project",
};

// isLab implies "Experiment" without needing the category column set;
// otherwise an unset category just shows nothing, same as an unset tagline.
export function projectCategoryLabel(isLab: boolean, category: string | null): string | null {
  if (isLab) return "Experiment";
  return category ? (PROJECT_CATEGORY_LABELS[category as ProjectCategory] ?? category) : null;
}

// Same loose alias pattern as Journal — dependency-free here so the DB
// layer doesn't need to import the editor package.
export type ProjectContent = Record<string, unknown>;
