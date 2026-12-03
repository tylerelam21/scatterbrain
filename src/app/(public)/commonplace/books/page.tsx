import Link from "next/link";
import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { getShelfBooks } from "@/server/actions/site";
import { EmptyState } from "@/components/empty-state";
import { ShelfBookCard } from "@/components/commonplace/shelf-book-card";

// The full shelf — the main Commonplace page shows the first few as a
// teaser (see "Currently on my shelf" there); this is the complete grid,
// per the design brief's /commonplace/books route. Real books only, no
// star ratings — just title, author, status, and an optional note.
export default async function BooksPage() {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";
  const owner = await getOwnerUser();
  const shelf = owner ? await getShelfBooks(owner.id) : [];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link href="/commonplace" className="text-xs text-muted hover:text-ink">
        ← Commonplace
      </Link>

      <h1 className="font-display mt-6 text-3xl text-ink">The shelf</h1>
      <p className="mt-2 text-sm text-muted">
        What I&rsquo;m reading, what I&rsquo;ve read, and what&rsquo;s worth coming back to.
      </p>

      {shelf.length === 0 ? (
        <EmptyState
          message="Nothing on the shelf yet."
          ownerMessage="Nothing on the shelf yet — add a book from the Commonplace page."
          isOwner={isOwner}
          links={[{ href: "/commonplace", label: "Back to Commonplace" }]}
        />
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {shelf.map((book, index) => (
            <ShelfBookCard key={`${book.title}-${index}`} book={book} index={index} isOwner={isOwner} />
          ))}
        </div>
      )}
    </main>
  );
}
