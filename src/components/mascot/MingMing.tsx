"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./MingMing.module.css";

/**
 * MingMing — the site mascot. Sits still in the bottom-right corner and reacts:
 *
 *   page load        sleepy → wakes up with a yawn
 *   idle 15 s        falls asleep; any movement wakes him
 *   hover            curious (head tilt, first hover says hi)
 *   single click     playful (hop, heart eyes, hearts)
 *   double click     grumpy (half-lidded side-eye)
 *   4+ fast clicks   chaotic (zoomies shake)
 *
 * His eyes follow the cursor while awake. With reduced motion turned on he
 * still changes expression but doesn't move. Visitors can switch him off
 * with "MingMing: off" in the footer (remembered per browser).
 */

type Mood = "sleep" | "awake" | "curious" | "playful" | "grumpy" | "chaotic";

const LINES = {
  wake: ["*yawn* …oh, hi!"],
  rewake: ["mrrp… I'm up", "I wasn't sleeping."],
  sleep: ["5 more minutes…"],
  hello: ["psst… click me"],
  playful: ["hehe", "mrrp!", "again?", "you found me!"],
  grumpy: ["excuse me??", "rude.", "one click is enough."],
  chaotic: ["ZOOMIES!!", "AAAA", "I didn't touch anything."],
};

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

const STORAGE_KEY = "mingming";
const TOGGLE_EVENT = "mingming-toggle";
/** Pages can make MingMing say something: see MingMingSays.tsx */
export const SAY_EVENT = "mingming-say";

const INK = "#0b0910";
const HEAD =
  "M50 21 C44 21 41 21.5 39 22 L27 7.5 Q24 3.5 21.5 7.5 C14 22 8 40 8 55 C8 75 26 86 50 86 C74 86 92 75 92 55 C92 40 86 22 78.5 7.5 Q76 3.5 73 7.5 L61 22 C59 21.5 56 21 50 21 Z";
const HEART = "M0 3.2 C-6.4 -1.8 -4.2 -7.4 0 -4.2 C4.2 -7.4 6.4 -1.8 0 3.2 Z";
const EYES: [number, number][] = [
  [45, 52],
  [75, 52],
];

export function MingMing() {
  const [enabled, setEnabled] = useState(false);
  const [mood, setMoodState] = useState<Mood>("sleep");
  const [bubble, setBubble] = useState<{ text: string; id: number } | null>(null);
  const [hearts, setHearts] = useState<number[]>([]);

  const moodRef = useRef<Mood>("sleep");
  const svgRef = useRef<SVGSVGElement>(null);
  const timers = useRef<{ mood?: number; bubble?: number; click?: number }>({});
  const clicks = useRef<{ burst: number; times: number[] }>({ burst: 0, times: [] });
  const lastActive = useRef(0);
  const hovered = useRef(false);
  const greeted = useRef(false);
  const idleAsleep = useRef(false);

  const setMood = useCallback((m: Mood) => {
    moodRef.current = m;
    setMoodState(m);
  }, []);

  const say = useCallback((text: string, ms = 2200) => {
    window.clearTimeout(timers.current.bubble);
    setBubble({ text, id: Date.now() });
    timers.current.bubble = window.setTimeout(() => setBubble(null), ms);
  }, []);

  /** Show a mood for a while, then settle back to awake (or curious if hovered). */
  const react = useCallback(
    (m: Mood, ms: number, line?: string) => {
      window.clearTimeout(timers.current.mood);
      idleAsleep.current = false;
      setMood(m);
      if (line) say(line, Math.max(1600, ms));
      timers.current.mood = window.setTimeout(() => setMood(hovered.current ? "curious" : "awake"), ms);
    },
    [say, setMood],
  );

  // On/off: saved per browser, switchable from the footer.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage unavailable: default on */
    }
    setEnabled(saved !== "off");
    const onToggle = (e: Event) => setEnabled((e as CustomEvent<boolean>).detail);
    window.addEventListener(TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(TOGGLE_EVENT, onToggle);
  }, []);

  // Wake up shortly after the page loads.
  useEffect(() => {
    if (!enabled) return;
    lastActive.current = Date.now();
    const t = window.setTimeout(() => {
      setMood("awake");
      say(pick(LINES.wake), 2400);
    }, 1200);
    const all = timers.current;
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(all.mood);
      window.clearTimeout(all.bubble);
      window.clearTimeout(all.click);
    };
  }, [enabled, say, setMood]);

  // Page-specific lines (sent by <MingMingSays />). Wakes him up if he's napping.
  useEffect(() => {
    if (!enabled) return;
    const onSay = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (!text) return;
      if (moodRef.current === "sleep") {
        idleAsleep.current = false;
        setMood("awake");
      }
      say(text, 2600);
    };
    window.addEventListener(SAY_EVENT, onSay);
    return () => window.removeEventListener(SAY_EVENT, onSay);
  }, [enabled, say, setMood]);

  // Idle → sleep; activity → wake. Eyes follow the pointer while awake.
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    let px = -1;
    let py = -1;

    const look = () => {
      raf = 0;
      const svg = svgRef.current;
      if (!svg || px < 0) return;
      const m = moodRef.current;
      if (m !== "awake" && m !== "curious") {
        svg.style.setProperty("--ex", "0px");
        svg.style.setProperty("--ey", "0px");
        return;
      }
      const r = svg.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.43;
      const dx = px - cx;
      const dy = py - cy;
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 140);
      svg.style.setProperty("--ex", `${((dx / d) * 4 * k).toFixed(2)}px`);
      svg.style.setProperty("--ey", `${((dy / d) * 4 * k).toFixed(2)}px`);
    };

    const active = () => {
      lastActive.current = Date.now();
      if (moodRef.current === "sleep" && idleAsleep.current) {
        idleAsleep.current = false;
        setMood("awake");
        say(pick(LINES.rewake), 1800);
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      active();
      if (!raf) raf = requestAnimationFrame(look);
    };

    const idleCheck = window.setInterval(() => {
      if (moodRef.current === "awake" && Date.now() - lastActive.current > 15000) {
        idleAsleep.current = true;
        setMood("sleep");
        say(pick(LINES.sleep), 2200);
      }
    }, 1000);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", active, { passive: true });
    window.addEventListener("keydown", active);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(idleCheck);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", active);
      window.removeEventListener("keydown", active);
    };
  }, [enabled, say, setMood]);

  /** One click = playful, two = grumpy, four or more in a burst = chaotic. */
  const onClick = () => {
    lastActive.current = Date.now();
    const now = Date.now();
    const c = clicks.current;
    // Clicks during the zoomies just keep the zoomies going.
    if (moodRef.current === "chaotic") {
      window.clearTimeout(timers.current.click);
      c.burst = 0;
      c.times = [];
      react("chaotic", 2000);
      return;
    }
    c.times = [...c.times.filter((t) => now - t < 1500), now];
    if (c.times.length >= 4) {
      window.clearTimeout(timers.current.click);
      c.burst = 0;
      c.times = [];
      react("chaotic", 2000, pick(LINES.chaotic));
      return;
    }
    c.burst += 1;
    window.clearTimeout(timers.current.click);
    timers.current.click = window.setTimeout(() => {
      const n = c.burst;
      c.burst = 0;
      if (n === 1) {
        react("playful", 1600, pick(LINES.playful));
        setHearts((h) => [...h, Date.now()].slice(-4));
      } else {
        react("grumpy", 2200, pick(LINES.grumpy));
      }
    }, 260);
  };

  const onEnter = () => {
    hovered.current = true;
    if (moodRef.current === "awake") setMood("curious");
    if (!greeted.current && moodRef.current !== "sleep") {
      greeted.current = true;
      say(pick(LINES.hello), 2000);
    }
  };
  const onLeave = () => {
    hovered.current = false;
    if (moodRef.current === "curious") setMood("awake");
  };

  if (!enabled) return null;

  return (
    <div className={`${styles.wrap} ${styles[mood] ?? ""}`}>
      {bubble && (
        <span key={bubble.id} className={styles.bubble} aria-hidden="true">
          {bubble.text}
        </span>
      )}
      {hearts.map((id, i) => (
        <span
          key={id}
          className={`cat-heart ${styles.heart}`}
          style={{ left: `${30 + i * 12}%` }}
          aria-hidden="true"
          onAnimationEnd={() => setHearts((h) => h.filter((x) => x !== id))}
        >
          ♥
        </span>
      ))}
      <button
        type="button"
        className={styles.cat}
        onClick={onClick}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onFocus={onEnter}
        onBlur={onLeave}
        aria-label="MingMing the cat. Click to play."
      >
        <svg ref={svgRef} viewBox="-14 -10 148 142" className={styles.svg} aria-hidden="true">
          {/* tail */}
          <path
            className={styles.tail}
            d="M84 120 C108 118 118 96 107 80 C101 72 92 76 97 85"
            fill="none"
            stroke={INK}
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* body + front paws */}
          <path d="M34 126 C30 100 36 82 60 80 C84 82 90 100 86 126 Z" fill={INK} />
          <rect x="41" y="118" width="15" height="9" rx="4.5" fill={INK} />
          <rect x="64" y="118" width="15" height="9" rx="4.5" fill={INK} />

          <g className={styles.head}>
            {/* whiskers */}
            <g stroke={INK} strokeWidth="1.4" strokeLinecap="round" fill="none">
              <path d="M26 61 Q14 57 2 56 M25 66 Q13 66 1 68 M27 71 Q16 75 6 80" />
              <path d="M94 61 Q106 57 118 56 M95 66 Q107 66 119 68 M93 71 Q104 75 114 80" />
            </g>
            <path d={HEAD} transform="translate(10 -2)" fill={INK} />
            <Face mood={mood} />
            <circle cx="60" cy="64.5" r="1.7" fill="#f2a7c3" />
          </g>

          {mood === "sleep" && (
            <g fill="#c9b8ff" fontFamily="Silkscreen, monospace">
              <text x="100" y="18" fontSize="14">
                z
              </text>
              <text x="112" y="4" fontSize="10">
                z
              </text>
            </g>
          )}
        </svg>
      </button>
    </div>
  );
}

/** Eyes and mouth for each mood. Coordinates match the head drawn above. */
function Face({ mood }: { mood: Mood }) {
  const gaze = { transform: "translate(var(--ex, 0px), var(--ey, 0px))" };

  if (mood === "sleep") {
    return (
      <g stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M36 53 Q45 59 54 53" />
        <path d="M66 53 Q75 59 84 53" />
      </g>
    );
  }

  const whites = (r = 11.5) => EYES.map(([x, y]) => <circle key={x} cx={x} cy={y} r={r} fill="#fff" />);

  if (mood === "playful") {
    return (
      <>
        {whites()}
        {EYES.map(([x, y]) => (
          <path key={x} d={HEART} transform={`translate(${x} ${y + 1}) scale(1.25)`} fill="#b3122e" />
        ))}
        <path d="M54 70 q3 3 6 0 q3 3 6 0" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </>
    );
  }

  if (mood === "grumpy") {
    return (
      <>
        {whites()}
        {EYES.map(([x, y]) => (
          <circle key={x} cx={x + 4.5} cy={y + 2} r={4.6} fill={INK} />
        ))}
        {/* half-closed lids + frowny brows */}
        {EYES.map(([x, y]) => (
          <rect key={x} x={x - 12.5} y={y - 12.5} width="25" height="12" fill={INK} />
        ))}
        <path d="M33 39 L55 44 M87 39 L65 44" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M55 71 L65 70" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </>
    );
  }

  if (mood === "chaotic") {
    return (
      <>
        {whites(12.5)}
        {EYES.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r={2.2} fill={INK} />
        ))}
        <ellipse cx="60" cy="71.5" rx="3" ry="3.6" fill="#fff" />
      </>
    );
  }

  // awake / curious: pupils follow the pointer
  return (
    <>
      {whites()}
      <g style={gaze} className={styles.pupils}>
        {EYES.map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r={5} fill={INK} />
            <circle cx={x + 1.8} cy={y - 1.8} r={1.4} fill="#fff" />
          </g>
        ))}
      </g>
    </>
  );
}

/** Footer switch for MingMing. */
export function MingMingToggle() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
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
    window.dispatchEvent(new CustomEvent(TOGGLE_EVENT, { detail: next }));
  };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className="font-pixel text-[10px] uppercase text-mute hover:text-lavender"
    >
      MingMing: {on ? "on" : "off"}
    </button>
  );
}
