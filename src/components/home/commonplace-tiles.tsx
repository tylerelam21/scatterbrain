import Link from "next/link";

interface CommonplaceTileItem {
  id: string;
  title: string | null;
  content: string;
  type: string;
}

const TYPE_LABELS: Record<string, string> = {
  THOUGHT: "Thought",
  IDEA: "Idea",
  QUESTION: "Question",
  QUOTE: "Quote",
  PLACE: "Place",
  RECOMMENDATION: "Recommendation",
  PROJECT_IDEA: "Project idea",
  OTHER: "Note",
};

// Three colorful typographic tiles, per the Dec 2026 design brief — a
// palette distinct from the rest of the page, used only here. Real
// public Commonplace items only (whatever's actually been added), never
// invented examples; the section just doesn't render without at least
// one.
const TILE_STYLES = [
  { background: "#34464d", color: "#eee9da" },
  { background: "#e4dac1", color: "#514c3d" },
  { background: "#697056", color: "#f3f0e7" },
];

export function CommonplaceTiles({ items }: { items: CommonplaceTileItem[] }) {
  if (items.length === 0) return null;

  return (
    <section className="mt-16 border-t border-border pt-8">
      <p className="text-xs tracking-[0.15em] text-muted uppercase">03 / The commonplace</p>
      <h2 className="font-display mt-2 text-2xl text-ink">A collection of things worth keeping.</h2>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.slice(0, 3).map((item, index) => (
          <Link
            key={item.id}
            href="/commonplace"
            className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg p-6 text-center transition-opacity hover:opacity-90"
            style={TILE_STYLES[index % TILE_STYLES.length]}
          >
            <p className="font-display text-xl leading-snug whitespace-pre-wrap">{item.title || item.content}</p>
            <p className="mt-3 text-xs tracking-[0.1em] uppercase opacity-70">
              {TYPE_LABELS[item.type] ?? item.type}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
