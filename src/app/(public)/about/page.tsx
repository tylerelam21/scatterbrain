import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { getAppSettings } from "@/lib/db/queries/settings";
import { SITE_CONTENT_KEYS } from "@/lib/site/content-keys";
import { ABOUT_TAGLINE_DEFAULT, ABOUT_BODY_DEFAULT } from "@/lib/site/about-content";
import { setSiteContentField } from "@/server/actions/site";
import { InlineEditable } from "@/components/home/inline-editable";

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
