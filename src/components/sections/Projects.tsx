import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

type ProjectsProps = {
  /** The line below the heading. */
  intro: string;
  projects: Project[];
};

/** The Section's `aria-labelledby` points at the H2 through this id. */
const headingId = "projects-heading";

/**
 * The Projects section (docs/DESIGN.md, section 9), after the owner's design
 * reference of 2026-12-19: a centered heading with a line of text, then one
 * card per project, in the order of the data. It has the blue style of the
 * About and Skills sections.
 *
 * Layout: the cards are in one or two columns with the approved 24px gap. It
 * depends on the width of the content in rem, so enlarged text gets one column.
 * At the default text size there are two columns from 736px.
 *
 * No cards are shown while there are no projects.
 */
export function Projects({ intro, projects }: ProjectsProps) {
  return (
    <Section
      id="projects"
      tone="surface"
      aria-labelledby={headingId}
      className="electric-glow"
    >
      <div className="mx-auto max-w-2xl text-center">
        <div
          aria-hidden="true"
          className="mx-auto h-1 w-20 rounded-full bg-linear-to-r from-electric/10 via-electric to-electric/10"
        />
        <h2 id={headingId} className="mt-4 wrap-anywhere text-h2">
          Featured <span className="text-electric">Projects</span>
        </h2>
        <p className="mt-3 text-balance text-muted">{intro}</p>
      </div>
      {projects.length > 0 ? (
        <div className="@container mt-8">
          <ul className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
