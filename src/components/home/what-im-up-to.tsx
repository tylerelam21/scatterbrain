import Link from "next/link";

interface WhatImUpToProps {
  reading: string | null;
  listening: string;
  working: string | null;
  aroundAtlanta: string;
}

type RowKey = "reading" | "listening" | "working" | "aroundAtlanta";

const ROW_LABELS: Record<RowKey, string> = {
  reading: "Reading",
  listening: "Listening to",
  working: "Working on",
  aroundAtlanta: "Around Atlanta",
};

// A compact, plain-text pulse of what's actually current — four short
// lines, not a mission statement. Every value is pulled from content
// that already exists elsewhere (the Commonplace shelf and fields, and
// the /now page), so there's nothing new to maintain just for this.
export function WhatImUpTo({ reading, listening, working, aroundAtlanta }: WhatImUpToProps) {
  const values: Record<RowKey, string | null> = { reading, listening: listening || null, working, aroundAtlanta: aroundAtlanta || null };
  const rows = (Object.keys(ROW_LABELS) as RowKey[]).filter((key) => !!values[key]);
  if (rows.length === 0) return null;

  return (
    <section className="mt-16 border-t border-border pt-8">
      <h2 className="text-xs tracking-[0.15em] text-muted uppercase">What I&rsquo;m up to</h2>
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map((key) => (
          <div key={key} className="flex flex-wrap gap-x-2">
            <dt className="text-muted">{ROW_LABELS[key]}:</dt>
            <dd className="text-ink">{values[key]}</dd>
          </div>
        ))}
      </dl>
      <Link href="/now" className="mt-3 inline-block text-xs text-muted hover:text-ink">
        More about now →
      </Link>
    </section>
  );
}
