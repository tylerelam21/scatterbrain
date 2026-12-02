// A one-line pulse of "what's going on right now" between the hero and
// the work — the excerpt is the real /now body's first sentence, never
// invented copy, and the whole strip just doesn't render without one.
export function LatelyStrip({ body }: { body: string }) {
  const excerpt = body.split(/\n{2,}/)[0]?.trim().split(/(?<=[.!?])\s/)[0];
  if (!excerpt) return null;

  return (
    <section className="mt-16 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-border py-5 text-sm">
      <span className="text-xs tracking-[0.15em] text-muted uppercase">Lately</span>
      <span className="text-ink">{excerpt}</span>
    </section>
  );
}
