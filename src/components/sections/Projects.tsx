import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

type ProjectsProps = {
  projects: Project[];
};

/**
 * The Projects section (docs/DESIGN.md, section 9): one `ProjectCard` per
 * project, in the order of the data (the owner's decision, O10), all the same
 * size. There is no featured style.
 *
 * Layout: the cards are a grid with the approved 24px gap, one column below
 * 1024px and two columns from 1024px ("one column on mobile, two on
 * desktop"). The tablet width follows the mobile layout, as it does for the
 * type sizes (O4). That is the same geometry as spans of 6 of the 12-column
 * grid, and a last card alone in its row stays on the left. A plain grid is
 * used because its tracks (`minmax(0, 1fr)`) can shrink, so the section never
 * widens the page. The cards are the items of a list.
 *
 * Nothing is shown below the heading while there are no projects.
 */
export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects" tone="surface" label="Projects" title="My projects">
      {projects.length > 0 ? (
        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}
