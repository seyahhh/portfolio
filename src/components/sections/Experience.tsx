import { ArrowRight } from "lucide-react";
import { timeline } from "@/data/experience";
import { groupTimeline, yearSpan } from "@/lib/timeline";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Section } from "@/components/ui/Section";
import { KindChip } from "@/components/experience/KindChip";

/** Home teaser: school, the next job, and a count of roles. The full list lives on /experience. */
export function Experience() {
  const { education, work, roles } = groupTimeline(timeline);
  const shown = [...education, ...work.slice(0, 1)];
  const since = Math.min(...roles.map((r) => yearSpan(r.period)?.start ?? Infinity));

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
        {shown.map((t, i) => (
          <li key={t.id} className="relative pb-10 pl-8 sm:pl-12">
            <span
              aria-hidden="true"
              className={cn("absolute -left-[9px] top-1 h-4 w-4 border-2 border-ink", i === 0 ? "bg-volt" : "bg-violet-fill")}
            />
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <KindChip kind={t.kind} />
                {t.period && <span className="font-mono text-xs text-mute">{t.period}</span>}
              </div>
              <h3 className="mt-3 text-xl font-semibold text-paper">{t.title}</h3>
              <p className="mt-1 font-mono text-sm text-lavender">{t.organization}</p>
            </Reveal>
          </li>
        ))}
        {roles.length > 0 && (
          <li className="relative pl-8 sm:pl-12">
            <span aria-hidden="true" className="absolute -left-[9px] top-1 h-4 w-4 border-2 border-ink bg-lavender" />
            <Reveal>
              <KindChip kind="Leadership" />
              <h3 className="mt-3 text-xl font-semibold text-paper">
                {roles.length} leadership &amp; organization roles
                {Number.isFinite(since) && <span className="text-mute"> since {since}</span>}
              </h3>
              <p className="mt-1 font-mono text-sm text-lavender">COMELEC, class representative, and club roles</p>
            </Reveal>
          </li>
        )}
      </ol>
      <div className="mt-10">
        <ButtonLink href="/experience">
          See full experience <ArrowRight size={14} />
        </ButtonLink>
      </div>
    </Section>
  );
}
