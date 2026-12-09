import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Original black cat-head sticker with big white eyes.
 *
 * mode:
 *  - "awake": pupils follow the pointer (via the --ex / --ey CSS variables,
 *    set by the parent) and the eyes blink now and then
 *  - "love":  heart eyes (hover / focus)
 *  - "sleep": closed eyes and a little "z" (filtered out)
 *
 * Pass `track` to let the parent's pointer tracker find this cat.
 * Pass `look` to fix the gaze in one direction instead.
 */

// Rounded head with two pointed ears, in a 100 x 92 box.
const HEAD =
  "M50 21 C44 21 41 21.5 39 22 L27 7.5 Q24 3.5 21.5 7.5 C14 22 8 40 8 55 C8 75 26 86 50 86 C74 86 92 75 92 55 C92 40 86 22 78.5 7.5 Q76 3.5 73 7.5 L61 22 C59 21.5 56 21 50 21 Z";

const HEART = "M0 3.2 C-6.4 -1.8 -4.2 -7.4 0 -4.2 C4.2 -7.4 6.4 -1.8 0 3.2 Z";

const INK = "#0b0910";

export type CatMode = "awake" | "love" | "sleep";

interface CatHeadProps {
  mode?: CatMode;
  className?: string;
  track?: boolean;
  look?: [number, number];
  /** Seconds between blinks, so a sheet of cats doesn't blink in sync. */
  blink?: number;
  blinkDelay?: number;
  whiskers?: boolean;
}

export function CatHead({
  mode = "awake",
  className,
  track = false,
  look,
  blink = 5,
  blinkDelay = 0,
  whiskers = true,
}: CatHeadProps) {
  const style = {
    ...(look ? { "--ex": `${look[0]}px`, "--ey": `${look[1]}px` } : {}),
  } as CSSProperties;
  const gaze: CSSProperties = { transform: "translate(var(--ex, 0px), var(--ey, 0px))" };

  return (
    <svg
      viewBox="-10 0 120 92"
      className={cn("cat-svg cat-sticker overflow-visible", className)}
      style={style}
      data-cat-eyes={track ? "" : undefined}
      aria-hidden="true"
    >
      {whiskers && (
        <g stroke="#c9b8ff" strokeWidth="1.3" strokeLinecap="round" fill="none" className="cat-whiskers" opacity="0.75">
          <path d="M16 63 Q4 59 -8 58 M15 68 Q3 68 -9 70 M17 73 Q6 77 -4 82" />
          <path d="M84 63 Q96 59 108 58 M85 68 Q97 68 109 70 M83 73 Q94 77 104 82" />
        </g>
      )}

      <path d={HEAD} fill={INK} className="cat-head" />

      {mode === "sleep" ? (
        <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M26 56 Q35 62 44 56" />
          <path d="M56 56 Q65 62 74 56" />
          <text x="86" y="20" fill="#c9b8ff" stroke="none" fontSize="13" fontFamily="Silkscreen, monospace">
            z
          </text>
          <text x="96" y="8" fill="#c9b8ff" stroke="none" fontSize="9" fontFamily="Silkscreen, monospace">
            z
          </text>
        </g>
      ) : (
        <g
          className={mode === "awake" ? "cat-eyes" : undefined}
          style={{ animationDuration: `${blink}s`, animationDelay: `${blinkDelay}s` }}
        >
          <circle cx="35" cy="54" r="11.5" fill="#fff" />
          <circle cx="65" cy="54" r="11.5" fill="#fff" />
          {mode === "love" ? (
            <g style={gaze} className="cat-gaze">
              <path d={HEART} transform="translate(35 55) scale(1.25)" fill="#b3122e" />
              <path d={HEART} transform="translate(65 55) scale(1.25)" fill="#b3122e" />
            </g>
          ) : (
            <g style={gaze} className="cat-gaze">
              <circle cx="35" cy="54" r="5" fill={INK} />
              <circle cx="65" cy="54" r="5" fill={INK} />
              <circle cx="36.8" cy="52.2" r="1.4" fill="#fff" />
              <circle cx="66.8" cy="52.2" r="1.4" fill="#fff" />
            </g>
          )}
        </g>
      )}

      {/* tiny nose */}
      <circle cx="50" cy="66.5" r="1.6" fill="#f2a7c3" />
    </svg>
  );
}

/** Concentric outline star sticker (decorative). */
export function RingStar({ className, rings = 3 }: { className?: string; rings?: number }) {
  const star = (r: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? r : r * 0.45;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push(`${(50 + rad * Math.cos(a)).toFixed(2)},${(52 + rad * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(" ");
  };
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {Array.from({ length: rings }, (_, i) => {
        const r = 48 - i * (40 / rings);
        return <polygon key={i} points={star(r)} fill={i % 2 === 0 ? "#c9b8ff" : INK} />;
      })}
    </svg>
  );
}

/** Solid star (decorative). */
export function SolidStar({ className, filled = true }: { className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon
        points="12,1.5 14.9,8.6 22.5,9.2 16.7,14.1 18.5,21.6 12,17.6 5.5,21.6 7.3,14.1 1.5,9.2 9.1,8.6"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
