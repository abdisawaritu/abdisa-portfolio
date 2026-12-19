import { Section } from "@/components/layout/Section";
import { SkillCard } from "@/components/ui/SkillCard";
import { SkillIconBadge, skillPanelClasses } from "@/components/ui/SkillParts";
import type { SkillGroup } from "@/types";

type SkillsProps = {
  groups: SkillGroup[];
  /** The text of the "Always Learning" panel. */
  learning: string;
};

/** The Section's `aria-labelledby` points at the H2 through this id. */
const headingId = "skills-heading";

/**
 * The Skills section (docs/DESIGN.md, section 9), in the style of the About
 * section: one card per category, then the "Always Learning" panel. Skills are
 * names with an icon, with no levels, ratings or bars (section 11).
 *
 * Layout: the cards are in one, two or three columns with the approved 24px
 * gap. It depends on the width of the content in rem, so enlarged text gets
 * fewer columns. At the default text size there are two columns from 736px and
 * three from 1208px: in a narrower card the longest category would need three
 * lines.
 *
 * A screen reader reads each category as a heading, then its sentence, then a
 * list named after it ("Frontend Development, list, 8 items").
 *
 * No cards are shown while there are no groups.
 */
export function Skills({ groups, learning }: SkillsProps) {
  return (
    <Section
      id="skills"
      tone="background"
      aria-labelledby={headingId}
      className="electric-glow"
    >
      <div
        aria-hidden="true"
        className="h-1 w-20 rounded-full bg-linear-to-r from-electric to-electric/10"
      />
      <h2 id={headingId} className="mt-4 wrap-anywhere text-h2">
        Technical <span className="text-electric">Skills</span>
      </h2>
      <div className="@container mt-8 space-y-6">
        {groups.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 @min-[44rem]:grid-cols-2 @min-[71.5rem]:grid-cols-3">
            {groups.map((group, index) => (
              <SkillCard
                key={group.category}
                headingId={`skills-group-${index}`}
                {...group}
              />
            ))}
          </ul>
        ) : null}
        <div className="group">
          <div
            className={`flex flex-wrap items-center gap-4 ${skillPanelClasses}`}
          >
            <SkillIconBadge icon="book" />
            {/* In one column the panel is laid out like a card: the heading
                beside the icon and the text below both. */}
            <div className="contents @min-[44rem]:block @min-[44rem]:flex-1">
              <h3 className="flex-1 basis-40 text-h3">
                Always <span className="text-electric">Learning</span>
              </h3>
              <p className="basis-full text-balance text-muted @min-[44rem]:mt-1">
                {learning}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
