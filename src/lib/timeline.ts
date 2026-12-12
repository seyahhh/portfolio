import type { TimelineEntry, TimelineKind } from "./types";

/** Kinds shown on the role map (leadership and organization roles). */
export const ROLE_KINDS: TimelineKind[] = ["Leadership", "Organization"];

export const isRole = (t: TimelineEntry) => ROLE_KINDS.includes(t.kind);

/**
 * Reads the years out of a free-text period such as "2023–2025",
 * "S.Y. 2023–2024" or "2024". A single year counts as one school year.
 */
export function yearSpan(period?: string): { start: number; end: number } | null {
  const years = period?.match(/\b(?:19|20)\d{2}\b/g)?.map(Number);
  if (!years?.length) return null;
  const start = Math.min(...years);
  const end = Math.max(...years);
  return { start, end: end > start ? end : start + 1 };
}

/** Splits the timeline into the three groups the Experience page shows. */
export function groupTimeline(entries: TimelineEntry[]) {
  return {
    education: entries.filter((t) => t.kind === "Education"),
    work: entries.filter((t) => t.kind === "Experience"),
    roles: entries.filter(isRole),
  };
}
