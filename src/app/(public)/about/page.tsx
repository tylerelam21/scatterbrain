import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { getAppSettings } from "@/lib/db/queries/settings";
import { SITE_CONTENT_KEYS } from "@/lib/site/content-keys";
import { setSiteContentField } from "@/server/actions/site";
import { InlineEditable } from "@/components/home/inline-editable";

const ABOUT_TAGLINE_DEFAULT = "There and back again.";
const ABOUT_BODY_DEFAULT = `I grew up around Alpharetta and Johns Creek, studied Management Information Systems and International Business at UGA in Athens, and started my career in consulting at EY. From there it was sales, project management, field leadership, and operational improvement, until I landed at Terminus Painting for what turned into a formative year.

I managed painting crews and built the internal software for job costing — not because anyone hired a developer, just because the spreadsheet everyone was using was broken and nobody had gotten around to fixing it. I've started more side projects than I can count since then. Most of them go nowhere. That's fine.

My Christian faith shapes how I think about work, vocation, and what's worth building, more than I'm usually able to explain cleanly. I help lead a men's Bible study, and on Monday nights a group of friends and I meet as "the Dinklings" — a joking nod to Tolkien and Lewis's own Inklings — to argue about whatever spiritual, political, or social question is on the table that week. Tim Keller and N.T. Wright sit on my shelf alongside C.S. Lewis, Wendell Berry, Flannery O'Connor, Jane Austen, George Eliot, and Tolkien — Rohan's poetry especially stays with me.

I'm fond of Atlanta, Virginia-Highland especially, and I care more than is strictly useful about what makes a city feel like somewhere instead of anywhere. I'm also fluent in Spanish, which has shaped how I see the world more than anything I studied in school. Say hello if any of this sounds like something worth talking about.`;

const JOURNEY_STOPS = [
  { place: "Alpharetta", note: "Growing up" },
  { place: "Athens", note: "University years" },
  { place: "Atlanta", note: "Life and work" },
];

const WHAT_MATTERS = [
  { title: "Faith & formation", body: "Scripture, church history, and the arguments I keep having with the Dinklings about both." },
  { title: "Work & craftsmanship", body: "Fixing the broken spreadsheet nobody else wanted to touch." },
  { title: "Place & belonging", body: "Atlanta's neighborhoods, and the parts of it most people drive past." },
  { title: "The examined life", body: "Tolkien, political arguments I probably shouldn't start, and whatever book I'm behind on." },
];

// Real content — drafted from Tyler's own brand brief, his to edit
// further (inline here or via Settings), not a placeholder.
export default async function AboutPage() {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";
  const owner = await getOwnerUser();
  const content = owner
    ? await getAppSettings(owner.id, [...SITE_CONTENT_KEYS])
    : ({} as Record<string, string>);

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <p className="text-xs tracking-[0.15em] text-muted uppercase">About / A little background</p>

      <h1 className="font-display mt-2 text-4xl tracking-tight text-ink">
        <InlineEditable
          value={content["home.aboutTagline"] || ABOUT_TAGLINE_DEFAULT}
          editable={isOwner}
          onSave={setSiteContentField.bind(null, "home.aboutTagline")}
          placeholder={ABOUT_TAGLINE_DEFAULT}
          className="block"
        />
      </h1>

      <div className="mt-6 text-lg leading-8 text-muted">
        <InlineEditable
          value={content["home.aboutBody"] || ABOUT_BODY_DEFAULT}
          editable={isOwner}
          onSave={setSiteContentField.bind(null, "home.aboutBody")}
          as="textarea"
          rows={14}
          placeholder={ABOUT_BODY_DEFAULT}
          className="block whitespace-pre-wrap"
        />
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element -- fixed static illustration, not a photo needing next/image optimization */}
      <img
        src="/about/map.webp"
        alt="A hand-drawn map tracing the route from Alpharetta through Athens to Atlanta"
        className="mt-10 block h-auto w-full rounded-lg select-none"
        style={{ boxShadow: "var(--note-shadow)" }}
        draggable={false}
      />

      <div className="mt-6 grid grid-cols-3 gap-4 border-b border-border pb-10 text-sm">
        {JOURNEY_STOPS.map((stop) => (
          <div key={stop.place}>
            <p className="text-ink">{stop.place}</p>
            <p className="text-muted">{stop.note}</p>
          </div>
        ))}
      </div>

      <p className="font-display mt-10 text-xl text-ink italic">A few things that matter to me.</p>
      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
        {WHAT_MATTERS.map((item) => (
          <div key={item.title}>
            <p className="text-ink">{item.title}</p>
            <p className="mt-1 text-sm text-muted">{item.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
