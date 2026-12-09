"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ExternalLink, X } from "lucide-react";
import type { Credential, CredentialField } from "@/lib/types";
import { CREDENTIAL_FIELDS, MORE_BADGE_IDS, credlyBadgeUrl, credlyProfileUrl, sortedCredentials } from "@/data/credentials";
import { cn } from "@/lib/utils";
import { CatHead, RingStar, SolidStar } from "./CatHead";

type Filter = "All" | CredentialField;

const monthYear = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" });

/** Credly badge art, with a monogram fallback if the image can't load. */
function BadgeImage({ c, size, className }: { c: Credential; size: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!c.image || failed) {
    const initials = c.issuer
      .split(/[\s,-]+/)
      .filter((w) => /^[A-Z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join("");
    return (
      <span
        className={cn("grid place-items-center rounded-full border-2 border-[#0b0910] bg-white font-pixel text-[#0b0910]", className)}
        style={{ width: size, height: size, fontSize: size / 3.2 }}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }
  return (
    <Image
      src={c.image}
      alt={`${c.name} badge`}
      width={size}
      height={size}
      className={cn("object-contain", className)}
      onError={() => setFailed(true)}
    />
  );
}

export function CredentialsSheet() {
  const all = useMemo(() => sortedCredentials(), []);
  const featured = all.find((c) => c.featured);
  const rest = all.filter((c) => !c.featured);
  const main = rest.filter((c) => !MORE_BADGE_IDS.has(c.id));
  const more = rest.filter((c) => MORE_BADGE_IDS.has(c.id));

  const [filter, setFilter] = useState<Filter>("All");
  const [moreOpen, setMoreOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState<Credential | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const counts = useMemo(() => {
    const m = new Map<Filter, number>([["All", all.length]]);
    CREDENTIAL_FIELDS.forEach((f) => m.set(f, all.filter((c) => c.field === f).length));
    return m;
  }, [all]);

  const certCount = all.filter((c) => c.kind === "Certification").length;
  const latest = all.reduce((a, b) => (a.issued > b.issued ? a : b));
  const matches = (c: Credential) => filter === "All" || c.field === filter;

  // Every awake cat looks at the pointer (only while the sheet is on screen).
  useEffect(() => {
    const root = sheetRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let px = -1;
    let py = -1;
    let raf = 0;
    let visible = false;

    const update = () => {
      raf = 0;
      if (px < 0) return;
      root.querySelectorAll<SVGSVGElement>("[data-cat-eyes]").forEach((svg) => {
        const r = svg.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.58;
        const dx = px - cx;
        const dy = py - cy;
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 160);
        svg.style.setProperty("--ex", `${((dx / d) * 4.6 * k).toFixed(2)}px`);
        svg.style.setProperty("--ey", `${((dy / d) * 4.6 * k).toFixed(2)}px`);
      });
    };
    const schedule = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      schedule();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(root);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  // Open / close the native dialog (gives Esc-to-close and focus handling for free).
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const filters: Filter[] = ["All", ...CREDENTIAL_FIELDS];
  const showMore =
    moreOpen || (filter !== "All" && !main.some(matches) && !(featured && matches(featured)) && more.some(matches));

  /** One cat sticker in the grid. */
  const renderCat = (c: Credential, i: number) => {
    const awake = matches(c);
    const isHover = hovered === c.id;
    return (
      <li key={c.id}>
        <button
          type="button"
          onClick={() => setOpen(c)}
          onMouseEnter={() => setHovered(c.id)}
          onMouseLeave={() => setHovered(null)}
          onFocus={() => setHovered(c.id)}
          onBlur={() => setHovered(null)}
          aria-label={`${c.name}, ${c.issuer}, ${monthYear(c.issued)}. View details`}
          className={cn(
            "cat-card group flex w-full flex-col items-center rounded-2xl p-2 text-center transition-all duration-300 focus-visible:outline-lavender",
            !awake && "scale-95 opacity-35",
          )}
        >
          <span className="relative block w-[112px] pt-9 sm:w-[124px]">
            {/* the badge hides behind the head and pops up on hover */}
            <span
              className={cn(
                "absolute left-1/2 top-[58px] z-0 -translate-x-1/2 transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)]",
                isHover && "-translate-y-[52px] rotate-[-6deg]",
              )}
            >
              <BadgeImage c={c} size={56} />
            </span>
            <CatHead
              className="cat-bob relative z-10 w-full"
              track={awake && !isHover}
              mode={!awake ? "sleep" : isHover ? "love" : "awake"}
              blink={4 + ((i * 7) % 5)}
              blinkDelay={(i * 0.9) % 4}
            />
          </span>
          <span className="mt-2 block text-[13px] font-semibold leading-snug">{c.name}</span>
          <span className="mt-1 block font-mono text-[11px] text-mute">
            {c.issuer.split(",")[0]} · {new Date(c.issued).getFullYear()}
          </span>
        </button>
      </li>
    );
};



  return (
    <div ref={sheetRef} className="relative">
      <div className="pixel-corners relative overflow-hidden border border-lavender/20 bg-[#17131f]/85 px-5 py-8 text-paper sm:px-10 sm:py-12">
        {/* decorative stickers */}
        <RingStar className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rotate-12 opacity-90" rings={4} />
        <SolidStar className="pointer-events-none absolute bottom-10 left-4 h-8 w-8 -rotate-12 text-lavender/40" />
        <RingStar className="pointer-events-none absolute bottom-24 right-8 hidden h-14 w-14 -rotate-6 sm:block" rings={3} />

        {/* counters */}
        <dl className="relative flex flex-wrap gap-x-8 gap-y-3 font-pixel text-[11px] uppercase">
          <div className="flex items-baseline gap-2">
            <dt>Badges</dt>
            <dd className="text-2xl">{all.length}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt>Certification</dt>
            <dd className="text-2xl">{certCount}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt>Latest</dt>
            <dd className="text-2xl">{monthYear(latest.issued)}</dd>
          </div>
          <a
            href={credlyProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 self-center border-2 border-lavender/60 px-3 py-1.5 text-lavender hover:bg-lavender hover:text-ink"
          >
            All on Credly <ExternalLink size={12} />
          </a>
        </dl>

        {/* star filters */}
        <fieldset className="relative mt-8 min-w-0">
          <legend className="sr-only">Filter badges by field</legend>
          <ul className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = filter === f;
              return (
                <li key={f}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 font-pixel text-[10px] uppercase transition-colors",
                      active ? "border-lavender bg-lavender text-ink" : "border-lavender/35 text-paper hover:bg-lavender/10",
                    )}
                  >
                    <SolidStar className="h-3 w-3" filled={active} />
                    {f === "All" ? "All" : f}
                    <span className="opacity-60">{counts.get(f)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </fieldset>
        <p className="sr-only" aria-live="polite">
          {filter === "All" ? `Showing all ${all.length} badges` : `${counts.get(filter)} badges in ${filter}; the others are dimmed`}
        </p>

        {/* featured certification */}
        {featured && (
          <button
            type="button"
            onClick={() => setOpen(featured)}
            onMouseEnter={() => setHovered(featured.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(featured.id)}
            onBlur={() => setHovered(null)}
            className={cn(
              "cat-card group relative mt-10 grid w-full items-center gap-6 rounded-3xl border-2 border-lavender/50 bg-[#211b30] p-5 text-left shadow-[6px_6px_0_0_var(--color-violet-deep)] transition-all sm:grid-cols-[auto_auto_1fr] sm:p-7",
              !matches(featured) && "opacity-40",
            )}
            aria-label={`${featured.name}, ${featured.issuer}. Proctored certification. View details`}
          >
            <span className="absolute -right-3 -top-5 flex rotate-12 items-center">
              <RingStar className="h-20 w-20" rings={4} />
              <span className="absolute inset-0 grid place-items-center pt-1.5 font-pixel text-[8px] font-bold text-lavender">CERT</span>
            </span>
            <CatHead
              className="mx-auto w-28 sm:w-32"
              track={matches(featured) && hovered !== featured.id}
              mode={!matches(featured) ? "sleep" : hovered === featured.id ? "love" : "awake"}
              blink={4.2}
            />
            <BadgeImage c={featured} size={112} className="mx-auto" />
            <span className="block">
              <span className="font-pixel text-[10px] uppercase tracking-wider text-lavender">★ Proctored certification</span>
              <span className="mt-2 block text-xl font-bold leading-tight sm:text-2xl">{featured.name}</span>
              <span className="mt-1 block text-sm">{featured.issuer}</span>
              <span className="mt-3 block font-mono text-xs">
                Issued {monthYear(featured.issued)}
                {featured.expires && ` · Valid until ${monthYear(featured.expires)}`}
              </span>
              {featured.note && <span className="mt-1 block font-mono text-xs text-mute">{featured.note}</span>}
            </span>
          </button>
        )}

        {/* the cat sheet */}
        <ul className="relative mt-10 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-5">
          {main.map(renderCat)}
        </ul>

        {/* basic badges, collapsed by default (opens by itself when a filter only matches these) */}
        {more.length > 0 && (
          <div className="relative mt-10 border-t border-lavender/15 pt-6">
            <button
              type="button"
              aria-expanded={showMore}
              aria-controls="more-badges"
              onClick={() => setMoreOpen((o) => !o)}
              className="mx-auto flex items-center gap-2 rounded-full border-2 border-lavender/35 px-4 py-2 font-pixel text-[10px] uppercase text-paper hover:bg-lavender/10"
            >
              {showMore ? "Hide" : "More badges"} ({more.length})
              <ChevronDown size={14} className={cn("transition-transform", showMore && "rotate-180")} aria-hidden="true" />
            </button>
            {showMore && (
              <ul id="more-badges" className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-5">
                {more.map((c, i) => renderCat(c, i + main.length))}
              </ul>
            )}
          </div>
        )}

        <p className="relative mt-10 text-center font-pixel text-[10px] uppercase opacity-60">
          Hover a cat to say hi · click for details and verification
        </p>
      </div>

      {/* details dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialogRef.current && setOpen(null)}
        className="m-auto w-[min(92vw,640px)] rounded-3xl border-2 border-lavender/50 bg-[#17131f] p-0 text-paper shadow-[8px_8px_0_0_var(--color-violet-deep)] backdrop:bg-[#09070d]/75 backdrop:backdrop-blur-sm"
        aria-labelledby="cred-title"
      >
        {open && (
          <div className="relative p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border-2 border-lavender/50 text-paper hover:bg-lavender hover:text-ink"
            >
              <X size={16} />
            </button>

            <div className="flex items-end gap-2">
              {/* this cat keeps looking at the badge */}
              <CatHead className="w-24" look={[4, 0.5]} blink={3.6} />
              <BadgeImage c={open} size={96} />
            </div>

            <p className="mt-6 font-pixel text-[10px] uppercase tracking-wider text-lavender">
              {open.field}
              {open.kind && ` · ${open.kind === "Certification" ? "Proctored certification" : open.kind}`}
              {open.level && ` · ${open.level}`}
            </p>
            <h3 id="cred-title" className="mt-2 text-2xl font-bold leading-tight">
              {open.name}
            </h3>
            <p className="mt-1 text-mute">{open.issuer}</p>
            <p className="mt-3 font-mono text-sm">
              Issued {monthYear(open.issued)}
              {open.expires ? ` · Valid until ${monthYear(open.expires)}` : " · Does not expire"}
            </p>
            <p className="mt-4 leading-relaxed">{open.summary}</p>
            {open.note && <p className="mt-2 text-sm text-mute">{open.note}</p>}

            {open.skills.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Skills covered">
                {open.skills.map((s) => (
                  <li key={s} className="rounded-full border border-lavender/40 bg-lavender/10 px-2.5 py-0.5 text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            )}

            <a
              href={credlyBadgeUrl(open.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-lavender bg-lavender px-5 py-2.5 font-pixel text-[11px] uppercase text-ink hover:border-violet-bright hover:bg-violet-bright"
            >
              Verify on Credly <ExternalLink size={12} />
            </a>
          </div>
        )}
      </dialog>
    </div>
  );
}
