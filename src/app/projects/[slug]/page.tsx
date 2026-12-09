import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { getProject, getVisibleProjects } from "@/data/projects";
import type { Project } from "@/lib/types";
import { hasHref, isDev } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { PixelFrame, PixelHeart } from "@/components/ui/Pixel";
import { Placeholder, TodoList } from "@/components/ui/Placeholder";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { StatusBadge } from "@/components/projects/StatusBadge";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getVisibleProjects()
    .filter((p) => !p.comingSoon)
    .map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (p?.comingSoon) return {};
  if (!p) return {};
  return { title: p.title, description: p.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.comingSoon) notFound();

  const all = getVisibleProjects().filter((p) => !p.comingSoon);
  const idx = all.findIndex((p) => p.slug === slug);
  const next = all[(idx + 1) % all.length];

  return (
    <article className="pb-24 pt-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link href="/#projects" className="inline-flex items-center gap-2 font-pixel text-[11px] uppercase text-mute hover:text-lavender">
          <ArrowLeft size={14} /> All projects
        </Link>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            {project.categories.map((c) => (
              <span key={c} className="border border-line px-2 py-1 font-mono text-[11px] uppercase text-lavender">
                {c}
              </span>
            ))}
            <StatusBadge status={project.status} />
            {project.draft && <span className="bg-volt px-2 py-1 font-pixel text-[10px] text-ink">DRAFT · hidden in production</span>}
          </div>
          <h1 className="mt-6 font-pixel text-4xl uppercase leading-none text-paper sm:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-mute sm:text-xl">{project.summary}</p>

          <dl className="mt-8 grid gap-px border border-line bg-line sm:auto-cols-fr sm:grid-flow-col">
            <Meta label="Role" value={project.role} placeholder="your role" />
            <Meta label="Context" value={project.context} placeholder="course / context" />
            <Meta label="Year" value={project.year} placeholder="year" />
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            {hasHref(project.repoUrl) && (
              <ButtonLink href={project.repoUrl}>
                <GithubIcon size={14} /> Repository
              </ButtonLink>
            )}
            {hasHref(project.demoUrl) && (
              <ButtonLink href={project.demoUrl} variant="outline">
                <ExternalLink size={14} /> Live demo
              </ButtonLink>
            )}
            {project.links?.filter((l) => hasHref(l.href)).map((l) => (
              <ButtonLink key={l.href} href={l.href} variant="outline">
                {l.label}
              </ButtonLink>
            ))}
          </div>
          <TodoList items={project.todo} className="mt-8" />
        </header>

        <PixelFrame className="mt-12">
          <ProjectCover project={project} className="aspect-[21/9] border border-line" priority />
        </PixelFrame>

        {/* Body */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_260px]">
          <div className="space-y-14">
            <Prose title="Overview" text={project.overview} />
            <Prose title="The problem" text={project.problem} />
            <Prose title="The solution" text={project.solution} />
            <List title="Features" items={project.features} />
            {project.workflow && project.workflow.length > 0 && <Workflow steps={project.workflow} />}
            <List title="Development process" items={project.process} ordered />
            <Screenshots project={project} />
            {project.challenges && project.challenges.length > 0 && (
              <Block title="Challenges & solutions">
                <div className="space-y-4">
                  {project.challenges.map((c, i) => (
                    <div key={i} className="grid gap-px border border-line bg-line md:grid-cols-2">
                      <div className="bg-ink-2 p-5">
                        <p className="font-pixel text-[10px] uppercase text-rose-300">Challenge</p>
                        <p className="mt-2 text-paper/90">{c.challenge}</p>
                      </div>
                      <div className="bg-ink-2 p-5">
                        <p className="font-pixel text-[10px] uppercase text-emerald-300">Solution</p>
                        <p className="mt-2 text-paper/90">{c.solution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Block>
            )}
            <List title="Future improvements" items={project.futureImprovements} />
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {((project.team && project.team.length > 0) || project.adviser) && (
              <div>
                <h2 className="font-pixel text-xs uppercase text-lavender">Team</h2>
                {project.team && project.team.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-paper/85">
                    {project.team.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                )}
                {project.adviser && (
                  <p className="mt-3 text-sm text-mute">
                    Adviser: <span className="text-paper/85">{project.adviser}</span>
                  </p>
                )}
              </div>
            )}
            {project.technologies.length > 0 && (
              <div>
                <h2 className="font-pixel text-xs uppercase text-lavender">Technologies</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <li key={t} className="border border-line bg-ink-2 px-2.5 py-1 font-mono text-xs text-paper/85">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.targetUsers && project.targetUsers.length > 0 && (
              <div>
                <h2 className="font-pixel text-xs uppercase text-lavender">Target users</h2>
                <ul className="mt-4 space-y-2 text-sm text-paper/85">
                  {project.targetUsers.map((u) => (
                    <li key={u} className="flex gap-2">
                      <PixelHeart className="mt-1.5 h-2 w-2.5 shrink-0 text-violet" />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Next project */}
        {next && next.slug !== project.slug && (
          <Link
            href={`/projects/${next.slug}`}
            className="group mt-24 flex items-center justify-between border-t border-line pt-8"
          >
            <span>
              <span className="block font-mono text-xs uppercase text-mute">Next project</span>
              <span className="mt-2 block font-pixel text-2xl uppercase text-paper group-hover:text-violet-bright sm:text-4xl">
                {next.title}
              </span>
            </span>
            <ArrowRight className="text-lavender transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
    </article>
  );
}

/** Shows a metadata cell; missing values show a placeholder in dev and are omitted in production. */
function Meta({ label, value, placeholder }: { label: string; value?: string; placeholder: string }) {
  if (!value && !isDev) return null;
  return (
    <div className="bg-ink-2 p-4">
      <dt className="font-pixel text-[10px] uppercase text-mute">{label}</dt>
      <dd className="mt-1 text-sm text-paper">{value ?? <Placeholder label={placeholder} />}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 flex items-center gap-3 font-pixel text-lg uppercase text-paper">
        <span className="h-3 w-3 bg-violet" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Prose({ title, text }: { title: string; text?: string }) {
  if (!text) return null;
  return (
    <Block title={title}>
      <p className="text-lg leading-relaxed text-paper/85">{text}</p>
    </Block>
  );
}

function List({ title, items, ordered }: { title: string; items?: string[]; ordered?: boolean }) {
  if (!items || items.length === 0) return null;
  return (
    <Block title={title}>
      <ul className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex gap-4 text-paper/85">
            <span className="mt-0.5 shrink-0 font-pixel text-xs text-violet">{ordered ? String(i + 1).padStart(2, "0") : "▸"}</span>
            <span className="leading-relaxed">{it}</span>
          </li>
        ))}
      </ul>
    </Block>
  );
}

/** Pipeline diagram built from plain text steps. */
function Workflow({ steps }: { steps: string[] }) {
  return (
    <Block title="How it works">
      <ol className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-stretch" aria-label="Workflow steps">
        {steps.map((s, i) => (
          <li key={i} className="flex items-center gap-2 md:contents">
            <div className="flex-1 border border-violet/50 bg-violet/10 px-4 py-3 md:min-w-[140px] md:flex-1">
              <span className="block font-pixel text-[10px] text-lavender">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-1 block text-sm text-paper">{s}</span>
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="self-center font-pixel text-violet md:px-1">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </Block>
  );
}

function Screenshots({ project }: { project: Project }) {
  if (!project.screenshots || project.screenshots.length === 0) {
    return <Placeholder label={`screenshots → public/images/projects/${project.slug}/ and project.screenshots`} />;
  }
  return (
    <Block title="Screenshots">
      <div className="grid gap-5 sm:grid-cols-2">
        {project.screenshots.map((s) => (
          <figure key={s.src} className="border border-line bg-ink-2">
            <div className="relative aspect-video">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-contain" />
            </div>
            {s.caption && <figcaption className="border-t border-line p-3 text-xs text-mute">{s.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Block>
  );
}
