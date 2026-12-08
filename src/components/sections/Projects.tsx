import { getVisibleProjects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

export function Projects() {
  const projects = getVisibleProjects();
  return (
    <Section
      id="projects"
      index="03"
      kicker="projects"
      title="Selected"
      accent="levels"
      intro="Academic research, apps, and experiments. Filter by category or search by name or technology. Each card opens a full case study."
      className="bg-ink-2/40"
    >
      <ProjectGallery projects={projects} />
    </Section>
  );
}
