import Link from "next/link";
import { LivingIllustration } from "./living-illustration";

// A homepage-specific introduction, distinct from the fuller bio on
// /about rather than a truncated copy of it — short enough to sit next
// to the illustration, grounded in the same real facts (Terminus
// Painting, the job-costing spreadsheet) without just repeating the
// /about page's opening paragraph verbatim.
const ABOUT_TEASER_DEFAULT =
  "I grew up just outside Atlanta, studied business in Athens, and spent a few years in consulting before deciding a few painting crews and a broken spreadsheet needed me more. I've been building things, in one form or another, ever since.";

// A homepage teaser for the About page, paired with the house
// illustration that used to sit in the hero. Editing the fuller bio
// happens on /about or Settings; this is its own short, hardcoded intro
// rather than a dynamic excerpt of that text.
export function AboutTeaser() {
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
          There and back again.
        </p>
      </div>

      <div>
        <p className="max-w-md text-base leading-7 text-muted">{ABOUT_TEASER_DEFAULT}</p>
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
