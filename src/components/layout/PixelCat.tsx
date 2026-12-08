"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A small pixel black cat that follows the mouse.
 *  - walks toward the pointer, sits when it catches up
 *  - curls up and sleeps after a few seconds of no movement
 *  - click it for a heart
 * Disabled on touch screens and for prefers-reduced-motion.
 * Visitors can turn it off with the toggle in the footer (remembered per browser).
 */

const K = "#16121d"; // fur
const E = "#c9b8ff"; // eyes (lavender)
const N = "#f2a7c3"; // nose
const L = "#8b5cf6"; // closed eyes / details

// 16 x 14 frames, cat facing right. Rows are padded to 16 automatically.
const FRAMES: Record<"sit" | "walk1" | "walk2" | "sleep", string[]> = {
  sit: [
    "........K...K",
    "........KK.KK",
    "........KKKKK",
    "........KEKEK",
    "........KKNKK",
    ".........KKK",
    "........KKKKK",
    ".......KKKKKK",
    "......KKKKKKK",
    "..K...KKKKKKK",
    "..K..KKKKKKKK",
    "..KK.KKKKKKKK",
    "...KKKKKKKKKK",
    ".....KK..KK",
  ],
  walk1: [
    "",
    "",
    "",
    "",
    "...........K..K",
    "...........KKKK",
    ".K.........KEKE",
    ".K........KKKNK",
    ".KK.KKKKKKKKKK",
    "..KKKKKKKKKKK",
    "....KKKKKKKKK",
    "....KKKKKKKKK",
    "....K.K...K.K",
    "...K...K.K...K",
  ],
  walk2: [
    "",
    "",
    "",
    "",
    "...........K..K",
    "...........KKKK",
    "K..........KEKE",
    ".K........KKKNK",
    ".KK.KKKKKKKKKK",
    "..KKKKKKKKKKK",
    "....KKKKKKKKK",
    "....KKKKKKKKK",
    "....KK.....KK",
    "....K.K...K.K",
  ],
  sleep: [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ".......K.K",
    "......KKKKKK",
    "....KKKLLKKKKK",
    "...KKKKKKKKKKKK",
    "..KKKKKKKKKKKKK",
    "..KKKKKKKKKKKKK",
    "KKKKKKKKKKKKKK",
  ],
};

const COLORS: Record<string, string> = { K, E, N, L };

function Sprite({ frame }: { frame: keyof typeof FRAMES }) {
  const rows = FRAMES[frame];
  return (
    <svg viewBox="0 0 16 14" width={48} height={42} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        row
          .padEnd(16, ".")
          .split("")
          .map((c, x) => (COLORS[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={COLORS[c]} /> : null)),
      )}
    </svg>
  );
}

const STORAGE_KEY = "pixel-cat";

export function PixelCat() {
  const [enabled, setEnabled] = useState(false);
  const [frame, setFrame] = useState<keyof typeof FRAMES>("sit");
  const [facing, setFacing] = useState<1 | -1>(1);
  const [hearts, setHearts] = useState<number[]>([]);
  const catRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100 });
  const lastMove = useRef(Date.now());

  // Decide whether the cat should exist at all.
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage unavailable: default on */
    }
    setEnabled(fine && calm && saved !== "off");

    const onToggle = (e: Event) => setEnabled((e as CustomEvent<boolean>).detail && fine && calm);
    window.addEventListener("pixel-cat-toggle", onToggle);
    return () => window.removeEventListener("pixel-cat-toggle", onToggle);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      lastMove.current = Date.now();
      if (pos.current.x < -50) pos.current = { x: e.clientX - 60, y: e.clientY + 30 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let tick = 0;
    let current: keyof typeof FRAMES = "sit";
    const loop = () => {
      tick++;
      const p = pos.current;
      // Aim slightly below-left of the pointer so the cat never covers it.
      const tx = target.current.x - 28;
      const ty = target.current.y + 22;
      const dx = tx - p.x;
      const dy = ty - p.y;
      const dist = Math.hypot(dx, dy);

      let next: keyof typeof FRAMES;
      if (dist > 6) {
        const step = Math.min(dist, Math.max(2, dist * 0.06));
        p.x += (dx / dist) * step;
        p.y += (dy / dist) * step;
        if (Math.abs(dx) > 2) setFacing(dx > 0 ? 1 : -1);
        next = Math.floor(tick / 8) % 2 ? "walk1" : "walk2";
      } else {
        next = Date.now() - lastMove.current > 4000 ? "sleep" : "sit";
      }
      if (next !== current) {
        current = next;
        setFrame(next);
      }
      if (catRef.current) {
        catRef.current.style.transform = `translate3d(${Math.round(p.x - 24)}px, ${Math.round(p.y - 42)}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={catRef} className="pointer-events-none fixed left-0 top-0 z-[75]" style={{ transform: "translate3d(-100px,-100px,0)" }}>
      <button
        type="button"
        aria-label="Pet the pixel cat"
        tabIndex={-1}
        onClick={() => setHearts((h) => [...h, Date.now()].slice(-5))}
        className="pointer-events-auto block [filter:drop-shadow(1px_0_0_#c9b8ff)_drop-shadow(-1px_0_0_#c9b8ff)_drop-shadow(0_1px_0_#c9b8ff)_drop-shadow(0_-1px_0_#c9b8ff)]"
        style={{ transform: `scaleX(${facing})` }}
      >
        <Sprite frame={frame} />
      </button>
      {frame === "sleep" && (
        <span className="absolute -top-3 right-0 animate-pulse font-pixel text-[10px] text-lavender">z z</span>
      )}
      {hearts.map((id) => (
        <span
          key={id}
          className="cat-heart absolute -top-2 left-3 font-pixel text-sm text-[#f2a7c3]"
          onAnimationEnd={() => setHearts((h) => h.filter((x) => x !== id))}
        >
          ♥
        </span>
      ))}
    </div>
  );
}

/** Footer switch to turn the cat on or off. */
export function PixelCatToggle() {
  const [on, setOn] = useState<boolean | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return; // no toggle on touch screens
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setOn(saved !== "off");
  }, []);

  if (on === null) return null;

  const toggle = () => {
    const next = !on;
    setOn(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent("pixel-cat-toggle", { detail: next }));
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className="font-pixel text-[10px] uppercase text-mute hover:text-lavender"
    >
      Cat: {on ? "on" : "off"}
    </button>
  );
}
