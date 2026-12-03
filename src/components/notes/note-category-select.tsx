"use client";

import { useTransition } from "react";
import { updateNoteCategory } from "@/server/actions/notes";
import { JOURNAL_CATEGORIES, JOURNAL_CATEGORY_LABELS } from "@/lib/journal/constants";

export function NoteCategorySelect({ id, category }: { id: string; category: string | null }) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      defaultValue={category ?? ""}
      disabled={isPending}
      onChange={(event) => startTransition(() => updateNoteCategory(id, event.target.value))}
      className="border-b border-border bg-transparent py-0.5 text-xs text-muted focus:border-ink focus:outline-none"
    >
      <option value="">No category</option>
      {JOURNAL_CATEGORIES.map((c) => (
        <option key={c} value={c}>
          {JOURNAL_CATEGORY_LABELS[c]}
        </option>
      ))}
    </select>
  );
}
