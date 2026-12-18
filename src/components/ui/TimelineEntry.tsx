import type { ReactNode } from "react";
import { formatPartialDate } from "@/lib/period";
import type { DateRange } from "@/types";

type TimelineEntryProps = {
  period: DateRange;
  children: ReactNode;
};

/**
 * One dated entry (docs/DESIGN.md, section 9), used by the Experience section
 * and by Education: a period label and the details next to it.
 *
 * Layout: from 768px a `md:grid-12` wrapper puts the label in columns 1 to 3
 * and the details in columns 4 to 12, and `md:items-baseline` lines the
 * label up with the first line of the details (the title). Below 768px the
 * label sits above the details, with 8px between them. The grid starts at
 * 768px for the same reason as in the Hero.
 *
 * The label is Geist Mono 14px in `muted` (the `text-label` style). Each date
 * is a `<time>` element. A screen reader hears "to" between the two dates
 * instead of the dash, and "Present" for an end that is still going on.
 *
 * `wrap-anywhere` on the details lets a long word break at a very large text
 * size instead of running past the edge of the page (found in browser
 * testing at 200% text size at 320px). At the default size nothing is broken.
 */
export function TimelineEntry({ period, children }: TimelineEntryProps) {
  return (
    <div className="md:grid-12 md:items-baseline">
      <p className="text-label text-muted md:col-span-3">
        <time dateTime={period.start}>{formatPartialDate(period.start)}</time>
        <span aria-hidden="true"> – </span>
        <span className="sr-only"> to </span>
        {period.end === "present" ? (
          "Present"
        ) : (
          <time dateTime={period.end}>{formatPartialDate(period.end)}</time>
        )}
      </p>
      <div className="mt-2 wrap-anywhere md:col-span-9 md:mt-0">{children}</div>
    </div>
  );
}
