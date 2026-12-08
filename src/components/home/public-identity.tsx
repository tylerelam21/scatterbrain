import Link from "next/link";
import { InlineEditable } from "./inline-editable";
import { setSiteContentField } from "@/server/actions/site";
import { LivingIllustration } from "./living-illustration";

export const HERO_INTRO_DEFAULT =
  "I'm Tyler. I live in Atlanta, I like building things, and I think about faith and work more than is probably normal.";

interface PublicIdentityProps {
  intro: string;
  editable: boolean;
}

// The hero — a three-line statement headline with the last line in the
// accent olive italic, a short intro, and a line-art illustration (not a
// photo) anchoring the page, per the Dec 2026 design brief's split hero.
// An uploaded hero photo never actually rendered here successfully
// (blocked by a storage CORS issue the whole time it existed), so this
// replaces that slot rather than sitting alongside it. The illustration
// itself (public/home/house-illustration-vignette.png) is a commissioned
// line-art drawing of Tyler's actual house, with a transparent background
// so it reads as printed on the page rather than a framed photo — no
// card, border, or shadow around it.
export function PublicIdentity({ intro, editable }: PublicIdentityProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-14 sm:grid-cols-[1.1fr_0.9fr] sm:gap-16">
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

      <div className="mx-auto w-[260px] sm:mx-0 sm:w-full sm:max-w-[420px]">
        <LivingIllustration
          src="/home/house-illustration-vignette.png"
          alt="A line-art illustration of Tyler's house"
          width={900}
          height={480}
          priority
        />
        <p className="mt-6 text-center text-[11px] tracking-[0.25em] text-olive/80 uppercase">
          A place in the world.
        </p>
      </div>
    </div>
  );
}
