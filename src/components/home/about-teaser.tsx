import Link from "next/link";
import { LivingIllustration } from "./living-illustration";

interface AboutTeaserProps {
  body: string;
}

// A homepage teaser for the About page — just the opening paragraph of
// the real bio there (home.aboutBody), paired with the house illustration
// that used to sit in the hero. No separate headline or tagline here; the
// paragraph speaks for itself. Editing that content happens on /about or
// Settings, not here, so this section is read-only.
export function AboutTeaser({ body }: AboutTeaserProps) {
  const firstParagraph = body.split("\n\n")[0] ?? body;

  return (
    <section className="mt-20 grid grid-cols-1 items-center gap-10 border-t border-border pt-16 sm:grid-cols-[0.9fr_1.1fr] sm:gap-16">
      <div className="mx-auto w-[260px] sm:mx-0 sm:w-full sm:max-w-[420px]">
        <LivingIllustration
          src="/home/house-illustration-vignette.png"
          alt="A line-art illustration of Tyler's house"
          width={900}
          height={480}
        />
        <p className="mt-4 text-center text-[11px] tracking-[0.2em] text-muted uppercase">
          Home, Virginia-Highland.
        </p>
      </div>

      <div>
        <p className="max-w-md text-base leading-7 text-muted">{firstParagraph}</p>
        <Link
          href="/about"
          className="mt-4 inline-block text-sm text-ink underline decoration-1 underline-offset-4 hover:text-accent"
        >
          More about me →
        </Link>
      </div>
    </section>
  );
}
