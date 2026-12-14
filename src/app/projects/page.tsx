import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getVisibleProjects } from "@/data/projects";
import type { ProjectStatus } from "@/lib/types";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Section";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { MingMingSays } from "@/components/mascot/MingMingSays";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Academic research, apps, and experiments by Freesia Mae Masakayan, each with a full case study.",
};

const STATUS_ORDER: ProjectStatus[] = ["Completed", "In Progress", "Planning", "Concept"];

export default function ProjectsPage() {
  const projects = getVisibleProjects();
  const real = projects.filter((p) => !p.comingSoon);
  const comingSoon = projects.length - real.length;
  const byStatus = STATUS_ORDER.map((s) => ({ status: s, count: real.filter((p) => p.status === s).length })).filter(
    (s) => s.count > 0,
  );

  return (
    <div className="relative isolate pb-24 pt-28 sm:pt-32">
      <MingMingSays line="pick one. any one. I'll wait." />

      {/* Night-city backdrop behind the header, fading into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden sm:h-[680px]"
        style={{
          maskImage: "linear-gradient(to bottom, black 35%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 35%, transparent 100%)",
        }}
      >
        <Image
          src="/images/projects/backdrop-night-city.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom opacity-50 [image-rendering:pixelated]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/20" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-lavender">
            <span className="text-violet">02</span> {"//"} projects
          </p>
          <h1 className="font-pixel text-4xl uppercase leading-[1.05] text-paper sm:text-6xl">
            All <span className="text-glow text-violet">levels</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            Academic research, apps, and experiments. Filter by category or search by name or technology. Each card
            opens a full case study.
          </p>

          {/* Progress at a glance */}
          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3" aria-label="Projects by status">
            {byStatus.map(({ status, count }) => (
              <li key={status} className="flex items-center gap-2.5">
                <StatusBadge status={status} />
                <span className="font-mono text-sm text-paper">{count}</span>
              </li>
            ))}
            {comingSoon > 0 && (
              <li className="flex items-center gap-2.5">
                <span className="border border-dashed border-lavender/40 px-2 py-1 font-pixel text-[10px] uppercase text-lavender">
                  Coming soon
                </span>
                <span className="font-mono text-sm text-paper">{comingSoon}</span>
              </li>
            )}
          </ul>
        </Reveal>

        <section aria-labelledby="project-list" className="mt-14">
          <h2 id="project-list" className="sr-only">
            Project list
          </h2>
          <ProjectGallery projects={projects} />
        </section>

        <Reveal>
          <div className="mt-20 flex flex-col items-start gap-5 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-lg text-paper/90">Want the story behind one of these, or have a project in mind?</p>
            <ButtonLink href="/#contact">
              Get in touch <ArrowRight size={14} />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
