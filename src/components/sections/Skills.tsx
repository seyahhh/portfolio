"use client";

import { useState } from "react";
import { BarChart3, Brain, Briefcase, Code2, Palette, Users } from "lucide-react";
import { skillGroups } from "@/data/skills";
import type { SkillGroup } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Reveal, Section } from "@/components/ui/Section";

const icons: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  chart: BarChart3,
  brain: Brain,
  palette: Palette,
  briefcase: Briefcase,
  users: Users,
};

// Outline accents cycle through the palette, like numbered callout cards.
const accents = [
  { border: "border-violet/70", text: "text-violet-bright", bg: "bg-violet-fill" },
  { border: "border-lavender/60", text: "text-lavender", bg: "bg-lavender" },
  { border: "border-[#7b8cff]/60", text: "text-[#9aa6ff]", bg: "bg-[#7b8cff]" },
];

export function Skills() {
  const [showSource, setShowSource] = useState(false);

  return (
    <Section
      id="skills"
      index="02"
      kicker="skills & technologies"
      title="Inventory"
      accent="unlocked"
      intro="Tools and skills I've used in real coursework and projects. Each one notes where it came from."
    >
      <div className="mb-8 flex justify-end">
        <button
          type="button"
          role="switch"
          aria-checked={showSource}
          onClick={() => setShowSource((s) => !s)}
          className="inline-flex items-center gap-3 font-pixel text-[11px] uppercase text-mute hover:text-lavender"
        >
          Show where I used each
          <span className={cn("relative h-4 w-8 border border-line transition-colors", showSource && "bg-violet/40")}>
            <span
              className={cn(
                "absolute top-0.5 h-2.5 w-2.5 bg-paper transition-all",
                showSource ? "left-[18px]" : "left-0.5",
              )}
            />
          </span>
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon];
          const a = accents[i % accents.length];
          return (
            <Reveal key={g.id} delay={i * 0.04}>
              <article
                className={cn(
                  "group h-full rounded-xl border-2 bg-ink-2/70 p-5 transition-transform duration-200 hover:-translate-y-1",
                  a.border,
                )}
              >
                <header className="flex items-start gap-3">
                  <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full font-pixel text-xs text-ink", a.bg)}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className={cn("font-pixel text-sm uppercase leading-tight", a.text)}>{g.title}</h3>
                    <p className="mt-1 text-xs text-mute">{g.description}</p>
                  </div>
                  <Icon size={18} className={cn("ml-auto shrink-0", a.text)} aria-hidden="true" />
                </header>
                <ul className="mt-5 space-y-2">
                  {g.skills.map((s) => (
                    <li key={s.name} className="border-t border-line/70 pt-2">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm text-paper">{s.name}</span>
                        {s.level && (
                          <span className="flex gap-0.5" aria-label={`Level ${s.level} of 5`}>
                            {[1, 2, 3, 4, 5].map((n) => (
                              <span key={n} className={cn("h-2 w-2", n <= s.level! ? a.bg : "bg-line")} />
                            ))}
                          </span>
                        )}
                      </div>
                      {showSource && s.usedIn && <p className="mt-0.5 font-mono text-[11px] text-mute">↳ {s.usedIn}</p>}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
