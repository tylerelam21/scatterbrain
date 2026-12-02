import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { getAppSettings } from "@/lib/db/queries/settings";
import { SITE_CONTENT_KEYS } from "@/lib/site/content-keys";
import { setSiteContentField } from "@/server/actions/site";
import { InlineEditable } from "@/components/home/inline-editable";

const ABOUT_TAGLINE_DEFAULT = "There and back again.";
const ABOUT_BODY_DEFAULT = `I grew up around Alpharetta and Johns Creek, studied Management Information Systems and International Business at UGA in Athens, and started my career in consulting at EY. From there I moved through sales, project management, field leadership, and operational improvement — eventually landing at Terminus Painting, where I spent a formative year learning how a growing business actually works from the inside.

I'm drawn to building — identifying a gap, a clumsy process, something nobody's bothered to fix — more than climbing toward a title. At Terminus I managed painting crews and built internal software for job costing; outside of work I've started more side projects than I can count. The thread running through all of it is less "operations guy" or "software engineer" and more just: someone who likes making useful things.

My Christian faith shapes how I think about work, vocation, and what's actually worth building. I help lead a men's Bible study, and on Monday nights a group of friends and I meet as "the Dinklings" — a joking nod to Tolkien and Lewis's own Inklings — to dig into whatever spiritual, political, or social question is on the table that week. Tim Keller and N.T. Wright sit on my shelf alongside C.S. Lewis, Wendell Berry, Flannery O'Connor, Jane Austen, George Eliot, and Tolkien — Rohan's poetry especially stays with me.

I'm fond of Atlanta, Virginia-Highland especially, and genuinely care about its neighborhoods, its history, and what makes a city feel like somewhere rather than anywhere. I'm also fluent in Spanish and care about immigrant communities and cross-cultural life — not as a professional specialty, just as something that's shaped how I see the world. This site is where all of that lives in one place — not a résumé, just an honest record of what I'm building, reading, and thinking about. If any of it resonates, say hello.`;

const JOURNEY_STOPS = [
  { place: "Alpharetta", note: "Growing up" },
  { place: "Athens", note: "University years" },
  { place: "Atlanta", note: "Life and work" },
];

const WHAT_MATTERS = [
  { title: "Faith & formation", body: "Christianity, Scripture, theology, and the life of the church." },
  { title: "Work & craftsmanship", body: "Good work, useful businesses, and building things that last." },
  { title: "Place & belonging", body: "Atlanta, neighborhoods, immigration, and community." },
  { title: "The examined life", body: "Literature, history, philosophy, and good conversation." },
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
