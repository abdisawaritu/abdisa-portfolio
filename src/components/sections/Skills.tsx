import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { SkillGroup } from "@/types";

type SkillsProps = {
  groups: SkillGroup[];
};

/**
 * The Skills section (docs/DESIGN.md, section 9): one card per category, each
 * with its skills as tags. Skills are names only, with no levels, ratings or
 * bars (section 11).
 *
 * Layout: the cards are a grid with the approved 24px gap, one column below
 * 768px, two columns from 768px and three from 1024px. That is the same
 * geometry as spans of 6 and 4 of the 12-column grid, and the cards are
 * left-aligned, so a last row with fewer cards leaves the right side empty. A
 * plain grid is used because its tracks (`minmax(0, 1fr)`) can shrink, so the
 * section never widens the page.
 *
 * Inside a card: the category as an H3 (the section's H2 comes from the
 * Section), 16px below it a wrapping row of tags with 8px between them. The
 * list of tags is named by its H3 (`aria-labelledby`), so a screen reader says
 * "Frontend, list, 8 items". `wrap-anywhere` lets a tag break inside a long
 * word when the text size is very large (a word cannot shrink below its own
 * width otherwise, and `break-words` does not lower that minimum), so the tags
 * stay inside their card instead of widening the page. At the default size no
 * tag is ever broken.
 *
 * Nothing is shown below the heading while there are no groups.
 */
export function Skills({ groups }: SkillsProps) {
  return (
    <Section
      id="skills"
      tone="background"
      label="Skills"
      title="Technical skills"
    >
      {groups.length > 0 ? (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => {
            const headingId = `skills-group-${index}`;

            return (
              <li key={group.category}>
                <Card className="h-full wrap-anywhere">
                  <h3 id={headingId} className="text-h3">
                    {group.category}
                  </h3>
                  <ul
                    aria-labelledby={headingId}
                    className="mt-4 flex flex-wrap gap-2"
                  >
                    {group.skills.map((skill) => (
                      <li key={skill}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </Card>
              </li>
            );
          })}
        </ul>
      ) : null}
    </Section>
  );
}
