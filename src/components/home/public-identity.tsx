import Link from "next/link";
import { InlineEditable } from "./inline-editable";
import { setSiteContentField } from "@/server/actions/site";
import { HomeDoodle } from "./home-doodle";

export const HERO_INTRO_DEFAULT =
  "I'm Tyler. I live in Atlanta, enjoy making useful things, and spend a good deal of time thinking about faith, work, and the places we call home.";

interface PublicIdentityProps {
  intro: string;
  editable: boolean;
}

// The hero — a three-line statement headline with the last line in the
// accent olive italic, a short intro, and a small line-art illustration
// (not a photo) anchoring the page, per the Dec 2026 design brief's split
// hero. An uploaded hero photo never actually rendered here successfully
// (blocked by a storage CORS issue the whole time it existed), so this
// replaces that slot rather than sitting alongside it.
export function PublicIdentity({ intro, editable }: PublicIdentityProps) {
  return (
    <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-12">
      <div>
        <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">Atlanta, Georgia</p>

        <h1 className="font-display mt-4 text-5xl leading-[1.08] tracking-tight text-ink sm:text-6xl">
          Building things.
          <br />
          Exploring ideas.
          <br />
          <em className="text-accent">Investing in people.</em>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-7 text-muted">
          <InlineEditable
            value={intro}
            editable={editable}
            onSave={setSiteContentField.bind(null, "home.heroIntro")}
            as="textarea"
            rows={3}
            placeholder="A short intro paragraph"
            className="block"
          />
        </p>

        <div className="mt-6 flex items-center gap-8 text-sm">
          <Link href="/work" className="text-ink underline decoration-1 underline-offset-4 hover:text-accent">
            Explore my work →
          </Link>
          <Link href="/about" className="text-muted underline decoration-1 underline-offset-4 hover:text-ink">
            A little more about me →
          </Link>
        </div>
      </div>

      <HomeDoodle className="mx-auto h-auto w-[220px] shrink-0 sm:mx-0 sm:w-[280px]" />
    </div>
  );
}
