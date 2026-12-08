import Link from "next/link";
import { auth } from "@/lib/auth";
import { getOwnerUser } from "@/lib/db/queries/users";
import { getAppSettings } from "@/lib/db/queries/settings";
import { listProjects } from "@/lib/db/queries/work";
import { listPublicJournalEntries } from "@/lib/db/queries/journal";
import { listPublicBrainItems } from "@/lib/db/queries/brain";
import { SITE_CONTENT_KEYS } from "@/lib/site/content-keys";
import { ABOUT_BODY_DEFAULT } from "@/lib/site/about-content";
import { firstSentence } from "@/lib/site/excerpt";
import { getShelfBooks } from "@/server/actions/site";
import { PublicIdentity, HERO_INTRO_DEFAULT } from "@/components/home/public-identity";
import { AboutTeaser } from "@/components/home/about-teaser";
import { WhatImUpTo } from "@/components/home/what-im-up-to";
import { SelectedProjects } from "@/components/home/selected-projects";
import { RecentNotes } from "@/components/home/recent-notes";
import { CommonplaceTiles } from "@/components/home/commonplace-tiles";
import { ClosingInvitation } from "@/components/home/closing-invitation";

// One site, one view: the owner sees exactly what visitors see, just with
// inline editing unlocked (see PublicIdentity/SelectedProjects/
// ClosingInvitation's `editable` prop) — no separate private dashboard to
// maintain. Section order: hero, an About-me teaser (text + the house
// illustration that used to live in the hero), a plain "What I'm up to"
// pulse, selected work, recent notes, commonplace, invitation. The footer
// comes from the (public) layout, shared with every other public page.
export default async function Home() {
  const session = await auth();
  const isOwner = session?.user?.role === "OWNER";

  const owner = await getOwnerUser();
  const [content, featuredProjects, recentNotes, commonplaceItems, shelf] = await Promise.all([
    owner
      ? getAppSettings(owner.id, [...SITE_CONTENT_KEYS])
      : Promise.resolve({} as Record<string, string>),
    listProjects({ isLab: false, publicOnly: true }),
    owner ? listPublicJournalEntries(owner.id, 5) : Promise.resolve([]),
    owner ? listPublicBrainItems(owner.id) : Promise.resolve([]),
    owner ? getShelfBooks(owner.id) : Promise.resolve([]),
  ]);

  // "What I'm up to" reuses existing content rather than introducing new
  // fields: the shelf's current read, the Commonplace listening/places
  // fields, and the /now page's opening line.
  const currentRead = shelf.find((book) => book.status === "READING") ?? shelf[0];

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

      <AboutTeaser body={content["home.aboutBody"] || ABOUT_BODY_DEFAULT} />

      <WhatImUpTo
        reading={currentRead?.title ?? null}
        listening={content["commonplace.listening"] ?? ""}
        working={firstSentence(content["now.body"] ?? "")}
        aroundAtlanta={content["commonplace.places"] ?? ""}
      />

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
