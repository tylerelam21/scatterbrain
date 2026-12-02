interface SiteFooterProps {
  linkedin: string;
  github: string;
}

// Attribution and verified links only — the personal closing note now
// lives in its own centered section above (see ClosingInvitation).
export function SiteFooter({ linkedin, github }: SiteFooterProps) {
  return (
    <footer className="border-t border-border py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <p className="text-ink">Made in Atlanta, Georgia.</p>
        <div className="flex items-center gap-5">
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">
              LinkedIn
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">
              GitHub
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
