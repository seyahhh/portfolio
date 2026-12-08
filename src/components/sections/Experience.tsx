import { timeline } from "@/data/experience";
import type { TimelineKind } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Reveal, Section } from "@/components/ui/Section";
import { Placeholder } from "@/components/ui/Placeholder";

const kindStyle: Record<TimelineKind, string> = {
  Education: "bg-volt text-ink",
  Experience: "bg-violet text-white",
  Leadership: "bg-lavender text-ink",
  Organization: "bg-charcoal text-paper border border-line",
  Training: "bg-[#7b8cff] text-ink",
  Certification: "bg-emerald-300 text-ink",
};

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      kicker="experience & education"
      title="Save"
      accent="points"
      intro="School, work, and the organizations I've helped run."
    >
      <ol className="relative ml-3 border-l-2 border-dashed border-line sm:ml-6">
        {timeline.map((t, i) => (
          <li key={t.id} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            {/* pixel node */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[9px] top-1 h-4 w-4 border-2 border-ink",
                i === 0 ? "bg-volt" : "bg-violet",
              )}
            />
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className={cn("px-2 py-0.5 font-pixel text-[9px] uppercase", kindStyle[t.kind])}>{t.kind}</span>
                {t.period ? (
                  <span className="font-mono text-xs text-mute">{t.period}</span>
                ) : (
                  <Placeholder label="dates" />
                )}
              </div>
              <h3 className="mt-3 text-xl font-semibold text-paper">{t.title}</h3>
              <p className="mt-1 font-mono text-sm text-lavender">{t.organization}</p>
              {t.description && <p className="mt-3 max-w-2xl leading-relaxed text-mute">{t.description}</p>}
              {t.highlights && (
                <ul className="mt-3 max-w-2xl space-y-1.5 text-sm text-paper/85">
                  {t.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-violet" aria-hidden="true">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
      <Placeholder
        label="internships, training, and certifications → src/data/experience.ts"
        className="mt-10"
      />
    </Section>
  );
}
