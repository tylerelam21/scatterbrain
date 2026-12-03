interface SiteFooterProps {
  linkedin: string;
  github: string;
}

// Attribution and verified links only — the personal closing note now
// lives in its own centered section above (see ClosingInvitation).
// Rendered by the (public) layout, so it ends every public page. Links get
// a 44px-tall hit area (py-3, cancelled by -my-3 so the row doesn't grow).
export function SiteFooter({ linkedin, github }: SiteFooterProps) {
  return (
    <footer className="border-t border-border py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <p className="text-ink">Made in Atlanta, Georgia.</p>
        <div className="flex items-center gap-5">
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="-my-3 inline-block py-3 text-muted hover:text-ink">
              LinkedIn
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="-my-3 inline-block py-3 text-muted hover:text-ink">
              GitHub
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
