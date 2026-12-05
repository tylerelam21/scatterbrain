// Date-only values (Postgres `date`, e.g. a note's journalDate) are calendar
// days, not instants. Two easy mistakes turn them into the wrong day:
//
// 1. Picking "today" with `new Date().toISOString()` uses UTC, so a note
//    written at 8pm in Atlanta is saved as tomorrow.
// 2. Formatting "2026-11-29" with `new Date(s).toLocaleDateString()` parses
//    it as UTC midnight and then renders it in the server's zone, which
//    shows November 28 anywhere west of Greenwich.
//
// The site is written from Atlanta, so "today" means today there, and a
// stored day is always shown as exactly that day.

export const SITE_TIME_ZONE = "America/New_York";

/** Today's date in the site's time zone, as YYYY-MM-DD. */
export function todayInSiteTimeZone(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Format a YYYY-MM-DD date as that same calendar day, in any server zone. */
export function formatCalendarDate(
  value: string,
  options: Omit<Intl.DateTimeFormatOptions, "timeZone"> = { month: "long", day: "numeric", year: "numeric" },
): string {
  return new Date(`${value.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", {
    ...options,
    timeZone: "UTC",
  });
}
