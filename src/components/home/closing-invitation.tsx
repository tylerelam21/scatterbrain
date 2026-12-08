import { InlineEditable } from "./inline-editable";
import { setSiteContentField } from "@/server/actions/site";

const INVITATION_DEFAULT = "I like hearing about what other people are working on more than I probably should.";

interface ClosingInvitationProps {
  bio: string;
  email: string;
  editable: boolean;
}

// Centered closing note, split from the footer proper — the footer is
// just attribution/links now (see SiteFooter). No aphorism-style headline
// here on purpose; the bio line and a plain "say hello" are enough.
export function ClosingInvitation({ bio, email, editable }: ClosingInvitationProps) {
  if (!email && !editable) return null;

  return (
    <section className="mt-20 border-t border-border py-16 text-center">
      <p className="mx-auto max-w-md text-sm text-muted">
        <InlineEditable
          value={bio}
          editable={editable}
          onSave={setSiteContentField.bind(null, "home.footerBio")}
          placeholder={INVITATION_DEFAULT}
          className="block"
        />
      </p>
      {email && (
        <a
          href={`mailto:${email}`}
          className="mt-4 inline-block text-sm text-ink underline decoration-1 underline-offset-4 hover:text-accent"
        >
          Say hello ↗
        </a>
      )}
    </section>
  );
}
