import Link from "next/link";
import { InlineEditable } from "./inline-editable";
import { setSiteContentField } from "@/server/actions/site";

export const HERO_INTRO_DEFAULT =
  "I live in Atlanta, build things for a living and for fun, and think about faith and work more than is probably normal.";

interface PublicIdentityProps {
  intro: string;
  editable: boolean;
}

// The hero — a simple greeting and a short, conversational intro, not a
// branded three-line manifesto. The house illustration that used to sit
// beside this moved down into its own About-me section (see AboutTeaser)
// instead of living in the hero.
export function PublicIdentity({ intro, editable }: PublicIdentityProps) {
  return (
    <div>
      <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">Atlanta, Georgia</p>

      <h1 className="font-display mt-4 text-4xl tracking-tight text-ink sm:text-5xl">
        Hi, I&rsquo;m Tyler.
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
          See what I&rsquo;ve built →
        </Link>
        <Link href="/about" className="text-muted underline decoration-1 underline-offset-4 hover:text-ink">
          More about me →
        </Link>
      </div>
    </div>
  );
}
