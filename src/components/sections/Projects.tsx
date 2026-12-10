import { ArrowRight } from "lucide-react";
import { getVisibleProjects } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";

/** How many projects the Home teaser shows. The full list lives on /projects. */
const TEASER_COUNT = 4;

export function Projects() {
  const projects = getVisibleProjects();
  const shown = projects.filter((p) => !p.comingSoon).slice(0, TEASER_COUNT);
  return (
    <Section
      id="projects"
      index="03"
      kicker="projects"
      title="Selected"
      accent="levels"
      intro="A few things I've built. The full list, with filters and search, is on the Projects page."
      className="bg-ink-2/40"
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {shown.map((p) => (
          <li key={p.slug}>
            <Reveal className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <ButtonLink href="/projects">
          See all projects <ArrowRight size={14} />
        </ButtonLink>
      </div>
    </Section>
  );
}
