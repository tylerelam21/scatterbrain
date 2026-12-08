import { and, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db/client";
import { journalEntries } from "@/lib/db/schema";
import type { JournalCategory, JournalContent, JournalStatus } from "@/lib/journal/constants";
import type { Visibility } from "@/lib/content/visibility";
import { indexSearchDocument, removeSearchDocument } from "@/lib/search";
import { todayInSiteTimeZone } from "@/lib/format/calendar-date";

// Public "Notes" — finished (COMPLETE), visibility=PUBLIC entries only,
// for the new public-site Notes section and the homepage's "Recent Notes".
// An optional category filters the /notes list (see the brief's Notes
// filters); limit is only ever used unfiltered (the homepage strip).
export async function listPublicJournalEntries(
  userId: string,
  limit?: number,
  category?: JournalCategory,
) {
  const conditions = [
    eq(journalEntries.userId, userId),
    eq(journalEntries.visibility, "PUBLIC"),
    eq(journalEntries.status, "COMPLETE"),
  ];
  if (category) conditions.push(eq(journalEntries.category, category));

  const query = db
    .select()
    .from(journalEntries)
    .where(and(...conditions))
    .orderBy(desc(journalEntries.journalDate), desc(journalEntries.createdAt));
  return limit ? query.limit(limit) : query;
}

// The owner's own view of the /notes page — unlike listPublicJournalEntries,
// this includes drafts and unpublished (non-PUBLIC) entries, so a note the
// owner takes back (see notes.ts's updateNoteVisibility) stays visible to
// them for re-publishing instead of silently disappearing.
export async function listJournalEntriesForOwner(userId: string) {
  return db
    .select()
    .from(journalEntries)
    .where(eq(journalEntries.userId, userId))
    .orderBy(desc(journalEntries.journalDate), desc(journalEntries.createdAt));
}

export async function getJournalEntryById(userId: string, id: string) {
  return db.query.journalEntries.findFirst({
    where: and(eq(journalEntries.id, id), eq(journalEntries.userId, userId)),
  });
}

export async function createJournalEntry(
  userId: string,
  input: Partial<{
    title: string;
    journalDate: string;
    contentJson: JournalContent;
    plainText: string;
    category: JournalCategory | null;
  }> = {},
) {
  const today = todayInSiteTimeZone();
  const [created] = await db
    .insert(journalEntries)
    .values({
      userId,
      title: input.title,
      journalDate: input.journalDate ?? today,
      contentJson: input.contentJson ?? null,
      plainText: input.plainText ?? "",
      category: input.category ?? null,
    })
    .returning();
  await indexSearchDocument({
    contentType: "JOURNAL_ENTRY",
    contentId: created.id,
    title: created.title,
    body: created.plainText,
    visibility: created.visibility,
  });
  return created;
}

export async function updateJournalEntry(
  userId: string,
  id: string,
  data: Partial<{
    title: string | null;
    contentJson: JournalContent;
    plainText: string;
    journalDate: string;
    status: JournalStatus;
    visibility: Visibility;
    category: JournalCategory | null;
  }>,
) {
  const [updated] = await db
    .update(journalEntries)
    .set(data)
    .where(and(eq(journalEntries.id, id), eq(journalEntries.userId, userId)))
    .returning();
  if (updated) {
    await indexSearchDocument({
      contentType: "JOURNAL_ENTRY",
      contentId: updated.id,
      title: updated.title,
      body: updated.plainText,
      visibility: updated.visibility,
    });
  }
}

export async function deleteJournalEntry(userId: string, id: string) {
  await db
    .delete(journalEntries)
    .where(and(eq(journalEntries.id, id), eq(journalEntries.userId, userId)));
  await removeSearchDocument("JOURNAL_ENTRY", id);
}
