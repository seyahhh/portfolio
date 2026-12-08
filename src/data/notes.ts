import type { NotePost } from "@/lib/types";

/**
 * NOTES / BLOG — the whole section (nav link, home teaser, /notes page)
 * stays hidden while this array is empty. Add a post to switch it on.
 *
 * Example:
 * {
 *   slug: "why-onnx",
 *   title: "Why I moved CheckMuna from TFLite to ONNX",
 *   date: "2026-12-10",
 *   summary: "What broke, what I tried, and what finally worked.",
 *   tags: ["ML", "Mobile"],
 *   body: "First paragraph.\n\nSecond paragraph.",
 * }
 */
export const notes: NotePost[] = [];

export const notesEnabled = notes.length > 0;
