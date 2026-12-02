// Keys into the appSettings key/value store for owner-editable text on the
// public homepage (see server/actions/site.ts). Split out from that file
// because a "use server" module can only export async functions — this
// constant needs to be importable from plain server components too.
// Note: commonplace.shelf is deliberately NOT listed here — it's a JSON
// blob, not a hand-typed field, and setSiteContent's bulk form loop would
// wipe any key missing from its submitted fields to "". It's read/written
// only through its own dedicated actions (see getShelfBooks/addShelfBook).
export const SITE_CONTENT_KEYS = [
  "home.heroIntro",
  "now.body",
  "commonplace.listening",
  "commonplace.places",
  "home.footerBio",
  "home.aboutTagline",
  "home.aboutBody",
  "home.email",
  "home.linkedin",
  "home.github",
] as const;

export type SiteContentKey = (typeof SITE_CONTENT_KEYS)[number];
