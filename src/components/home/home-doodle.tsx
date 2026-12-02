// "THE PLACE I CALL HOME" — a small line-art illustration beside the
// hero: a tree, a winding path, two houses, and a pair of birds, with a
// dashed clay trail along the ground. Inline SVG (not a static file) so
// its strokes use currentColor/CSS variables and stay legible in dark
// mode automatically, rather than needing a second recolored asset.
export function HomeDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 170"
      className={className}
      role="img"
      aria-label="A small line drawing of a tree, a path, and two houses"
    >
      <g className="text-ink" stroke="currentColor" fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {/* tree */}
        <path d="M46 150V98" />
        <path d="M46 68c-13 0-20 10-16 20-9 1-13 11-6 18 6 7 19 7 22 0 3 7 16 7 21 1 7-8 1-18-8-19 3-10-4-20-13-20Z" />

        {/* birds */}
        <path d="M232 36q6-7 12 0q6-7 12 0" />
        <path d="M252 48q4-5 8 0q4-5 8 0" />

        {/* ground / path rising from the tree to the houses */}
        <path d="M46 150C100 150 110 112 150 112S196 92 236 92" />

        {/* house one */}
        <path d="M116 150V118L150 94L184 118V150Z" />
        <path d="M138 150V128H162V150" />

        {/* house two, a little further up the rise */}
        <path d="M196 150V104L226 82L256 104V150Z" />
        <path d="M212 134H224V150" />
        <path d="M234 118H248V132H234Z" />
      </g>

      {/* clay dashed trail along the ground */}
      <path
        d="M40 162C100 162 150 148 260 118"
        className="text-clay"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.6"
        strokeDasharray="1 6"
        strokeLinecap="round"
      />

      <text
        x="150"
        y="167"
        textAnchor="middle"
        className="fill-muted"
        style={{ font: "500 9px var(--font-sans), sans-serif", letterSpacing: "0.14em" }}
      >
        THE PLACE I CALL HOME
      </text>
    </svg>
  );
}
