// Mirrors the journal_status Postgres enum (src/lib/db/schema/journal.ts).
export const JOURNAL_STATUSES = ["DRAFT", "COMPLETE", "ARCHIVED"] as const;

export type JournalStatus = (typeof JOURNAL_STATUSES)[number];

// Mirrors the journal_category Postgres enum — the Dec 2026 design
// brief's Notes filters.
export const JOURNAL_CATEGORIES = ["FAITH", "WORK", "CITIES", "LITERATURE", "TECHNOLOGY"] as const;

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number];

export const JOURNAL_CATEGORY_LABELS: Record<JournalCategory, string> = {
  FAITH: "Faith & formation",
  WORK: "Work & vocation",
  CITIES: "Cities & community",
  LITERATURE: "Literature & culture",
  TECHNOLOGY: "Technology & craft",
};

// Loose alias for a Tiptap JSON document, kept dependency-free here so the
// DB layer doesn't need to import the editor package.
export type JournalContent = Record<string, unknown>;
