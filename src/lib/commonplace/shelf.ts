// Plain constants/types for the Commonplace shelf — split out from
// server/actions/site.ts because a "use server" file can only export
// async functions, not objects or arrays.
export const SHELF_STATUSES = ["READING", "READ", "TO_READ", "REVISIT"] as const;
export type ShelfStatus = (typeof SHELF_STATUSES)[number];
export const SHELF_STATUS_LABELS: Record<ShelfStatus, string> = {
  READING: "Reading",
  READ: "Read",
  TO_READ: "To read",
  REVISIT: "Worth revisiting",
};

export interface ShelfBook {
  title: string;
  creator: string | null;
  coverImageUrl: string | null;
  status: ShelfStatus;
  annotation: string;
}
