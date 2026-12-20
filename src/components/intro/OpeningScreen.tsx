"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { CatHead } from "@/components/credentials/CatHead";
import { PixelSparkle } from "@/components/ui/Pixel";
import { SAY_EVENT } from "@/components/mascot/MingMing";
import { cn } from "@/lib/utils";
import styles from "./OpeningScreen.module.css";

/**
 * OPENING SCREEN — first visit only (see "Opening screen" in docs/SITE_BRIEF.md).
 *
 * 1. Boot: terminal lines and a pixel progress bar.
 * 2. Monogram: "FM" builds pixel by pixel, then becomes a black sticker that slaps on with stars.
 * 3. Press start: PRESS START blinks; MingMing sleeps in front of the sticker and peeks when the
 *    pointer comes near.
 * 4. Enter: any key, a click or a tap. MingMing says "*yawn* …welcome!" and the sticker peels away.
 * 5. Left alone for about 6 seconds, MingMing wakes up and opens the site himself.
 *
 * Skip is always visible and Esc skips. Reduced motion shows a still sticker, MingMing, and an
 * Enter button. Return visitors never see it: a tiny script in <head> (introGateScript) hides it
 * before the first paint. The page loads underneath the whole time.
 */

export const INTRO_KEY = "fm-intro-seen";

/** Runs before paint. Marks <html> so CSS hides the screen for return visitors. */
export const introGateScript = `try{if(localStorage.getItem("${INTRO_KEY}")==="1")document.documentElement.classList.add("intro-seen")}catch(e){document.documentElement.classList.add("intro-seen")}`;

const AUTO_OPEN_MS = 6500;
type Phase = "boot" | "monogram" | "sticker" | "start" | "auto" | "closing" | "gone";
const ORDER: Phase[] = ["boot", "monogram", "sticker", "start", "auto", "closing", "gone"];

/** 5×7 pixel glyphs for the monogram. */
const GLYPHS: Record<"F" | "M", string[]> = {
  F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
  M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
};

/** "FM" as pixel tiles that pop in one by one. */
function Monogram() {
  let n = 0;
  return (
    <span className="flex gap-[var(--t)]" aria-hidden="true">
      {(["F", "M"] as const).map((ch) => (
        <span key={ch} className="grid grid-cols-5 gap-[2px]">
          {GLYPHS[ch].flatMap((row, r) =>
            row.split("").map((v, c) => {
              const i = n++;
              return (
                <span
                  key={`${r}-${c}`}
                  className={cn("block h-[var(--t)] w-[var(--t)]", v === "#" && styles.tile)}
                  style={
                    v === "#"
                      ? { background: c + r < 5 ? "#f4f1ff" : "#c9b8ff", animationDelay: `${((i * 37) % 29) * 0.022}s` }
                      : undefined
                  }
                />
              );
            }),
          )}
        </span>
      ))}
    </span>
  );
}

function Star({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <span className={cn(styles.star, "absolute", className)} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      <PixelSparkle className="h-full w-full" />
    </span>
  );
}

export function OpeningScreen({ projects, badges }: { projects: number; badges: number }) {
  const [phase, setPhase] = useState<Phase>("boot");
  const [lines, setLines] = useState(0);
  const [peek, setPeek] = useState(false);
  const [still, setStill] = useState(false);
  const closed = useRef(false);
  const startRef = useRef<HTMLButtonElement>(null);
  const catRef = useRef<HTMLDivElement>(null);

  const log = [
    "FM-BIOS v2.0 · (c) 2026 Freesia M.",
    "booting FM.EXE .......... ok",
    `loading projects ........ ${projects} found`,
    `loading badges .......... ${badges} verified`,
    "waking mingming ......... failed (asleep)",
  ];

  const close = useCallback((by: "user" | "auto") => {
    if (closed.current) return;
    closed.current = true;
    try {
      localStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode: it just shows again next time */
    }
    setPhase("closing");
    if (by === "user") {
      window.dispatchEvent(new CustomEvent(SAY_EVENT, { detail: "*yawn* …welcome!" }));
    }
    window.setTimeout(() => {
      document.documentElement.classList.add("intro-seen");
      setPhase("gone");
    }, 650);
  }, []);

  // Run the sequence, unless the head script already marked this visit as seen.
  useEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) {
      closed.current = true;
      setPhase("gone");
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      setLines(log.length);
      setPhase("start");
      return;
    }
    const go = (p: Phase) => () => !closed.current && setPhase(p);
    const timers = [
      ...log.map((_, i) => window.setTimeout(() => !closed.current && setLines(i + 1), 150 + i * 240)),
      window.setTimeout(go("monogram"), 1600),
      window.setTimeout(go("sticker"), 2400),
      window.setTimeout(go("start"), 2900),
      window.setTimeout(go("auto"), AUTO_OPEN_MS),
      window.setTimeout(() => close("auto"), AUTO_OPEN_MS + 2000),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
    // log length is fixed; the sequence runs once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [close]);

  // Any key opens the site (Tab still moves between Skip and Start).
  useEffect(() => {
    if (phase === "gone" || phase === "closing") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.key === "Shift" || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      close("user");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, close]);

  useEffect(() => {
    if (phase === "start") startRef.current?.focus({ preventScroll: true });
  }, [phase]);

  if (phase === "gone") return null;
  const at = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);
  const closing = phase === "closing";
  const awake = at("auto") || closing;
  const slapped = at("sticker") || still;
  const ready = at("start") || still;

  // MingMing peeks when the pointer comes near him.
  const onMove = (e: PointerEvent) => {
    const r = catRef.current?.getBoundingClientRect();
    if (!r) return;
    setPeek(Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 150);
  };

  return (
    <div
      id="opening"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
      data-no-bunny
      onClick={() => close("user")}
      onPointerMove={onMove}
      className={cn(
        "fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center px-6",
        styles.screen,
        closing && styles.closing,
      )}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          close("user");
        }}
        className="absolute right-5 top-5 border border-line px-3 py-2 font-pixel text-[10px] uppercase text-mute transition-colors hover:border-violet hover:text-paper"
      >
        Skip ▸
      </button>

      <div className="w-full max-w-md">
        {/* 1. Boot log + progress bar */}
        <div aria-hidden="true">
          <ol className="min-h-[7.5rem] font-mono text-[12px] leading-6 text-lavender/80 sm:text-[13px]">
            {log.slice(0, lines).map((l, i) => (
              <li key={i} className={cn(styles.line, i === log.length - 1 && "text-volt/90")}>
                {l}
              </li>
            ))}
            {lines < log.length && <li className={cn(styles.cursor, "text-lavender")}>█</li>}
          </ol>
          <div className="mt-2 h-2.5 border border-lavender/40 p-[2px]">
            <div className={cn("h-full bg-lavender", still ? "w-full" : styles.bar)} />
          </div>
        </div>

        {/* 2. FM monogram → black sticker, with MingMing asleep in front */}
        <div className="relative mt-10 flex min-h-[11rem] items-center justify-center">
          {(at("monogram") || still) && (
            <div className="relative">
              <div
                className={cn(
                  styles.sticker,
                  "px-6 py-5 [--t:12px] sm:[--t:14px]",
                  slapped && styles.slapped,
                  closing && !still && styles.peel,
                )}
              >
                <Monogram />
                <span id="opening-title" className="sr-only">
                  FM: Freesia Mae Masakayan&apos;s portfolio
                </span>
              </div>
              {slapped && (
                <>
                  <Star className="-left-7 -top-6 h-7 w-7 text-volt" />
                  <Star className="-right-6 top-3 h-5 w-5 text-lavender" delay={0.12} />
                  <Star className="-bottom-5 left-4 h-4 w-4 text-violet-bright" delay={0.24} />
                </>
              )}
              {ready && (
                <div ref={catRef} className={cn(styles.start, "absolute -bottom-7 -right-10 h-16 w-16")} aria-hidden="true">
                  <CatHead mode={awake || peek ? "awake" : "sleep"} className="h-16 w-16" whiskers />
                  {!awake && !peek && (
                    <span className="pointer-events-none absolute -top-2 right-0 font-pixel text-xs text-lavender">
                      <span className={cn(styles.z, "absolute")}>z</span>
                      <span className={cn(styles.z, "absolute -top-1 left-2")}>z</span>
                      <span className={cn(styles.z, "absolute -top-2 left-4")}>z</span>
                    </span>
                  )}
                  {at("auto") && !closing && (
                    <span
                      className={cn(
                        styles.bubble,
                        "absolute bottom-full left-1/2 mb-3 w-max -translate-x-1/2 border-2 border-ink bg-paper px-3 py-1.5 text-xs font-medium text-ink shadow-[3px_3px_0_0_#8b5cf6]",
                      )}
                    >
                      fine, I&apos;ll open it myself.
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 3. Press start */}
        <div className="mt-10 flex min-h-[3rem] justify-center">
          {ready && (
            <button
              ref={startRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                close("user");
              }}
              className={cn(
                styles.start,
                "px-2 py-1 font-pixel text-xl uppercase text-paper outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-4 focus-visible:ring-offset-ink sm:text-2xl",
              )}
            >
              <span className={awake || still ? undefined : styles.blink}>{still ? "▶ Enter" : "▶ Press start"}</span>
            </button>
          )}
        </div>
        <p className="mt-2 text-center font-mono text-[11px] text-mute">
          {ready ? "press any key, tap, or click" : "\u00a0"}
        </p>
      </div>
    </div>
  );
}
