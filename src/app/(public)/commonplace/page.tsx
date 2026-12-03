import Link from "next/link";
import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { listBrainItemsForOwner, listPublicBrainItems } from "@/lib/db/queries/brain";
import { getAppSettings } from "@/lib/db/queries/settings";
import { SITE_CONTENT_KEYS } from "@/lib/site/content-keys";
import { getShelfBooks, removeShelfBook, setSiteContentField } from "@/server/actions/site";
import { removeCommonplaceItem, updateCommonplaceItemVisibility } from "@/server/actions/commonplace";
import { InlineEditable } from "@/components/home/inline-editable";
import { AddShelfBookForm } from "@/components/commonplace/add-shelf-book-form";
import { AddCommonplaceItemForm } from "@/components/commonplace/add-item-form";
import type { BrainItemType } from "@/lib/brain/constants";
import { EmptyState } from "@/components/empty-state";

const TYPE_LABELS: Record<BrainItemType, string> = {
  THOUGHT: "Thought",
  IDEA: "Idea",
  QUESTION: "Question",
  QUOTE: "Quote",
  PLACE: "Place",
  RECOMMENDATION: "Recommendation",
  PROJECT_IDEA: "Project idea",
  OTHER: "Note",
};

// Public "Commonplace" — books, quotations, music, films, organizations,
// articles, ideas worth keeping. The curated list below is pulled from
// Ideas (brain items) marked Public; the "personal details" strip above it
// (shelf, listening, places) is the bit of real character the brand brief
// asked for, stored directly in appSettings rather than a new table.
export default async function CommonplacePage() {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";
  const owner = await getOwnerUser();

  const [items, shelf, content] = owner
    ? await Promise.all([
        isOwner ? listBrainItemsForOwner(owner.id) : listPublicBrainItems(owner.id),
        getShelfBooks(owner.id),
        getAppSettings(owner.id, [...SITE_CONTENT_KEYS]),
      ])
    : [[], [], {} as Record<string, string>];

  const hasPersonalDetails =
    isOwner || shelf.length > 0 || !!content["commonplace.listening"] || !!content["commonplace.places"];

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-display text-3xl text-ink">Commonplace</h1>
      <p className="mt-2 text-sm text-muted">
        Books, quotations, music, films, organizations, and ideas worth keeping.
      </p>

      {hasPersonalDetails && (
        <section className="mt-10 space-y-8 border-y border-border py-8">
          <div>
            <div className="flex items-baseline justify-between">
              <h2 className="text-xs tracking-wide text-muted uppercase">Currently on my shelf</h2>
              {shelf.length > 0 && (
                <Link href="/commonplace/books" className="text-xs text-muted hover:text-ink">
                  See full shelf →
                </Link>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-start gap-4">
              {shelf.map((book, i) => i < 6 && (
                <div key={`${book.title}-${i}`} className="group relative w-20 shrink-0">
                  {book.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- external Open Library cover, not a static asset next/image can optimize
                    <img
                      src={book.coverImageUrl}
                      alt={book.title}
                      className="h-28 w-20 rounded-sm border border-border object-cover"
                      style={{ boxShadow: "var(--note-shadow)" }}
                    />
                  ) : (
                    <div className="flex h-28 w-20 items-center justify-center rounded-sm border border-border bg-stone/30 p-2 text-center text-[10px] text-muted">
                      {book.title}
                    </div>
                  )}
                  <p className="mt-1.5 truncate text-[11px] text-muted" title={book.title}>
                    {book.title}
                  </p>
                  {isOwner && (
                    <form action={removeShelfBook.bind(null, i)} className="absolute -top-2 -right-2">
                      <button
                        type="submit"
                        aria-label={`Remove ${book.title}`}
                        className="flex h-5 w-5 items-center justify-center rounded-full border border-border bg-paper text-[11px] text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
                      >
                        ×
                      </button>
                    </form>
                  )}
                </div>
              ))}
              {isOwner && (
                <div className="w-36 pt-1">
                  <AddShelfBookForm />
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xs tracking-wide text-muted uppercase">Often listening to</h2>
              <div className="mt-2 text-sm text-ink">
                <InlineEditable
                  value={content["commonplace.listening"] || ""}
                  editable={isOwner}
                  onSave={setSiteContentField.bind(null, "commonplace.listening")}
                  placeholder="Pinegrove, Hiss Golden Messenger, NPR's Tiny Desk…"
                />
              </div>
            </div>
            <div>
              <h2 className="text-xs tracking-wide text-muted uppercase">Places I care about</h2>
              <div className="mt-2 text-sm text-ink">
                <InlineEditable
                  value={content["commonplace.places"] || ""}
                  editable={isOwner}
                  onSave={setSiteContentField.bind(null, "commonplace.places")}
                  placeholder="Atlanta, Athens, the Blue Ridge foothills…"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {isOwner && <AddCommonplaceItemForm />}

      {items.some((item) => item.type === "QUOTE") && (
        <div className="mt-6 flex justify-end">
          <Link href="/commonplace/quotes" className="text-xs text-muted hover:text-ink">
            See all quotations →
          </Link>
        </div>
      )}

      {items.length === 0 ? (
        <EmptyState
          message="Nothing saved here yet."
          ownerMessage="Nothing saved yet. Add your first thought, quote or link above."
          isOwner={isOwner}
          links={[{ href: "/about", label: "Read about me" }, { href: "/notes", label: "Browse notes" }]}
        />
      ) : (
        <div className="mt-10 divide-y divide-border">
          {items.map((item) => (
            <div key={item.id} className="group py-6">
              <div className="flex gap-4">
                {item.imageUrl && (
                  <a
                    href={item.sourceUrl ?? undefined}
                    target={item.sourceUrl ? "_blank" : undefined}
                    rel={item.sourceUrl ? "noreferrer" : undefined}
                    className="shrink-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- external cover/og:image, not a static asset next/image can optimize */}
                    <img
                      src={item.imageUrl}
                      alt={item.title ?? ""}
                      className="h-20 w-20 rounded-sm border border-border object-cover"
                      style={{ boxShadow: "var(--note-shadow)" }}
                    />
                  </a>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-ink">
                      {item.content}
                      {isOwner && item.visibility !== "PUBLIC" && (
                        <span className="ml-2 text-xs font-normal text-muted">· Unpublished</span>
                      )}
                    </p>
                    <span className="flex shrink-0 items-center gap-3 text-xs text-muted">
                      {TYPE_LABELS[item.type as BrainItemType] ?? item.type}
                      {isOwner && (
                        <>
                          <form
                            action={updateCommonplaceItemVisibility.bind(
                              null,
                              item.id,
                              item.visibility === "PUBLIC" ? "PRIVATE" : "PUBLIC",
                            )}
                          >
                            <button
                              type="submit"
                              className="opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
                            >
                              {item.visibility === "PUBLIC" ? "Unpublish" : "Publish"}
                            </button>
                          </form>
                          <form action={removeCommonplaceItem.bind(null, item.id)}>
                            <button
                              type="submit"
                              className="opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
                            >
                              Remove
                            </button>
                          </form>
                        </>
                      )}
                    </span>
                  </div>

                  {(item.title || item.sourceUrl) &&
                    (item.sourceUrl ? (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-block text-xs text-muted hover:text-ink hover:underline"
                      >
                        {item.title || item.sourceUrl}
                      </a>
                    ) : (
                      <p className="mt-1 text-xs text-muted">{item.title}</p>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
