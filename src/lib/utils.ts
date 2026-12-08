/** Join class names, skipping falsy values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** True when a link has been filled in. Empty links are never rendered. */
export function hasHref(href: string | undefined | null): href is string {
  return typeof href === "string" && href.trim().length > 0;
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
}

export const isDev = process.env.NODE_ENV !== "production";
