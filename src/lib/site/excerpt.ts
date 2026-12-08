// Pulls just the first sentence out of a longer body of prose (the /now
// page's content, in practice) — used anywhere a one-line pulse of
// "what's going on" is wanted without duplicating that text.
export function firstSentence(body: string): string | null {
  const excerpt = body.split(/\n{2,}/)[0]?.trim().split(/(?<=[.!?])\s/)[0];
  return excerpt || null;
}
