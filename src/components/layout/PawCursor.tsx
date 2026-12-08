"use client";

import { useEffect } from "react";
import { preload } from "react-dom";

/**
 * Inverts the paw cursor while the mouse button is held, by toggling
 * `paw-down` on <html> (the cursor rules live in globals.css).
 * Mouse only: touch and pen input are left alone.
 */
export function PawCursor() {
  // Load the other two cursor images up front so switching never flickers.
  preload("/cursors/paw-hover.svg", { as: "image" });
  preload("/cursors/paw-press.svg", { as: "image" });

  useEffect(() => {
    const root = document.documentElement;
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button === 0) root.classList.add("paw-down");
    };
    const up = () => root.classList.remove("paw-down");
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", up, { passive: true });
    window.addEventListener("blur", up);
    window.addEventListener("dragend", up);
    return () => {
      up();
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("blur", up);
      window.removeEventListener("dragend", up);
    };
  }, []);

  return null;
}
