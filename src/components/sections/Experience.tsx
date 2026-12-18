import { Fragment } from "react";
import { Section } from "@/components/layout/Section";
import { TimelineEntry } from "@/components/ui/TimelineEntry";
import type { Experience as ExperienceEntry } from "@/types";

type ExperienceProps = {
  entries: ExperienceEntry[];
};

/**
 * The Experience section (docs/DESIGN.md, section 9): a list of roles, in the
 * order of the data (the newest first). Each one is a `TimelineEntry`, the
 * period in columns 1 to 3 and the details in columns 4 to 12 from 768px.
 *
 * The details are, from top to bottom: the title (an H3, under the section's
 * H2), the organization, one muted line with the employment type, the
 * location and the work mode, and the highlights as a bulleted list. A part
 * that has no content (a pending title or location, an empty list of
 * highlights) is left out. If the title is pending, the organization becomes
 * the heading.
 *
 * Spacing between entries (the owner's choice, docs/DESIGN.md, O12): a 1px
 * `line` rule with 32px above and 32px below it, and no rule above the first
 * entry. Inside an entry (proposed): 8px from the heading to the organization,
 * 4px to the muted line, 16px to the highlights and 8px between highlights.
 *
 * Nothing is shown below the heading while there are no entries.
 */
export function Experience({ entries }: ExperienceProps) {
  return (
    <Section
      id="experience"
      tone="background"
      label="Experience"
      title="Work experience"
    >
      {entries.length > 0 ? (
        <ol>
          {entries.map((entry, index) => {
            const details = [
              entry.employmentType,
              entry.location,
              entry.workMode,
            ].filter((detail): detail is string => detail !== null);
            const spacing = [
              index > 0 ? "border-t border-line pt-8" : "",
              index < entries.length - 1 ? "pb-8" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <li
                key={`${entry.organization}-${entry.period.start}`}
                className={spacing || undefined}
              >
                <TimelineEntry period={entry.period}>
                  <h3 className="text-h3">
                    {entry.title ?? entry.organization}
                  </h3>
                  {entry.title ? (
                    <p className="mt-2 font-medium">{entry.organization}</p>
                  ) : null}
                  <p className="mt-1 text-muted">
                    {details.map((detail, detailIndex) => (
                      <Fragment key={detail}>
                        {detailIndex > 0 ? (
                          <>
                            {" "}
                            <span aria-hidden="true">·</span>{" "}
                          </>
                        ) : null}
                        {detail}
                      </Fragment>
                    ))}
                  </p>
                  {entry.highlights.length > 0 ? (
                    <ul className="mt-4 list-disc space-y-2 pl-5">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}
                </TimelineEntry>
              </li>
            );
          })}
        </ol>
      ) : null}
    </Section>
  );
}
