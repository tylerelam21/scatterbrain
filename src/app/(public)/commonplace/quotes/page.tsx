import Link from "next/link";
import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { listPublicBrainItems } from "@/lib/db/queries/brain";
import { EmptyState } from "@/components/empty-state";

// Quotations get their own page, per the design brief — large serif
// text with generous margins, attribution separate from the quote
// itself. Same underlying data as the main Commonplace feed (brain
// items of type QUOTE), just a dedicated reading view for them.
export default async function QuotesPage() {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";
  const owner = await getOwnerUser();
  const items = owner ? await listPublicBrainItems(owner.id) : [];
  const quotes = items.filter((item) => item.type === "QUOTE");

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <Link href="/commonplace" className="text-xs text-muted hover:text-ink">
        ← Commonplace
      </Link>

      <h1 className="font-display mt-6 text-3xl text-ink">Quotations</h1>
      <p className="mt-2 text-sm text-muted">Lines I didn&rsquo;t want to forget, word for word.</p>

      {quotes.length === 0 ? (
        <EmptyState
          message="No quotes saved yet."
          ownerMessage="No quotes yet. Add one from the Commonplace page (type “Quote”)."
          isOwner={isOwner}
          links={[{ href: "/commonplace", label: "Back to Commonplace" }]}
        />
      ) : (
        <div className="mt-12 space-y-16">
          {quotes.map((quote) => (
            <figure key={quote.id} className="border-l-2 border-accent pl-6">
              <blockquote className="font-display text-2xl leading-snug whitespace-pre-wrap text-ink italic">
                “{quote.content}”
              </blockquote>
              {(quote.title || quote.sourceUrl) && (
                <figcaption className="mt-4 text-sm text-muted">
                  —{" "}
                  {quote.sourceUrl ? (
                    <a href={quote.sourceUrl} target="_blank" rel="noreferrer" className="hover:text-ink hover:underline">
                      {quote.title || quote.sourceUrl}
                    </a>
                  ) : (
                    quote.title
                  )}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </main>
  );
}
