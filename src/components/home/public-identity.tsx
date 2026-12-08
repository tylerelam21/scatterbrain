import Link from "next/link";
import { InlineEditable } from "./inline-editable";
import { setSiteContentField } from "@/server/actions/site";

export const HERO_INTRO_DEFAULT =
  "I'm Tyler. I live in Atlanta, I like building things, and I think about faith and work more than is probably normal.";

interface PublicIdentityProps {
  intro: string;
  editable: boolean;
}

// The hero — a three-line statement headline in the accent olive italic
// on its last line, plus a short intro. The house illustration that used
// to sit beside this moved down into its own About-me section (see
// AboutTeaser) instead of living in the hero.
export function PublicIdentity({ intro, editable }: PublicIdentityProps) {
  return (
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
  );
}
