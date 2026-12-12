import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import { timeline } from "@/data/experience";
import { resumeRequestHref } from "@/data/about";
import type { TimelineEntry } from "@/lib/types";
import { groupTimeline, yearSpan } from "@/lib/timeline";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Section";
import { KindChip } from "@/components/experience/KindChip";
import { RoleMap } from "@/components/experience/RoleMap";
import { MingMingSays } from "@/components/mascot/MingMingSays";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Education, work, and leadership roles of Freesia Mae Masakayan, BS Computer Science (Intelligent Systems) student at LSPU San Pablo.",
};

function EntryCard({ entry, upcoming }: { entry: TimelineEntry; upcoming?: boolean }) {
  return (
    <article className="flex h-full flex-col border border-line bg-ink-2/70 p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-3">
        <KindChip kind={entry.kind} />
        {upcoming && (
          <span className="border border-dashed border-volt/60 px-2 py-0.5 font-pixel text-[9px] uppercase text-volt">
            Upcoming
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug text-paper">{entry.title}</h3>
      <p className="mt-1 font-mono text-sm text-lavender">{entry.organization}</p>
      {entry.period && <p className="mt-2 font-mono text-xs text-mute">{entry.period}</p>}
      {entry.description && <p className="mt-4 leading-relaxed text-mute">{entry.description}</p>}
      {entry.highlights && (
        <ul className="mt-4 space-y-1.5 text-sm text-paper/85">
          {entry.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="text-violet" aria-hidden="true">
                ▸
              </span>
              {h}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function ExperiencePage() {
  const { education, work, roles } = groupTimeline(timeline);
  const [mainWork, ...otherWork] = work;
  const orgCount = new Set(roles.map((r) => r.organization)).size;
  const since = Math.min(...roles.map((r) => yearSpan(r.period)?.start ?? Infinity));

  const stats = [
    { value: String(roles.length), label: "leadership & org roles" },
    { value: String(orgCount), label: "organizations" },
    ...(Number.isFinite(since) ? [{ value: String(since), label: "serving since" }] : []),
  ];

  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <MingMingSays line="she runs elections. I run naps." />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender">
            <span className="text-violet">03</span> {"//"} experience
          </p>
          <h1 className="font-pixel text-4xl uppercase leading-[1.05] text-paper sm:text-6xl">
            Save <span className="text-glow text-violet">points</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            School, work, and the organizations I&apos;ve helped run.
          </p>
          <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col border border-line bg-ink-2/70 px-4 py-3">
                <dt className="order-2 mt-1 font-mono text-[10px] uppercase tracking-wider text-mute">{s.label}</dt>
                <dd className="font-pixel text-2xl text-paper">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Now & next */}
        <section aria-labelledby="now-next" className="mt-16">
          <Reveal>
            <h2 id="now-next" className="font-pixel text-lg uppercase text-paper">
              <span className="text-violet">▸</span> Now &amp; next
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {education.map((e) => (
              <Reveal key={e.id} className="h-full">
                <EntryCard entry={e} />
              </Reveal>
            ))}
            {mainWork && (
              <Reveal className="h-full">
                <EntryCard entry={mainWork} upcoming={/upcoming/i.test(mainWork.period ?? "")} />
              </Reveal>
            )}
          </div>
          {otherWork.map((w) => (
            <Reveal key={w.id}>
              <p className="mt-5 font-mono text-sm text-mute">
                <span className="text-paper">Also:</span> {w.title} · {w.organization}
              </p>
            </Reveal>
          ))}
        </section>

        {/* Leadership & organizations */}
        <section aria-labelledby="roles" className="mt-20">
          <Reveal>
            <h2 id="roles" className="font-pixel text-lg uppercase text-paper">
              <span className="text-violet">▸</span> Leadership &amp; organizations
            </h2>
            <p className="mt-3 max-w-2xl text-mute">
              Student elections, class representation, and club work at LSPU San Pablo, side by side by year.
            </p>
          </Reveal>
          <Reveal className="mt-8">
            <RoleMap roles={roles} />
          </Reveal>
        </section>

        <Reveal>
          <div className="mt-20 flex flex-col items-start gap-5 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-lg text-paper/90">Want the full details? My resume is available on request.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={resumeRequestHref}>
                <Mail size={14} /> Request resume
              </ButtonLink>
              <ButtonLink href="/#credentials" variant="outline">
                See credentials <ArrowRight size={14} />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
