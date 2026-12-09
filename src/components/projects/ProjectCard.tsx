import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/lib/types";
import { hasHref } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: Project }) {
  if (project.comingSoon) return <ComingSoonCard project={project} />;
  return (
    <article className="group relative flex h-full flex-col border border-line bg-ink-2 transition-all duration-200 hover:-translate-y-1 hover:border-violet hover:shadow-[6px_6px_0_0_var(--color-violet-deep)]">
      <ProjectCover project={project} className="aspect-[16/9] border-b border-line" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-lavender">{project.categories[0]}</span>
          {project.draft && <span className="bg-volt px-1.5 font-pixel text-[9px] text-ink">DRAFT</span>}
          <StatusBadge status={project.status} className="ml-auto" />
        </div>
        <h3 className="mt-3 font-pixel text-lg uppercase leading-tight text-paper">
          {/* Stretched link makes the whole card clickable while keeping inner links usable */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{project.summary}</p>
        {project.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.slice(0, 4).map((t) => (
              <li key={t} className="border border-line px-2 py-0.5 font-mono text-[10px] text-paper/80">
                {t}
              </li>
            ))}
            {project.technologies.length > 4 && (
              <li className="px-1 py-0.5 font-mono text-[10px] text-mute">+{project.technologies.length - 4}</li>
            )}
          </ul>
        )}
        <div className="relative z-10 mt-5 flex items-center gap-4 border-t border-line pt-4 font-pixel text-[10px] uppercase">
          <span className="inline-flex items-center gap-1 text-lavender group-hover:text-violet-bright">
            Details <ArrowUpRight size={12} />
          </span>
          {hasHref(project.repoUrl) && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-mute hover:text-paper">
              <GithubIcon size={12} /> Code
            </a>
          )}
          {hasHref(project.demoUrl) && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-mute hover:text-paper">
              <ExternalLink size={12} /> Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/** Clearly labeled placeholder: no link, no status, no technologies. */
function ComingSoonCard({ project }: { project: Project }) {
  return (
    <article
      className="relative flex h-full flex-col border border-dashed border-line bg-ink-2/60"
      aria-label={`${project.title}: coming soon`}
    >
      <ProjectCover project={project} className="aspect-[16/9] border-b border-dashed border-line opacity-60" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-lavender">{project.categories[0]}</span>
          <span className="ml-auto border border-lavender/40 px-2 py-1 font-pixel text-[10px] uppercase text-lavender">
            Coming soon
          </span>
        </div>
        <h3 className="mt-3 font-pixel text-lg uppercase leading-tight text-paper/70">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{project.summary}</p>
      </div>
    </article>
  );
}
