"use client";

import { useEffect } from "react";
import { SAY_EVENT } from "./MingMing";

/**
 * Drop this on a page to give MingMing a line for that page, e.g.
 * <MingMingSays line="she's cool, I approve." />
 * On a fresh page load it waits until after his wake-up yawn;
 * when you arrive from another page it speaks almost right away.
 */
export function MingMingSays({ line }: { line: string }) {
  useEffect(() => {
    const sinceLoad = performance.now();
    const delay = sinceLoad < 4200 ? 4200 - sinceLoad : 700;
    const t = window.setTimeout(() => window.dispatchEvent(new CustomEvent(SAY_EVENT, { detail: line })), delay);
    return () => window.clearTimeout(t);
  }, [line]);
  return null;
}
