import Link from "next/link";
import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { listJournalEntriesForOwner, listPublicJournalEntries } from "@/lib/db/queries/journal";
import { createNote } from "@/server/actions/notes";
import { EmptyState } from "@/components/empty-state";
import { JOURNAL_CATEGORIES, JOURNAL_CATEGORY_LABELS, type JournalCategory } from "@/lib/journal/constants";

interface NotesPageProps {
  searchParams: Promise<{ category?: string }>;
}

// Public "Notes" — essays, observations, unfinished thoughts. Only
// finished (COMPLETE), visibility=PUBLIC journal entries ever show here;
// see listPublicJournalEntries. Owner can publish a new one right here —
// no separate private app to go write it in. ?category filters the list
// per the design brief's Notes filters; the filter row itself only shows
// once there's more than one category actually in use.
export default async function NotesPage({ searchParams }: NotesPageProps) {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";
  const { category: categoryParam } = await searchParams;
  const activeCategory = (JOURNAL_CATEGORIES as readonly string[]).includes(categoryParam ?? "")
    ? (categoryParam as JournalCategory)
    : undefined;

  const owner = await getOwnerUser();
  const allNotes = owner
    ? isOwner
      ? await listJournalEntriesForOwner(owner.id)
      : await listPublicJournalEntries(owner.id)
    : [];
  const notes = activeCategory ? allNotes.filter((n) => n.category === activeCategory) : allNotes;

  const categoriesPresent = [
    ...new Set(allNotes.map((n) => n.category).filter(Boolean)),
  ] as JournalCategory[];

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-display text-3xl text-ink">Notes</h1>
      <p className="mt-2 text-sm text-muted">
        Essays, observations, and unfinished thoughts — no pressure to publish on a schedule.
      </p>

      {isOwner && (
        <form action={createNote} className="mt-8 space-y-2 border-b border-border pb-8">
          <input
            type="text"
            name="title"
            placeholder="Title"
            className="block w-full border-b border-border bg-transparent py-1 text-lg text-ink placeholder:text-muted focus:border-ink focus:outline-none"
          />
          <textarea
            name="body"
            rows={4}
            placeholder="Write something…"
            className="block w-full resize-none bg-transparent py-1 text-sm text-ink placeholder:text-muted focus:outline-none"
          />
          <div className="flex items-center justify-between">
            <select
              name="category"
              defaultValue=""
              className="border-b border-border bg-transparent py-1 text-xs text-muted focus:border-ink focus:outline-none"
            >
              <option value="">No category</option>
              {JOURNAL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {JOURNAL_CATEGORY_LABELS[c]}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-paper hover:bg-accent"
            >
              Publish note
            </button>
          </div>
        </form>
      )}

      {categoriesPresent.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <Link
            href="/notes"
            className={!activeCategory ? "text-ink underline underline-offset-4" : "text-muted hover:text-ink"}
          >
            All
          </Link>
          {categoriesPresent.map((c) => (
            <Link
              key={c}
              href={`/notes?category=${c}`}
              className={
                activeCategory === c ? "text-ink underline underline-offset-4" : "text-muted hover:text-ink"
              }
            >
              {JOURNAL_CATEGORY_LABELS[c]}
            </Link>
          ))}
        </div>
      )}

      {notes.length === 0 ? (
        <EmptyState
          message="No notes published yet."
          ownerMessage="No published notes yet. Write your first one above."
          isOwner={isOwner}
          links={[{ href: "/about", label: "Read about me" }, { href: "/work", label: "See my work" }]}
        />
      ) : (
        <div className="mt-10 divide-y divide-border">
          {notes.map((note) => (
            <Link key={note.id} href={`/notes/${note.id}`} className="block py-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-lg text-ink">
                  {note.title || "Untitled"}
                  {isOwner && note.visibility !== "PUBLIC" && (
                    <span className="ml-2 text-xs font-normal text-muted">
                      · {note.status === "COMPLETE" ? "Unpublished" : "Draft"}
                    </span>
                  )}
                </p>
                <span className="shrink-0 text-xs text-muted">
                  {new Date(note.journalDate).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              {note.category && (
                <p className="mt-1 text-xs tracking-wide text-muted uppercase">
                  {JOURNAL_CATEGORY_LABELS[note.category as JournalCategory]}
                </p>
              )}
              {note.plainText && (
                <p className="mt-1 line-clamp-2 text-sm text-muted">{note.plainText}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
