import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { getJournalEntryById } from "@/lib/db/queries/journal";
import { updateNoteField, updateNoteVisibility, deleteNote } from "@/server/actions/notes";
import { InlineEditable } from "@/components/home/inline-editable";
import { NoteCategorySelect } from "@/components/notes/note-category-select";
import { JOURNAL_CATEGORY_LABELS, type JournalCategory } from "@/lib/journal/constants";

export default async function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";
  const { id } = await params;

  const owner = await getOwnerUser();
  const entry = owner ? await getJournalEntryById(owner.id, id) : null;
  if (!entry) notFound();
  if (!isOwner && (entry.visibility !== "PUBLIC" || entry.status !== "COMPLETE")) notFound();

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <div className="flex items-center justify-between">
        <Link href="/notes" className="text-xs text-muted hover:text-ink">
          ← All notes
        </Link>
        {isOwner && (
          <div className="flex items-center gap-4">
            <form
              action={updateNoteVisibility.bind(null, entry.id, entry.visibility === "PUBLIC" ? "PRIVATE" : "PUBLIC")}
            >
              <button type="submit" className="text-xs text-muted hover:text-ink">
                {entry.visibility === "PUBLIC" ? "Unpublish" : "Publish"}
              </button>
            </form>
            <form action={deleteNote.bind(null, entry.id)}>
              <button type="submit" className="text-xs text-muted hover:text-ink">
                Delete
              </button>
            </form>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span>
          {new Date(entry.journalDate).toLocaleDateString(undefined, {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        {isOwner && entry.visibility !== "PUBLIC" && <span>Unpublished</span>}
        {isOwner ? (
          <NoteCategorySelect id={entry.id} category={entry.category} />
        ) : (
          entry.category && (
            <span className="tracking-wide uppercase">
              {JOURNAL_CATEGORY_LABELS[entry.category as JournalCategory]}
            </span>
          )
        )}
      </div>

      <h1 className="font-display mt-2 text-4xl tracking-tight text-ink">
        <InlineEditable
          value={entry.title ?? ""}
          editable={isOwner}
          onSave={updateNoteField.bind(null, entry.id, "title")}
          placeholder="Untitled"
        />
      </h1>

      <div className="mt-10 text-lg leading-8 text-muted">
        {isOwner ? (
          <InlineEditable
            value={entry.plainText}
            editable
            onSave={updateNoteField.bind(null, entry.id, "body")}
            as="textarea"
            rows={12}
            placeholder="Write something…"
            className="block whitespace-pre-wrap"
          />
        ) : (
          entry.plainText
            .split(/\n{2,}/)
            .map((paragraph) => paragraph.trim())
            .filter(Boolean)
            .map((paragraph, i) => (
              <p key={i} className="mt-4 first:mt-0">
                {paragraph}
              </p>
            ))
        )}
      </div>
    </main>
  );
}
