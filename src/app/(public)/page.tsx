import Link from "next/link";
import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { getAppSettings } from "@/lib/db/queries/settings";
import { listProjects } from "@/lib/db/queries/work";
import { listPublicJournalEntries } from "@/lib/db/queries/journal";
import { listPublicBrainItems } from "@/lib/db/queries/brain";
import { SITE_CONTENT_KEYS } from "@/lib/site/content-keys";
import { ABOUT_TAGLINE_DEFAULT, ABOUT_BODY_DEFAULT } from "@/lib/site/about-content";
import { PublicIdentity, HERO_INTRO_DEFAULT } from "@/components/home/public-identity";
import { AboutTeaser } from "@/components/home/about-teaser";
import { LatelyStrip } from "@/components/home/lately-strip";
import { SelectedProjects } from "@/components/home/selected-projects";
import { RecentNotes } from "@/components/home/recent-notes";
import { CommonplaceTiles } from "@/components/home/commonplace-tiles";
import { ClosingInvitation } from "@/components/home/closing-invitation";

// One site, one view: the owner sees exactly what visitors see, just with
// inline editing unlocked (see PublicIdentity/SelectedProjects/
// ClosingInvitation's `editable` prop) — no separate private dashboard to
// maintain. Section order: hero, an About-me teaser (text + the house
// illustration that used to live in the hero), Lately, workshop,
// notebook, commonplace, invitation. The footer comes from the (public)
// layout, shared with every other public page.
export default async function Home() {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";

  const owner = await getOwnerUser();
  const [content, featuredProjects, recentNotes, commonplaceItems] = await Promise.all([
    owner
      ? getAppSettings(owner.id, [...SITE_CONTENT_KEYS])
      : Promise.resolve({} as Record<string, string>),
    listProjects({ isLab: false, publicOnly: true }),
    owner ? listPublicJournalEntries(owner.id, 5) : Promise.resolve([]),
    owner ? listPublicBrainItems(owner.id) : Promise.resolve([]),
  ]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pt-24">
      {isOwner && (
        <Link
          href="/settings"
          className="mb-10 self-start rounded-full border border-border px-4 py-2 text-xs text-muted hover:text-ink"
        >
          Edit homepage text
        </Link>
      )}

      <PublicIdentity intro={content["home.heroIntro"] || HERO_INTRO_DEFAULT} editable={isOwner} />

      <AboutTeaser
        tagline={content["home.aboutTagline"] || ABOUT_TAGLINE_DEFAULT}
        body={content["home.aboutBody"] || ABOUT_BODY_DEFAULT}
      />

      <LatelyStrip body={content["now.body"] ?? ""} />

      <SelectedProjects projects={featuredProjects.filter((p) => p.featured)} editable={isOwner} />

      <RecentNotes notes={recentNotes} />

      <CommonplaceTiles items={commonplaceItems} />

      <ClosingInvitation
        bio={content["home.footerBio"] ?? ""}
        email={content["home.email"] ?? ""}
        editable={isOwner}
      />
    </main>
  );
}
