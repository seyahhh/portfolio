import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Four-point pixel sparkle, as in the editorial reference. Decorative. */
export function PixelSparkle({ className }: { className?: string }) {
  // 13x13 star built from a plus with a dotted tail
  const cells: [number, number][] = [];
  for (let i = 0; i < 13; i++) {
    const d = Math.abs(i - 6);
    if (d <= 1 || i % 2 === 0) cells.push([6, i], [i, 6]);
  }
  cells.push([5, 5], [7, 5], [5, 7], [7, 7], [5, 6], [7, 6], [6, 5], [6, 7]);
  return (
    <svg viewBox="0 0 13 13" className={cn("pixelated", className)} shapeRendering="crispEdges" aria-hidden="true">
      {cells.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={1} height={1} fill="currentColor" />
      ))}
    </svg>
  );
}

/** Pixel heart bullet, used for lists and active filters. */
export function PixelHeart({ className }: { className?: string }) {
  const rows = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];
  return (
    <svg viewBox="0 0 7 6" className={cn("pixelated", className)} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((r, y) =>
        r.split("").map((c, x) => (c === "X" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)),
      )}
    </svg>
  );
}

/** Small crossed square, the print registration mark from the editorial reference. */
export function RegMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
      <rect x="0.5" y="0.5" width="15" height="15" />
      <path d="M0.5 0.5 L15.5 15.5 M15.5 0.5 L0.5 15.5" />
    </svg>
  );
}

/** A frame with stepped pixel brackets in each corner. */
export function PixelFrame({
  children,
  className,
  cornerClassName = "text-violet",
}: {
  children: ReactNode;
  className?: string;
  cornerClassName?: string;
}) {
  const corner = (pos: string, rot: string) => (
    <svg
      viewBox="0 0 10 10"
      className={cn("pointer-events-none absolute h-3 w-3 pixelated", pos, rot, cornerClassName)}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M0 0h10v2H2v8H0z" fill="currentColor" />
      <rect x="4" y="4" width="2" height="2" fill="currentColor" />
    </svg>
  );
  return (
    <div className={cn("relative", className)}>
      {corner("-left-1 -top-1", "")}
      {corner("-right-1 -top-1", "rotate-90")}
      {corner("-right-1 -bottom-1", "rotate-180")}
      {corner("-left-1 -bottom-1", "-rotate-90")}
      {children}
    </div>
  );
}

/** Retro dialog box (speech bubble). */
export function DialogBox({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "border-2 border-paper bg-ink px-4 py-3 font-mono text-sm text-paper shadow-[4px_4px_0_0_var(--color-violet)]",
        className,
      )}
    >
      <span aria-hidden="true" className="text-violet">
        ✦
      </span>
      {children}
    </div>
  );
}
