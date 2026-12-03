"use client";

import { useState, useTransition } from "react";
import { removeShelfBook, updateShelfBookField } from "@/server/actions/site";
import { SHELF_STATUSES, SHELF_STATUS_LABELS, type ShelfBook } from "@/lib/commonplace/shelf";

export function ShelfBookCard({
  book,
  index,
  isOwner,
}: {
  book: ShelfBook;
  index: number;
  isOwner: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [annotation, setAnnotation] = useState(book.annotation);

  return (
    <div className="group">
      {book.coverImageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- external Open Library cover, not a static asset next/image can optimize
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="aspect-[2/3] w-full rounded-sm border border-border object-cover"
          style={{ boxShadow: "var(--note-shadow)" }}
        />
      ) : (
        <div className="flex aspect-[2/3] w-full items-center justify-center rounded-sm border border-border bg-stone/30 p-3 text-center text-xs text-muted">
          {book.title}
        </div>
      )}

      <p className="mt-2 text-sm text-ink">{book.title}</p>
      {book.creator && <p className="text-xs text-muted">{book.creator}</p>}

      {isOwner ? (
        <select
          defaultValue={book.status}
          disabled={isPending}
          onChange={(event) =>
            startTransition(() => updateShelfBookField(index, "status", event.target.value))
          }
          className="mt-1.5 w-full border-b border-border bg-transparent py-0.5 text-xs text-muted focus:border-ink focus:outline-none"
        >
          {SHELF_STATUSES.map((s) => (
            <option key={s} value={s}>
              {SHELF_STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      ) : (
        <p className="mt-1.5 text-xs text-muted">{SHELF_STATUS_LABELS[book.status]}</p>
      )}

      {isOwner ? (
        <input
          type="text"
          value={annotation}
          onChange={(event) => setAnnotation(event.target.value)}
          onBlur={() => {
            if (annotation !== book.annotation) {
              startTransition(() => updateShelfBookField(index, "annotation", annotation));
            }
          }}
          placeholder="A short note…"
          className="mt-1 w-full border-b border-dashed border-border bg-transparent py-0.5 text-xs text-ink placeholder:text-muted focus:border-ink focus:outline-none"
        />
      ) : (
        book.annotation && <p className="mt-1 text-xs text-muted italic">{book.annotation}</p>
      )}

      {isOwner && (
        <button
          type="button"
          onClick={() => startTransition(() => removeShelfBook(index))}
          className="mt-1.5 text-xs text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
        >
          Remove
        </button>
      )}
    </div>
  );
}
