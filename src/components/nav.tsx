import Link from "next/link";
import type { Session } from "next-auth";
import { signIn, signOut } from "@/lib/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNavToggle } from "@/components/mobile-nav-toggle";
import { NavLink } from "@/components/nav-link";

// "You are here": underline (not colour alone — WCAG 1.4.1) in the accent.
const current = "text-ink underline decoration-accent decoration-1 underline-offset-[6px]";
const currentMobile = "text-accent underline decoration-1 underline-offset-[6px]";
// Mobile menu rows are 44px tall (Apple HIG's minimum touch target) and
// stacked with no gap, so the whole row is tappable rather than just the
// word — about the same rhythm as before, with no dead space between links.
const mobileLink = "block py-2.5 transition-colors hover:text-accent";

// The site's five public sections (see the brand/IA brief) — the same ones
// a visitor sees are what the owner sees too; there's no separate private
// dashboard anymore. Calendar is the one owner-only exception, appended
// below rather than mixed into this shared list.
const coreLinks = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/notes", label: "Notes" },
  { href: "/commonplace", label: "Commonplace" },
  { href: "/now", label: "Now" },
];

export function Nav({ session }: { session: Session | null }) {
  const isOwner = session?.user?.role === "OWNER";

  return (
    <header className="relative z-50 border-b border-border bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
        <Link href="/" className="flex shrink-0 items-center gap-3 text-sm tracking-tight text-ink">
          tyler elam.
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-6 text-sm font-light text-muted">
            {coreLinks.map((link) => (
              <NavLink key={link.href} href={link.href} className="transition-colors hover:text-ink" activeClassName={current}>
                {link.label}
              </NavLink>
            ))}
            {isOwner && (
              <NavLink href="/calendar" className="transition-colors hover:text-ink" activeClassName={current}>
                Calendar
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-3 text-xs text-muted">
            {isOwner && (
              <NavLink href="/settings" className="transition-colors hover:text-ink" activeClassName={current}>
                Settings
              </NavLink>
            )}
            {session?.user ? (
              <form
                action={async () => {
                  "use server";
                  await signOut();
                }}
              >
                <button type="submit" className="transition-colors hover:text-ink">
                  Sign out
                </button>
              </form>
            ) : (
              <form
                action={async () => {
                  "use server";
                  await signIn("google");
                }}
              >
                <button type="submit" className="transition-colors hover:text-ink">
                  Sign in
                </button>
              </form>
            )}
            <ThemeToggle />
          </div>
        </div>

        <MobileNavToggle>
          <nav className="-my-2.5 flex flex-col text-ink">
            {coreLinks.map((link) => (
              <NavLink key={link.href} href={link.href} className={mobileLink} activeClassName={currentMobile}>
                {link.label}
              </NavLink>
            ))}
            {isOwner && (
              <NavLink href="/calendar" className={mobileLink} activeClassName={currentMobile}>
                Calendar
              </NavLink>
            )}
            {isOwner && (
              <NavLink href="/settings" className={mobileLink} activeClassName={currentMobile}>
                Settings
              </NavLink>
            )}
          </nav>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-2 text-sm text-muted">
            {session?.user ? (
              <form
                action={async () => {
                  "use server";
                  await signOut();
                }}
              >
                <button type="submit" className="min-h-11 pr-4 transition-colors hover:text-ink">
                  Sign out
                </button>
              </form>
            ) : (
              <form
                action={async () => {
                  "use server";
                  await signIn("google");
                }}
              >
                <button type="submit" className="min-h-11 pr-4 transition-colors hover:text-ink">
                  Sign in
                </button>
              </form>
            )}
            <ThemeToggle className="-mr-3.5 inline-flex h-11 w-11 items-center justify-center" />
          </div>
        </MobileNavToggle>
      </div>
    </header>
  );
}
