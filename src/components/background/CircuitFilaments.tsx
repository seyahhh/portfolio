"use client";

import { useEffect, useRef, useState } from "react";

/**
 * CircuitFilaments — the site's interactive background.
 *
 * An original canvas effect combining two ideas:
 *  1. A dot-matrix CIRCUIT FIELD: drifting regions of small cells, short
 *     twinkles, and signals that run along the rows like current, plus a
 *     tracking HUD (tracked points, rays, sector boxes, a target reticle).
 *  2. A LUMINOUS FILAMENT bundle: glowing fibers hanging from a bright
 *     source at the top, fanning out, swaying, twisting, with light pulses
 *     travelling down them.
 * The bridge: pulses that reach the end of a fiber plug into the circuit
 * and continue as signals along the rows.
 *
 * Pointer: the reticle follows and locks on when you rest; fibers you cross
 * light up; hovering the bundle brightens it; clicking sends a burst of
 * signals, focuses the nearest tracked point, and sends a surge down the
 * fibers (from the fiber you clicked, or from the source).
 *
 * Respects prefers-reduced-motion (one still frame), pauses in background
 * tabs, and drops quality automatically on slow devices. The circuit field,
 * signals and reticle stay visible on every page; the filaments and HUD text
 * belong to the Home hero and calm down as you scroll past it.
 * Visitors can switch it off with "FX: off" in the footer.
 *
 * Tweak the look with FX_DEFAULTS below, or pass props to override.
 */

export const FX_DEFAULTS = {
  // palette
  signal: "#a77bff", // circuit cells and signals
  accent: "#f2a7c3", // focused points, locked reticle, signal heads
  fiberStart: "#8b5cf6", // fiber colour near the source
  fiberEnd: "#f2a7c3", // fiber colour at the ends

  // circuit field
  cellSize: 10, // horizontal spacing in px
  cellAspect: 1.3, // row spacing relative to column spacing
  coverage: 0.5, // share of the screen covered by regions (0–1)
  fieldScale: 1, // size of regions
  drift: 1, // how fast regions reshape
  brightness: 1, // resting cell brightness
  twinkle: 1, // rate of short flashes
  signals: 1, // rate of signals along rows
  traceLength: 7, // average signal length in cells
  cellGlow: 1, // halo around lit cells
  grid: 1, // background grid opacity

  // tracking HUD
  points: 14, // tracked points at 1280×720 (scales with screen area)
  labels: 5, // points that show live coordinates (0 hides labels + status)
  rays: 1, // opacity of rays from points to the reticle
  focus: 1, // how often a point gets singled out
  targetX: 0.66, // reticle rest position (fractions of the screen)
  targetY: 0.45,

  // filaments
  fibers: 72,
  lineWidth: 1.5,
  sheath: 0.9, // soft glow around each fiber
  defocus: 0.8, // extra softness on far-side fibers
  originX: 0.73, // source position (0 left, 1 right)
  originY: -0.02, // source position (0 top)
  length: 1, // bundle length as a fraction of screen height
  spread: 1.35, // how wide the fan opens
  neck: 0.03, // bundle width at the source
  flare: 1.4, // 1 = straight cone, higher = stays narrow longer
  twist: 0.35, // how much fibers spiral
  depth: 0.6, // how much far fibers dim and thin
  spin: 0.05, // rotation speed of the bundle
  sway: 1, // side-to-side drift
  breathe: 0.5, // slow opening and closing of the fan
  flowSpeed: 0.3, // pulse speed (fiber lengths per second)
  pulses: 1.2, // pulse brightness
  stagger: 0.45, // pulse offset between fibers
  colorFlow: 0.08, // how fast colours rotate through the bundle
  reach: 0.85, // how far light travels before fading
  glow: 0.8, // bloom at the source
  intensity: 1.2,
  pulseStrength: 1, // hover strokes and click surges
  hoverBoost: 1, // brighten and speed up on hover

  // bridge
  feed: 1, // how often fiber pulses plug into the circuit

  // readability
  shield: 0.6, // dims the effect behind the hero text column (0 = off)

  // global
  speed: 1,
  interactive: true,
  intro: true, // boot scan and points locking on one by one
};

export type FxSettings = typeof FX_DEFAULTS;

const FX_KEY = "fx-background";
const FX_EVENT = "fx-toggle";

export function CircuitFilaments(props: Partial<FxSettings>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(true);
  const settings = useRef<FxSettings>({ ...FX_DEFAULTS, ...props });

  useEffect(() => {
    try {
      if (window.localStorage.getItem(FX_KEY) === "off") setEnabled(false);
    } catch {
      /* storage unavailable: keep default */
    }
    const onToggle = (e: Event) => setEnabled((e as CustomEvent<boolean>).detail);
    window.addEventListener(FX_EVENT, onToggle);
    return () => window.removeEventListener(FX_EVENT, onToggle);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    return startEngine(canvas, ctx, settings.current);
  }, [enabled]);

  if (!enabled) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}

/** Footer switch for the background effect. */
export function FxToggle() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(FX_KEY);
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
      window.localStorage.setItem(FX_KEY, next ? "on" : "off");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent(FX_EVENT, { detail: next }));
  };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className="font-pixel text-[10px] uppercase text-mute hover:text-lavender"
    >
      FX: {on ? "on" : "off"}
    </button>
  );
}

/* ====================================================================== */
/*  Engine                                                                */
/* ====================================================================== */

type RGB = [number, number, number];

const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const rgba = (c: RGB, a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};
const frac = (x: number) => x - Math.floor(x);
const WHITE: RGB = [255, 255, 255];

function hash2(x: number, y: number, seed: number) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function vnoise(x: number, y: number, seed: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** Shortest distance² from point p to segment ab, plus position t along it. */
function segDist2(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / len2, 0, 1);
  const qx = ax + dx * t - px;
  const qy = ay + dy * t - py;
  return { d2: qx * qx + qy * qy, t };
}

interface Point {
  bx: number;
  by: number;
  x: number;
  y: number;
  phase: number;
  lockAt: number;
  focus: number;
  focusUntil: number;
  cluster: number;
}
interface Signal {
  c: number;
  r: number;
  dir: 1 | -1;
  speed: number;
  trail: { c: number; r: number }[];
  len: number;
  steps: number;
  maxSteps: number;
  dying: boolean;
  acc: number;
  accent: boolean;
}
interface Twinkle {
  c: number;
  r: number;
  life: number;
  max: number;
}
interface Surge {
  s: number;
  life: number;
}

function startEngine(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, base: FxSettings): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SIG = hex(base.signal);
  const ACC = hex(base.accent);
  const FA = hex(base.fiberStart);
  const FB = hex(base.fiberEnd);
  const SEG = 28;

  // Offscreen layer for the resting cells (redrawn only when the field changes).
  const layer = document.createElement("canvas");
  const lctx = layer.getContext("2d")!;

  let S: FxSettings = base;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let cell = 10;
  let rowH = 13;
  let cols = 0;
  let rows = 0;
  let field = new Float32Array(0);
  let thr = 0.5;
  let areaK = 1;
  let nF = 72;
  let fx = new Float32Array(0);
  let fy = new Float32Array(0);
  let fz = new Float32Array(0);
  let fHash = new Float32Array(0);
  let prevPulse = new Float32Array(0);
  let strokeS = new Float32Array(0);
  let strokeLife = new Float32Array(0);
  let order: number[] = [];
  let points: Point[] = [];
  let signals: Signal[] = [];
  let twinkles: Twinkle[] = [];
  let surges: Surge[] = [];

  const pointer = { x: 0, y: 0, active: false, moved: false, lastT: 0 };
  const target = { x: 0, y: 0, lock: 0 };
  let boost = 0;
  let hoverNear = false;
  let time = 0;
  let flowT = 0;
  let frameNo = 0;
  let nextFocus = 2;
  let raf = 0;
  let last = 0;
  let slow = 0;
  let lowQ = false;
  let layerDirty = true;

  /* ---------- setup ---------- */

  const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

  function setup() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const [cv, c] of [
      [canvas, ctx],
      [layer, lctx],
    ] as const) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const mobile = w < 768;
    S = {
      ...base,
      originX: mobile ? 0.86 : base.originX,
      fibers: Math.round(base.fibers * (mobile ? 0.5 : 1)),
      labels: mobile ? 0 : base.labels,
      cellSize: base.cellSize * (mobile ? 1.15 : 1),
      spread: base.spread * (mobile ? 0.45 : 1),
      intensity: base.intensity * (mobile ? 0.6 : 1),
      targetX: mobile ? 0.7 : base.targetX,
      targetY: mobile ? 0.3 : base.targetY,
    };

    cell = S.cellSize;
    rowH = cell * S.cellAspect;
    cols = Math.ceil(w / cell) + 1;
    rows = Math.ceil(h / rowH) + 1;
    field = new Float32Array(cols * rows);
    thr = 0.5 + (0.5 - S.coverage) * 0.6;
    areaK = clamp((w * h) / (1280 * 720), 0.4, 1.8);

    nF = S.fibers;
    fx = new Float32Array(nF * (SEG + 1));
    fy = new Float32Array(nF * (SEG + 1));
    fz = new Float32Array(nF);
    fHash = Float32Array.from({ length: nF }, () => Math.random());
    prevPulse = new Float32Array(nF * 2);
    strokeS = new Float32Array(nF).fill(-1);
    strokeLife = new Float32Array(nF);
    order = Array.from({ length: nF }, (_, i) => i);

    const n = Math.max(6, Math.round(S.points * areaK * (mobile ? 0.6 : 1)));
    // Two clusters, kept clear of the hero text column on the left.
    const centers = mobile
      ? [
          [0.88, 0.2],
          [0.14, 0.94],
        ]
      : [
          [0.92, 0.74],
          [0.9, 0.22],
        ];
    points = Array.from({ length: n }, (_, i) => {
      const c = centers[i % 2];
      return {
        bx: clamp(c[0] + gauss() * 0.06, 0.04, 0.97),
        by: clamp(c[1] + gauss() * 0.13, 0.12, 0.96),
        x: 0,
        y: 0,
        phase: Math.random() * Math.PI * 2,
        lockAt: 0.35 + i * 0.07,
        focus: 0,
        focusUntil: 0,
        cluster: i % 2,
      };
    });
    signals = [];
    twinkles = [];
    if (!target.x) {
      target.x = S.targetX * w;
      target.y = S.targetY * h;
    }
    computeField();
    layerDirty = true;
  }

  /* ---------- circuit field ---------- */

  function computeField() {
    const k = 1 / (170 * S.fieldScale);
    const tt = time * 0.05 * S.drift;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cell * k;
        const y = r * rowH * k;
        field[r * cols + c] = 0.65 * vnoise(x + tt * 0.6, y - tt * 0.4, 1) + 0.35 * vnoise(x * 2.3 - tt * 0.5, y * 2.3 + tt * 0.3, 7);
      }
    }
    layerDirty = true;
  }

  const inRegion = (c: number, r: number) => c >= 0 && r >= 0 && c < cols && r < rows && field[r * cols + c] > thr;

  function randomRegionCell(): [number, number] {
    let c = 0;
    let r = 0;
    for (let i = 0; i < 8; i++) {
      c = (Math.random() * cols) | 0;
      r = (Math.random() * rows) | 0;
      if (inRegion(c, r)) break;
    }
    return [c, r];
  }

  const BUCKET_A = [0.08, 0.14, 0.22, 0.32];

  function drawLayer(scanR: number) {
    lctx.clearRect(0, 0, w, h);
    // faint grid
    if (S.grid > 0) {
      lctx.strokeStyle = rgba(SIG, 0.045 * S.grid);
      lctx.lineWidth = 1;
      lctx.beginPath();
      for (let c = 0; c < cols; c += 8) {
        const x = Math.round(c * cell) + 0.5;
        lctx.moveTo(x, 0);
        lctx.lineTo(x, h);
      }
      for (let r = 0; r < rows; r += 6) {
        const y = Math.round(r * rowH) + 0.5;
        lctx.moveTo(0, y);
        lctx.lineTo(w, y);
      }
      lctx.stroke();
    }
    // resting cells, batched by brightness
    const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const bw = Math.max(1.5, cell * 0.24);
    const bh = rowH * 0.4;
    const r2 = scanR * scanR;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = field[r * cols + c];
        if (v <= thr) continue;
        const x = c * cell + cell / 2;
        const y = r * rowH + rowH / 2;
        if (scanR < Infinity) {
          const dx = x - target.x;
          const dy = y - target.y;
          if (dx * dx + dy * dy > r2) continue;
        }
        const b = Math.min(3, Math.floor(smooth(thr, thr + 0.2, v) * 4));
        paths[b].rect(x - bw / 2, y - bh / 2, bw, bh);
      }
    }
    paths.forEach((p, i) => {
      lctx.fillStyle = rgba(SIG, BUCKET_A[i] * S.brightness);
      lctx.fill(p);
    });
  }

  /** A lit cell, drawn as a narrow glowing bar. */
  function bar(c: number, r: number, col: RGB, a: number) {
    const x = c * cell + cell / 2;
    const y = r * rowH + rowH / 2;
    if (S.cellGlow > 0) {
      ctx.fillStyle = rgba(col, a * 0.16 * S.cellGlow);
      ctx.fillRect(x - 3.5, y - rowH * 0.55, 7, rowH * 1.1);
    }
    ctx.fillStyle = rgba(mix(col, WHITE, 0.3), a);
    ctx.fillRect(x - 0.75, y - rowH * 0.42, 1.5, rowH * 0.84);
  }

  function spawnSignal(c: number, r: number, dir?: 1 | -1, accent = false) {
    if (signals.length > 160 || r < 0 || r >= rows) return;
    const hc = Math.round(c);
    signals.push({
      c: hc,
      r,
      dir: dir ?? (Math.random() < 0.5 ? -1 : 1),
      speed: 14 + Math.random() * 18,
      trail: [{ c: hc, r }],
      len: Math.max(3, Math.round(S.traceLength * (0.6 + Math.random() * 0.8))),
      steps: 0,
      maxSteps: 14 + Math.random() * 40,
      dying: false,
      acc: 0,
      accent,
    });
  }

  function updateSignals(dt: number) {
    for (const s of signals) {
      if (s.dying) {
        s.acc += dt * s.speed;
        while (s.acc >= 1 && s.trail.length) {
          s.trail.shift();
          s.acc -= 1;
        }
        continue;
      }
      s.c += s.dir * s.speed * dt;
      const hc = Math.round(s.c);
      const head = s.trail[s.trail.length - 1];
      if (hc !== head.c) {
        // occasional jog to a neighbouring row, like a circuit trace
        if (Math.random() < 0.07) {
          s.r = clamp(s.r + (Math.random() < 0.5 ? -1 : 1), 0, rows - 1);
          s.trail.push({ c: head.c, r: s.r });
        }
        s.trail.push({ c: hc, r: s.r });
        while (s.trail.length > s.len) s.trail.shift();
        s.steps++;
        if (s.steps > s.maxSteps || hc < -1 || hc > cols) s.dying = true;
      }
    }
    signals = signals.filter((s) => s.trail.length > 0);
  }

  function drawSignals(k: number) {
    for (const s of signals) {
      const n = s.trail.length;
      s.trail.forEach((p, i) => {
        const isHead = i === n - 1 && !s.dying;
        const a = ((i + 1) / s.len) * 0.9 * k;
        bar(p.c, p.r, isHead && s.accent ? ACC : SIG, isHead ? Math.min(1, a + 0.3) : a);
      });
    }
  }

  function spawnTwinkles(dt: number) {
    const expected = 50 * S.twinkle * areaK * dt;
    let n = Math.floor(expected) + (Math.random() < expected % 1 ? 1 : 0);
    while (n-- > 0 && twinkles.length < 120) {
      const [c, r] = randomRegionCell();
      const max = 0.12 + Math.random() * 0.25;
      twinkles.push({ c, r, life: max, max });
    }
  }

  /* ---------- filaments ---------- */

  function computeFibers() {
    const ox = S.originX * w;
    const oy = S.originY * h;
    const L = S.length * h;
    const breathe = 1 + 0.14 * S.breathe * Math.sin(time * 0.25);
    const R1 = S.spread * h * 0.42 * breathe;
    const R0 = S.neck * h;
    const spinA = time * S.spin;
    const mid = SEG >> 1;
    for (let i = 0; i < nF; i++) {
      const a0 = (i / nF) * Math.PI * 2 + fHash[i] * 0.3;
      const wig = 3 + fHash[i] * 4;
      const radK = 0.75 + 0.5 * fHash[i];
      const lenK = 0.92 + 0.16 * fHash[i];
      for (let k = 0; k <= SEG; k++) {
        const s = k / SEG;
        const rad = R0 + R1 * Math.pow(s, S.flare) * radK;
        const th = a0 + S.twist * Math.PI * 2 * s + spinA;
        const sway =
          S.sway * 22 * Math.sin(time * 0.33 + s * 1.6) * s + S.sway * 6 * Math.sin(time * 0.6 + s * 3.1 + i * 0.1) * s;
        const idx = i * (SEG + 1) + k;
        fx[idx] = ox + rad * Math.cos(th) + sway + wig * Math.sin(s * 7 + time * 0.8 + i) * s;
        fy[idx] = oy + s * L * lenK + rad * Math.sin(th) * 0.12;
        if (k === mid) fz[i] = Math.sin(th);
      }
    }
    order.sort((a, b) => fz[a] - fz[b]); // far side first
  }

  const tmp = { x: 0, y: 0 };
  function sample(i: number, s: number) {
    const f = clamp(s, 0, 1) * SEG;
    const k = Math.min(SEG - 1, Math.floor(f));
    const t = f - k;
    const b = i * (SEG + 1) + k;
    tmp.x = fx[b] + (fx[b + 1] - fx[b]) * t;
    tmp.y = fy[b] + (fy[b + 1] - fy[b]) * t;
    return tmp;
  }

  function segPath(i: number, s0: number, s1: number, steps = 6) {
    ctx.beginPath();
    for (let j = 0; j <= steps; j++) {
      const p = sample(i, s0 + ((s1 - s0) * j) / steps);
      if (j === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
  }

  function fiberColors(i: number): [RGB, RGB] {
    const f = 0.5 + 0.5 * Math.sin(Math.PI * 2 * (i / nF + S.colorFlow * time));
    return [mix(FA, FB, f * 0.4), mix(FB, FA, (1 - f) * 0.4)];
  }

  /** Nearest fiber to a point: index, position along it, distance². */
  function nearestFiber(x: number, y: number) {
    let best = { i: -1, s: 0, d2: Infinity };
    for (let i = 0; i < nF; i++) {
      const b = i * (SEG + 1);
      for (let k = 0; k < SEG; k++) {
        const r = segDist2(x, y, fx[b + k], fy[b + k], fx[b + k + 1], fy[b + k + 1]);
        if (r.d2 < best.d2) best = { i, s: (k + r.t) / SEG, d2: r.d2 };
      }
    }
    return best;
  }

  function hoverTest() {
    if (!pointer.active || !pointer.moved || !S.interactive) return;
    pointer.moved = false;
    let near = false;
    for (let i = 0; i < nF; i++) {
      const b = i * (SEG + 1);
      for (let k = 0; k < SEG; k++) {
        const r = segDist2(pointer.x, pointer.y, fx[b + k], fy[b + k], fx[b + k + 1], fy[b + k + 1]);
        if (r.d2 < 3600) near = true;
        if (r.d2 < 100 && strokeS[i] < 0) {
          strokeS[i] = (k + r.t) / SEG;
          strokeLife[i] = 1;
          break;
        }
      }
    }
    hoverNear = near;
  }

  function spawnFromFiberEnd(i: number) {
    const p = sample(i, S.reach * 0.97);
    const c = Math.round((p.x - cell / 2) / cell);
    const r = Math.round((p.y - rowH / 2) / rowH);
    spawnSignal(c, r, undefined, Math.random() < 0.4);
    if (r >= 0 && r < rows) twinkles.push({ c, r, life: 0.3, max: 0.3 });
  }

  function drawFibers(I: number) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const step = lowQ ? 2 : 1;
    for (let oi = 0; oi < order.length; oi += step) {
      const i = order[oi];
      const d = (fz[i] + 1) / 2; // 0 far, 1 near
      const depthA = 1 - S.depth * (1 - d) * 0.85;
      const lw = S.lineWidth * (0.5 + 0.5 * d);
      const b = i * (SEG + 1);
      const [cA, cB] = fiberColors(i);
      const g = ctx.createLinearGradient(fx[b], fy[b], fx[b + SEG], fy[b + SEG]);
      g.addColorStop(0, rgba(mix(cA, WHITE, 0.75), 1));
      g.addColorStop(0.12, rgba(cA, 1));
      g.addColorStop(S.reach * 0.65, rgba(mix(cA, cB, 0.5), 0.85));
      g.addColorStop(S.reach, rgba(cB, 0.35));
      g.addColorStop(1, rgba(cB, 0));
      ctx.strokeStyle = g;
      ctx.beginPath();
      ctx.moveTo(fx[b], fy[b]);
      for (let k = 1; k <= SEG; k++) ctx.lineTo(fx[b + k], fy[b + k]);
      if (!lowQ && S.sheath > 0) {
        ctx.globalAlpha = 0.06 * S.sheath * depthA * I * (1.4 - d * 0.6);
        ctx.lineWidth = lw * (5 + (1 - d) * 4 * S.defocus);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.5 * depthA * I * (0.6 + 0.4 * d);
      ctx.lineWidth = lw;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawPulses(I: number, live: boolean) {
    const step = lowQ ? 2 : 1;
    for (let i = 0; i < nF; i += step) {
      const d = (fz[i] + 1) / 2;
      const depthA = 1 - S.depth * (1 - d) * 0.85;
      for (let p = 0; p < 2; p++) {
        const s = frac(flowT - p * 0.5 - S.stagger * fHash[i]);
        const idx = i * 2 + p;
        const prev = prevPulse[idx];
        prevPulse[idx] = s;
        // the bridge: pulses reaching the ends plug into the circuit
        if (live && prev < S.reach * 0.97 && s >= S.reach * 0.97 && Math.random() < 0.06 * S.feed) spawnFromFiberEnd(i);
        if (s > S.reach || s < 0.02) continue;
        const strength = S.pulses * (0.35 + 0.65 * frac(fHash[i] * 9.17 + p * 0.618));
        const a = 0.55 * strength * Math.pow(1 - s / S.reach, 0.6) * depthA * I;
        if (a < 0.02) continue;
        const col = mix(mix(FA, FB, s), WHITE, 0.55);
        ctx.strokeStyle = rgba(col, 1);
        ctx.lineWidth = S.lineWidth * (0.8 + 0.8 * d) * 1.6;
        ctx.globalAlpha = a * 0.35;
        segPath(i, s - 0.09, s - 0.03, 3);
        ctx.stroke();
        ctx.globalAlpha = a;
        segPath(i, s - 0.035, s, 3);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawStrokes(I: number, dt: number) {
    for (let i = 0; i < nF; i++) {
      if (strokeS[i] < 0) continue;
      strokeS[i] += dt * 0.8 * (1 + boost * 0.5);
      strokeLife[i] -= dt * 0.7;
      if (strokeS[i] > 1.02 || strokeLife[i] <= 0) {
        strokeS[i] = -1;
        continue;
      }
      const s = strokeS[i];
      const a = strokeLife[i] * S.pulseStrength * I;
      ctx.strokeStyle = rgba(mix(FB, WHITE, 0.45), 1);
      ctx.globalAlpha = a * 0.18;
      ctx.lineWidth = S.lineWidth * 9;
      segPath(i, s - 0.15, s);
      ctx.stroke();
      ctx.globalAlpha = a * 0.9;
      ctx.lineWidth = S.lineWidth * 2.2;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawSurges(I: number, dt: number, live: boolean) {
    for (const sg of surges) {
      sg.s += dt * 0.7;
      sg.life = 1 - sg.s * 0.5;
      const step = lowQ ? 2 : 1;
      ctx.strokeStyle = rgba(mix(FA, WHITE, 0.6), 1);
      ctx.lineWidth = S.lineWidth * 2;
      ctx.globalAlpha = 0.7 * sg.life * S.pulseStrength * I;
      for (let i = 0; i < nF; i += step) {
        segPath(i, sg.s - 0.06, sg.s, 3);
        ctx.stroke();
      }
      if (sg.s >= S.reach && live) {
        for (let n = 0; n < 12; n++) spawnFromFiberEnd((Math.random() * nF) | 0);
      }
    }
    surges = surges.filter((sg) => sg.s < S.reach);
    ctx.globalAlpha = 1;
  }

  function drawSource(I: number) {
    const ox = S.originX * w;
    const oy = Math.max(0, S.originY * h);
    const R = 190 * S.glow * (1 + 0.25 * boost);
    const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, R);
    g.addColorStop(0, rgba(WHITE, 0.5 * I));
    g.addColorStop(0.15, rgba(FA, 0.3 * I));
    g.addColorStop(1, rgba(FA, 0));
    ctx.fillStyle = g;
    ctx.fillRect(ox - R, oy - R, R * 2, R * 2);
  }

  /** Softly erases the effect behind the hero text so it stays readable. */
  function drawShield(k: number) {
    if (window.location.pathname !== "/") return; // other pages have no hero text to protect
    const a = S.shield * k;
    if (a < 0.02) return;
    ctx.globalCompositeOperation = "destination-out";
    const mobile = w < 768;
    const top = h * (mobile ? 0.26 : 0.3);
    const g = mobile ? ctx.createLinearGradient(0, 0, w, 0) : ctx.createLinearGradient(0, 0, w * 0.6, 0);
    g.addColorStop(0, `rgba(0,0,0,${a * 0.6})`);
    g.addColorStop(mobile ? 0.05 : 0.15, `rgba(0,0,0,${a})`);
    g.addColorStop(mobile ? 0.8 : 0.72, `rgba(0,0,0,${a})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    // soft top edge
    const v = ctx.createLinearGradient(0, top - 80, 0, top);
    v.addColorStop(0, "rgba(0,0,0,0)");
    v.addColorStop(1, `rgba(0,0,0,${a})`);
    ctx.fillRect(0, top, mobile ? w : w * 0.6, h - top);
    ctx.fillStyle = v;
    ctx.globalAlpha = 1;
    ctx.fillRect(0, top - 80, mobile ? w * 0.9 : w * 0.45, 80);
    ctx.globalCompositeOperation = "source-over";
  }

  /* ---------- HUD ---------- */

  function updateTarget(dt: number) {
    if (pointer.active && S.interactive) {
      const e = Math.min(1, dt * 8);
      target.x += (pointer.x - target.x) * e;
      target.y += (pointer.y - target.y) * e;
      const idle = time - pointer.lastT > 0.7 ? 1 : 0;
      target.lock += (idle - target.lock) * Math.min(1, dt * 5);
    } else {
      const rx = S.targetX * w + Math.sin(time * 0.21) * 60;
      const ry = S.targetY * h + Math.cos(time * 0.17) * 40;
      const e = Math.min(1, dt * 1.5);
      target.x += (rx - target.x) * e;
      target.y += (ry - target.y) * e;
      target.lock += (0 - target.lock) * Math.min(1, dt * 3);
    }
  }

  function updatePoints(dt: number) {
    if (time > nextFocus && points.length) {
      points[(Math.random() * points.length) | 0].focusUntil = time + 1.6;
      nextFocus = time + (2.5 + Math.random() * 3) / Math.max(0.1, S.focus);
    }
    for (const p of points) {
      p.x = p.bx * w + 7 * Math.sin(time * 0.4 + p.phase);
      p.y = p.by * h + 7 * Math.cos(time * 0.33 + p.phase * 1.3);
      const on = time < p.focusUntil ? 1 : 0;
      p.focus += (on - p.focus) * Math.min(1, dt * 6);
    }
  }

  function drawFocusCells(k: number) {
    for (const p of points) {
      if (p.focus < 0.05) continue;
      const hs = 8 + 10 * p.focus;
      const c0 = Math.ceil((p.x - hs - cell / 2) / cell);
      const c1 = Math.floor((p.x + hs - cell / 2) / cell);
      const r0 = Math.ceil((p.y - hs - rowH / 2) / rowH);
      const r1 = Math.floor((p.y + hs - rowH / 2) / rowH);
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) bar(c, r, ACC, 0.6 * p.focus * k);
    }
  }

  function drawHUD(heroK: number, introT: number) {
    // Points, rays and the reticle stay on every page; text labels only near the top of Home.
    const k = Math.max(heroK, 0.6);
    const showText = heroK > 0.4 && window.location.pathname === "/";
    const visible = points.filter((p) => introT > p.lockAt);
    const lab = mix(SIG, WHITE, 0.45);

    // rays to the reticle
    if (S.rays > 0 && visible.length) {
      ctx.strokeStyle = rgba(SIG, 0.08 * S.rays * k);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const p of visible) {
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(target.x, target.y);
      }
      ctx.stroke();
    }

    // sector boxes
    if (S.labels > 0 && showText) {
      ctx.setLineDash([3, 4]);
      ctx.font = '9px "Silkscreen", monospace';
      for (const cl of [0, 1]) {
        const ps = visible.filter((p) => p.cluster === cl);
        if (ps.length < 2) continue;
        const x0 = Math.min(...ps.map((p) => p.x)) - 26;
        const y0 = Math.min(...ps.map((p) => p.y)) - 26;
        const x1 = Math.max(...ps.map((p) => p.x)) + 26;
        const y1 = Math.max(...ps.map((p) => p.y)) + 26;
        ctx.strokeStyle = rgba(SIG, 0.2 * k);
        ctx.strokeRect(Math.round(x0) + 0.5, Math.round(y0) + 0.5, Math.round(x1 - x0), Math.round(y1 - y0));
        ctx.fillStyle = rgba(lab, 0.45 * k);
        ctx.fillText(cl === 0 ? "SECTOR A-01" : "SECTOR B-02", Math.max(4, x0), y0 - 6);
      }
      ctx.setLineDash([]);
    }

    // tracked points
    ctx.font = '9px "JetBrains Mono Variable", "JetBrains Mono", monospace';
    visible.forEach((p, i) => {
      const lockP = clamp((introT - p.lockAt) / 0.25, 0, 1);
      const bs = (5 + 6 * p.focus) * (1 + 2 * (1 - lockP));
      const col = p.focus > 0.1 ? ACC : SIG;
      ctx.strokeStyle = rgba(col, (0.35 + 0.45 * p.focus) * k * lockP);
      ctx.lineWidth = 1;
      ctx.strokeRect(Math.round(p.x - bs) + 0.5, Math.round(p.y - bs) + 0.5, Math.round(bs * 2), Math.round(bs * 2));
      ctx.fillStyle = rgba(col, 0.8 * k);
      ctx.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, 2, 2);
      if (i < S.labels && showText) {
        ctx.fillStyle = rgba(lab, 0.5 * k * lockP);
        const txt = `${(p.x / w).toFixed(3)} ${(p.y / h).toFixed(3)}`;
        const right = p.x < w - 90;
        ctx.textAlign = right ? "left" : "right";
        ctx.fillText(txt, right ? p.x + bs + 4 : p.x - bs - 4, p.y - bs + 3);
        ctx.textAlign = "left";
      }
    });

    // reticle
    const L = 14 - 5 * target.lock;
    const col = target.lock > 0.8 ? ACC : mix(SIG, WHITE, 0.3);
    const tx = Math.round(target.x) + 0.5;
    const ty = Math.round(target.y) + 0.5;
    ctx.strokeStyle = rgba(col, 0.85 * k);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const [sx, sy] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      ctx.moveTo(tx + sx * L, ty + sy * (L - 5));
      ctx.lineTo(tx + sx * L, ty + sy * L);
      ctx.lineTo(tx + sx * (L - 5), ty + sy * L);
    }
    ctx.stroke();
    ctx.strokeStyle = rgba(col, 0.35 * k);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(tx - L - 14, ty);
    ctx.lineTo(tx - L - 4, ty);
    ctx.moveTo(tx + L + 4, ty);
    ctx.lineTo(tx + L + 14, ty);
    ctx.moveTo(tx, ty - L - 14);
    ctx.lineTo(tx, ty - L - 4);
    ctx.moveTo(tx, ty + L + 4);
    ctx.lineTo(tx, ty + L + 14);
    ctx.stroke();

    // status line
    if (S.labels > 0 && showText) {
      ctx.font = '10px "Silkscreen", monospace';
      ctx.fillStyle = rgba(lab, 0.6 * k);
      ctx.fillText(`● TRACKING ${visible.length}  ${target.lock > 0.8 ? "LOCKED" : "SCANNING"}`, 18, 88);
    }
  }

  /* ---------- loop ---------- */

  function step(dt: number, live: boolean) {
    time += dt;
    frameNo++;
    if (frameNo % (lowQ ? 6 : 3) === 0) computeField();
    flowT += dt * S.flowSpeed * (1 + 0.7 * boost * S.hoverBoost);
    computeFibers();
    hoverTest();
    boost += ((hoverNear ? 1 : 0) - boost) * Math.min(1, dt * 3);
    updateTarget(dt);
    updatePoints(dt);
    if (live) {
      spawnTwinkles(dt);
      const expected = 6 * S.signals * areaK * dt;
      if (Math.random() < expected) {
        const [c, r] = randomRegionCell();
        spawnSignal(c, r);
      }
    }
    updateSignals(dt);
    for (const t of twinkles) t.life -= dt;
    twinkles = twinkles.filter((t) => t.life > 0);
  }

  function render(dt: number, live: boolean) {
    const k = clamp(1 - window.scrollY / (h * 1.05), 0, 1);
    const introT = S.intro && !reduced ? time : 99;
    const diag = Math.hypot(w, h);
    const scanR = introT < 3 ? Math.pow(introT * 1.1, 1.6) * 700 : Infinity;
    const scanning = scanR < diag * 1.2;

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, w, h);

    if (layerDirty || scanning) {
      drawLayer(scanning ? scanR : Infinity);
      layerDirty = false;
    }
    // The circuit stays visible everywhere; it is only slightly calmer below the hero.
    const cellK = 0.8 + 0.2 * k;
    ctx.globalAlpha = cellK;
    ctx.drawImage(layer, 0, 0, w, h);
    ctx.globalAlpha = 1;

    if (scanning) {
      ctx.strokeStyle = rgba(SIG, 0.35 * (1 - scanR / (diag * 1.2)));
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(target.x, target.y, scanR, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "lighter";
    drawFocusCells(cellK);
    for (const t of twinkles) bar(t.c, t.r, SIG, Math.sin((Math.PI * t.life) / t.max) * 0.9 * cellK);
    drawSignals(cellK);

    // Filaments are the Home hero's centerpiece; on other pages they stay faint behind the text.
    const heroGlow = window.location.pathname === "/" ? 0.35 + 0.65 * k : 0.28;
    const I = S.intensity * heroGlow * (1 + 0.35 * boost * S.hoverBoost) * clamp(introT / 1.2, 0, 1);
    drawFibers(I);
    drawPulses(I, live);
    drawStrokes(I, dt);
    drawSurges(I, dt, live);
    drawSource(I);

    drawShield(k);
    ctx.globalCompositeOperation = "source-over";
    drawHUD(k, introT);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    let dt = (now - last) / 1000;
    last = now;
    if (!(dt > 0)) dt = 1 / 60;
    // adaptive quality: sustained < ~36 fps switches to a lighter mode
    if (dt > 0.028) slow++;
    else slow = Math.max(0, slow - 1);
    if (slow > 90) lowQ = true;
    dt = Math.min(dt, 0.05) * S.speed;
    step(dt, true);
    render(dt, true);
  }

  function renderStill() {
    time = 6;
    flowT = 0.4;
    step(0, false);
    render(0, false);
  }

  /* ---------- events ---------- */

  const onMove = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.moved = true;
    pointer.lastT = time;
  };
  const onLeave = () => {
    pointer.active = false;
    hoverNear = false;
  };
  const onDown = (e: PointerEvent) => {
    if (!S.interactive || reduced) return;
    const el = e.target as Element | null;
    if (el?.closest("input, textarea, select")) return;
    const x = e.clientX;
    const y = e.clientY;
    // circuit: burst of signals from the clicked cell
    const c = Math.round((x - cell / 2) / cell);
    const r = Math.round((y - rowH / 2) / rowH);
    for (let n = 0; n < 8; n++) spawnSignal(c, clamp(r + (n % 3) - 1, 0, rows - 1), n % 2 ? 1 : -1, n < 3);
    // HUD: focus the nearest tracked point
    let best: Point | null = null;
    let bd = Infinity;
    for (const p of points) {
      const d = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (d < bd) {
        bd = d;
        best = p;
      }
    }
    if (best) best.focusUntil = time + 2.2;
    // filaments: band from the clicked fiber, or a surge from the source
    const nf = nearestFiber(x, y);
    surges.push({ s: nf.d2 < 256 ? nf.s : 0, life: 1 });
    if (surges.length > 6) surges.shift();
  };

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      // ignore small height changes from mobile browser toolbars
      if (window.innerWidth === w && Math.abs(window.innerHeight - h) < 120) return;
      setup();
      if (reduced) renderStill();
    }, 150);
  };
  const onVisibility = () => {
    if (reduced) return;
    if (document.hidden) cancelAnimationFrame(raf);
    else {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  setup();
  window.addEventListener("resize", onResize);
  if (reduced) {
    renderStill();
    // fonts may load after the first paint; redraw once they're ready
    document.fonts?.ready.then(renderStill).catch(() => {});
  } else {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  return () => {
    cancelAnimationFrame(raf);
    window.clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    document.documentElement.removeEventListener("mouseleave", onLeave);
    window.removeEventListener("blur", onLeave);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
