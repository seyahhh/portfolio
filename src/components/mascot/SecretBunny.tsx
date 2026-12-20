"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SAY_EVENT } from "./MingMing";

/**
 * SECRET BUNNY — a hidden guest on every page.
 *
 * Two ways to find it:
 *  - double-click an empty spot: the bunny pops up there, then hops off
 *    to the nearest side of the screen;
 *  - type "bunny" anywhere (outside a text field): it hops across the
 *    bottom of the screen.
 * MingMing notices every time. Double-clicks on text, links, buttons and
 * form fields are left alone, so selecting a word still works.
 */

const SRC = "/images/easter/bunny.webp";
const W = 64;
const H = Math.round((W * 340) / 372);
const SECRET = "bunny";
const MAX_BUNNIES = 4;

/** Double-clicks here are for the page, not the bunny. */
const IGNORE =
  "a,button,input,textarea,select,label,summary,dialog,[contenteditable],[role=button],[role=dialog],p,h1,h2,h3,h4,h5,h6,li,dt,dd,blockquote,figcaption,code,pre,img,svg,[data-no-bunny]";

const LINES_FIRST = "…a bunny?? in MY portfolio?";
const LINES = ["who let the bunny in.", "not the bunny again.", "I was here first.", "fine. it can stay. for now."];

type Bunny = { id: number; kind: "pop" | "run"; x: number; y: number };

/** Keyframes for a run of hops from x0 to x1 along the line y (all in px). */
function hops(x0: number, x1: number, y: number, flip: boolean) {
  const dir = Math.sign(x1 - x0) || 1;
  const n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / 90));
  const step = (x1 - x0) / n;
  const sx = flip ? -1 : 1;
  const at = (x: number, lift: number, squash = 1) =>
    `translate(${x}px, ${y - lift}px) scale(${sx * (2 - squash)}, ${squash})`;
  const frames: Keyframe[] = [];
  for (let i = 0; i < n; i++) {
    const a = x0 + step * i;
    frames.push({ transform: at(a, 0, 0.88) }, { transform: at(a + step / 2, 34, 1.06) });
  }
  frames.push({ transform: at(x1, 0, 0.9) }, { transform: at(x1 + dir * 4, 0, 1) });
  return { frames, duration: n * 230 + 120 };
}

function BunnySprite({ b, onDone }: { b: Bunny; onDone: (id: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vw = window.innerWidth;
    const left = b.x - W / 2;
    const top = b.y - H;
    let anim: Animation;

    if (reduce) {
      // No hopping: the bunny just appears for a moment.
      el.style.transform = `translate(${left}px, ${top}px)`;
      anim = el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], {
        duration: 1800,
      });
    } else if (b.kind === "pop") {
      // Pop up, look around, then hop to the nearest side.
      const goRight = b.x > vw / 2;
      const exit = goRight ? vw + W : -W * 2;
      const flip = goRight; // the art faces left
      const run = hops(left, exit, top, flip);
      const sx = flip ? -1 : 1;
      const still = (lift: number, sy = 1) => ({ transform: `translate(${left}px, ${top - lift}px) scale(${sx * (2 - sy)}, ${sy})` });
      const intro: Keyframe[] = [
        { ...still(-6, 0.2), opacity: 0 },
        { ...still(0, 1.15), opacity: 1 },
        still(0, 0.92),
        still(0, 1),
        still(16, 1.05),
        still(0, 0.9),
        still(0, 1),
      ];
      const introMs = 900;
      const total = introMs + run.duration;
      // Re-time both parts onto one timeline.
      const frames = [
        ...intro.map((f, i) => ({ ...f, offset: (introMs / total) * (i / (intro.length - 1)) * 0.999 })),
        ...run.frames.map((f, i) => ({
          ...f,
          offset: introMs / total + (run.duration / total) * ((i + 1) / run.frames.length),
        })),
      ];
      anim = el.animate(frames, { duration: total, easing: "linear" });
    } else {
      // Hop across the bottom of the screen, left to right.
      const run = hops(-W * 2, vw + W, b.y - H, true);
      anim = el.animate(run.frames, { duration: run.duration * 1.6, easing: "linear" });
    }
    anim.onfinish = () => onDone(b.id);
    return () => anim.cancel();
  }, [b, onDone]);

  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-[60] will-change-transform" style={{ width: W, height: H, transform: `translate(${-W * 3}px, ${-H * 3}px)`, transformOrigin: "50% 100%" }}>
      <Image
        src={SRC}
        alt=""
        width={W}
        height={H}
        unoptimized
        draggable={false}
        className="h-full w-full select-none [image-rendering:pixelated] drop-shadow-[0_0_10px_rgba(201,184,255,0.45)]"
      />
    </div>
  );
}

export function SecretBunny() {
  const [bunnies, setBunnies] = useState<Bunny[]>([]);
  const seen = useRef(0);
  const nextId = useRef(1);

  // Warm the image cache once the page is idle, so the first bunny appears instantly.
  useEffect(() => {
    const warm = () => {
      const img = new window.Image();
      img.src = SRC;
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(warm);
    else window.setTimeout(warm, 2000);
  }, []);

  const spawn = useCallback((kind: Bunny["kind"], x: number, y: number) => {
    setBunnies((list) => (list.length >= MAX_BUNNIES ? list : [...list, { id: nextId.current++, kind, x, y }]));
    const line = seen.current === 0 ? LINES_FIRST : LINES[(seen.current - 1) % LINES.length];
    seen.current += 1;
    window.setTimeout(() => window.dispatchEvent(new CustomEvent(SAY_EVENT, { detail: line })), 500);
  }, []);

  const remove = useCallback((id: number) => setBunnies((list) => list.filter((b) => b.id !== id)), []);

  useEffect(() => {
    const onDbl = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t || t.closest(IGNORE)) return;
      window.getSelection()?.removeAllRanges();
      spawn("pop", e.clientX, e.clientY);
    };

    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.ctrlKey || e.metaKey || e.altKey || !t) return;
      if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) {
        typed = "";
        spawn("run", 0, window.innerHeight - 12);
      }
    };

    document.addEventListener("dblclick", onDbl);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("dblclick", onDbl);
      window.removeEventListener("keydown", onKey);
    };
  }, [spawn]);

  return (
    <div aria-hidden="true">
      {bunnies.map((b) => (
        <BunnySprite key={b.id} b={b} onDone={remove} />
      ))}
    </div>
  );
}
