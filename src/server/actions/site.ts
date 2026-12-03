"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import { getAppSetting, setAppSetting } from "@/lib/db/queries/settings";
import { SITE_CONTENT_KEYS, type SiteContentKey } from "@/lib/site/content-keys";
import { SHELF_STATUSES, type ShelfBook, type ShelfStatus } from "@/lib/commonplace/shelf";

const SHELF_KEY = "commonplace.shelf";
const SHELF_MAX = 24;

// Older entries were saved before status/annotation existed — default them
// so the books page doesn't have to special-case missing fields forever.
function normalizeShelfBook(raw: Partial<ShelfBook>): ShelfBook {
  return {
    title: raw.title ?? "",
    creator: raw.creator ?? null,
    coverImageUrl: raw.coverImageUrl ?? null,
    status: (SHELF_STATUSES as readonly string[]).includes(raw.status ?? "")
      ? (raw.status as ShelfStatus)
      : "TO_READ",
    annotation: raw.annotation ?? "",
  };
}

export async function getShelfBooks(ownerId: string): Promise<ShelfBook[]> {
  const raw = await getAppSetting(ownerId, SHELF_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(normalizeShelfBook) : [];
  } catch {
    return [];
  }
}

// "Currently on my shelf" — real covers via the same Open Library lookup
// the Reading feature uses (see lib/reading/book-search.ts), stored as a
// small JSON list rather than a new table since it's just a handful of
// {title, creator, coverImageUrl, status, annotation} entries, newest first.
export async function addShelfBook(book: Omit<ShelfBook, "status" | "annotation"> & Partial<Pick<ShelfBook, "status" | "annotation">>) {
  const owner = await requireOwner();
  const current = await getShelfBooks(owner.id);
  const next = [normalizeShelfBook(book), ...current].slice(0, SHELF_MAX);
  await setAppSetting(owner.id, SHELF_KEY, JSON.stringify(next));
  revalidatePath("/commonplace");
  revalidatePath("/commonplace/books");
}

export async function removeShelfBook(index: number) {
  const owner = await requireOwner();
  const current = await getShelfBooks(owner.id);
  const next = current.filter((_, i) => i !== index);
  await setAppSetting(owner.id, SHELF_KEY, JSON.stringify(next));
  revalidatePath("/commonplace");
  revalidatePath("/commonplace/books");
}

export async function updateShelfBookField(
  index: number,
  field: "status" | "annotation",
  value: string,
) {
  const owner = await requireOwner();
  const current = await getShelfBooks(owner.id);
  if (!current[index]) return;

  current[index] =
    field === "status"
      ? { ...current[index], status: (SHELF_STATUSES as readonly string[]).includes(value) ? (value as ShelfStatus) : "TO_READ" }
      : { ...current[index], annotation: value.trim() };

  await setAppSetting(owner.id, SHELF_KEY, JSON.stringify(current));
  revalidatePath("/commonplace");
  revalidatePath("/commonplace/books");
}

export async function setSiteContent(formData: FormData) {
  const owner = await requireOwner();
  for (const key of SITE_CONTENT_KEYS) {
    const value = String(formData.get(key) ?? "").trim();
    await setAppSetting(owner.id, key, value);
  }
  // Keep the /now page's "last updated" date accurate regardless of which
  // form actually changed the body (see updateNowPage).
  await setAppSetting(owner.id, "now.updatedAt", new Date().toISOString());
  revalidatePath("/");
  revalidatePath("/now");
  revalidatePath("/settings");
}

// Same store as setSiteContent, but one field at a time — for inline
// editing directly on the live homepage (InlineEditable), where resending
// every key on every keystroke would be wasteful and would risk clobbering
// fields edited in another tab.
export async function setSiteContentField(key: SiteContentKey, value: string) {
  const owner = await requireOwner();
  await setAppSetting(owner.id, key, value.trim());
  revalidatePath("/");
  revalidatePath("/settings");
}

// Bumps now.updatedAt alongside the body so the /now page can show a real
// "last updated" date — the classic nownownow.com convention — without
// the two ever drifting out of sync.
export async function updateNowPage(body: string) {
  const owner = await requireOwner();
  await setAppSetting(owner.id, "now.body", body.trim());
  await setAppSetting(owner.id, "now.updatedAt", new Date().toISOString());
  revalidatePath("/now");
}
