"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  /** Small terminal-style index, e.g. "02". */
  index: string;
  kicker: string;
  /** Title words; the `accent` word is rendered in violet. */
  title: string;
  accent?: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, index, kicker, title, accent, intro, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-24 sm:py-32", className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender">
            <span className="text-violet">{index}</span> {"//"} {kicker}
          </p>
          <h2
            id={`${id}-title`}
            className="font-pixel text-3xl leading-[1.05] tracking-tight text-paper uppercase sm:text-5xl"
          >
            {title} {accent && <span className="text-violet text-glow">{accent}</span>}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">{intro}</p>}
        </Reveal>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}

/**
 * Fade-and-rise on scroll, done with CSS + IntersectionObserver.
 * Content is visible by default (no JS, reduced motion, crawlers);
 * the animation only applies once the page has hydrated.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen at load: leave it alone (no flash).
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        className,
        state !== "static" && "transition-[opacity,transform] duration-500 ease-out",
        state === "hidden" && "translate-y-4 opacity-0",
      )}
      style={state === "shown" && delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
