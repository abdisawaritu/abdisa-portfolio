import { PeriodText } from "@/components/ui/PeriodText";
import type { Experience } from "@/types";
import { ResumeIcon } from "./ResumeIcons";
import { Badge, MetaItem, ResumeCard, StatusBadge } from "./ResumeParts";

/**
 * One role: the dates, the status (from the end date) and the employment type,
 * the role as an H4, the organization, the place and work mode, and the first
 * highlight as a short description. The other highlights are one press away, in
 * a native `<details>`, so the card stays compact and needs no script. Unknown
 * dates show "Dates coming soon" and no status.
 */
export function ExperienceCard({ job }: { job: Experience }) {
  const {
    title,
    organization,
    employmentType,
    period,
    location,
    workMode,
    highlights,
  } = job;
  const [summary, ...more] = highlights;

  return (
    <li className="group">
      <ResumeCard>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-label text-muted">
            {period ? <PeriodText period={period} /> : "Dates coming soon"}
          </p>
          <div className="flex flex-wrap gap-2">
            {period ? (
              <StatusBadge
                status={period.end === "present" ? "in-progress" : "completed"}
              />
            ) : null}
            {employmentType ? <Badge>{employmentType}</Badge> : null}
          </div>
        </div>
        <h4 className="mt-3 text-lg font-semibold">{title ?? organization}</h4>
        {title ? (
          <p className="mt-1 font-medium text-electric">{organization}</p>
        ) : null}
        {location || workMode ? (
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
            {location ? <MetaItem icon="pin">{location}</MetaItem> : null}
            {workMode ? (
              <MetaItem icon="briefcase">{workMode}</MetaItem>
            ) : null}
          </ul>
        ) : null}
        {summary ? <p className="mt-3 text-muted">{summary}</p> : null}
        {more.length > 0 ? (
          <details className="group/more mt-1">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-medium text-electric underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              More about this role
              <span className="sr-only"> at {organization}</span>
              <ResumeIcon
                name="chevron"
                className="size-4 shrink-0 transition-transform duration-200 group-open/more:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <ul className="list-disc space-y-2 pl-4 text-muted marker:text-electric @min-[17rem]:pl-5">
              {more.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </details>
        ) : null}
      </ResumeCard>
    </li>
  );
}
