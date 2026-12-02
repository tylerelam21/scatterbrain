import Link from "next/link";

export interface EmptyStateLink {
  href: string;
  label: string;
}

// What a section shows when it has nothing in it yet. A bare "Nothing
// published yet." is a dead end, so visitors also get one or two places
// worth going instead, and the owner gets a pointer to the control that adds
// the first item. Lead `links` with About, which always has content, so the
// first suggestion never lands on another empty page.
export function EmptyState({
  message,
  ownerMessage,
  isOwner = false,
  links = [],
  className = "mt-10",
}: {
  message: string;
  ownerMessage?: string;
  isOwner?: boolean;
  links?: EmptyStateLink[];
  className?: string;
}) {
  if (isOwner) {
    return <p className={`${className} text-sm text-muted`}>{ownerMessage ?? message}</p>;
  }

  return (
    <div className={className}>
      <p className="text-sm text-muted">{message}</p>
      {links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className={`inline-block py-2.5 underline decoration-1 underline-offset-4 ${
                i === 0 ? "text-ink hover:text-accent" : "text-muted hover:text-ink"
              }`}
            >
              {link.label} →
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
