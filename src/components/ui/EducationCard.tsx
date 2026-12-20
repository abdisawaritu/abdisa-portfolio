import { PeriodText } from "@/components/ui/PeriodText";
import { Tag } from "@/components/ui/Tag";
import { formatPartialDate } from "@/lib/period";
import type { Education } from "@/types";
import { ResumeIcon } from "./ResumeIcons";
import { MetaItem, ResumeCard, StatusBadge } from "./ResumeParts";

/**
 * One school in the academic timeline: a card with its dates and status, the
 * degree as an H4, the school and the relevant courses. Where the column is at
 * least 20rem wide, a round marker sits beside the card, joined to the next one
 * by a red line. A part with no content is left out.
 */
export function EducationCard({ entry }: { entry: Education }) {
  const {
    institution,
    qualification,
    period,
    status,
    location,
    coursework,
    notes,
  } = entry;
  const graduation =
    status === "in-progress" && period && period.end !== "present"
      ? formatPartialDate(period.end)
      : null;

  return (
    <li className="group relative not-last:after:absolute not-last:after:top-14 not-last:after:-bottom-8 not-last:after:left-5 not-last:after:hidden not-last:after:w-px not-last:after:bg-accent/40 @min-[20rem]:pl-14 @min-[20rem]:not-last:after:block">
      <span
        aria-hidden="true"
        className="absolute top-4 left-0 hidden size-10 items-center justify-center rounded-full border border-accent/50 bg-resume-card text-accent transition-colors duration-200 group-hover:border-contact-fill group-hover:bg-contact-fill group-hover:text-white motion-reduce:transition-none @min-[20rem]:flex"
      >
        <ResumeIcon name="graduation" className="size-5" />
      </span>
      <ResumeCard>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {period ? (
            <p className="text-label text-muted">
              <PeriodText period={period} />
            </p>
          ) : null}
          {status ? <StatusBadge status={status} /> : null}
        </div>
        <h4 className="mt-3 text-lg font-semibold">{qualification}</h4>
        <p className="mt-1 font-medium text-accent">{institution}</p>
        {graduation || location ? (
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {graduation ? (
              <MetaItem icon="calendar">
                Expected graduation {graduation}
              </MetaItem>
            ) : null}
            {location ? <MetaItem icon="pin">{location}</MetaItem> : null}
          </ul>
        ) : null}
        {coursework && coursework.length > 0 ? (
          <>
            <p className="mt-4 text-sm font-medium">Relevant coursework</p>
            <ul
              aria-label="Relevant coursework"
              className="mt-2 flex flex-wrap gap-1.5 [--color-accent-soft:var(--color-resume)] [--color-accent:var(--color-foreground)]"
            >
              {coursework.map((course) => (
                <li key={course}>
                  <Tag>{course}</Tag>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {notes ? <p className="mt-4 text-muted">{notes}</p> : null}
      </ResumeCard>
    </li>
  );
}
