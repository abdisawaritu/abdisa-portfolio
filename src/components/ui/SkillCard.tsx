import type { SkillGroup } from "@/types";
import { electricBadgeClasses } from "./ElectricParts";
import { SkillIcon, SkillIconBadge, skillPanelClasses } from "./SkillParts";

type SkillCardProps = SkillGroup & {
  /** The id of the H3, which names the list of badges. */
  headingId: string;
};

/* A thin line above the badges that fades out to the right. */
const dividerClasses =
  "relative pt-4 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-linear-to-r before:from-electric/60 before:to-transparent";

/**
 * A category of skills: its icon and name, a sentence about it and its skills
 * as badges (docs/DESIGN.md, sections 7 and 9). It is an item of the grid of
 * cards, and its three parts are rows of that grid (`subgrid`). So they line up
 * across the cards of a row when one name or sentence needs more lines. The
 * name moves below its icon when less than 10rem is left beside it, which
 * happens on a small phone with enlarged text.
 */
export function SkillCard({
  headingId,
  category,
  description,
  icon,
  skills,
}: SkillCardProps) {
  return (
    <li className="group row-span-3 grid grid-rows-subgrid">
      <div
        className={`row-span-3 grid grid-rows-subgrid gap-y-4 ${skillPanelClasses}`}
      >
        <div className="flex flex-wrap items-center gap-4">
          <SkillIconBadge icon={icon} />
          <h3 id={headingId} className="flex-1 basis-40 text-h3">
            {category}
          </h3>
        </div>
        <p className="text-balance text-muted">{description}</p>
        <ul
          aria-labelledby={headingId}
          className={`flex flex-wrap content-start gap-2 ${dividerClasses}`}
        >
          {skills.map((skill) => (
            <li
              key={skill.name}
              className={`flex items-center gap-2 py-1.5 ${electricBadgeClasses}`}
            >
              <SkillIcon
                icon={skill.icon}
                className="size-5 shrink-0 text-electric"
              />
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
