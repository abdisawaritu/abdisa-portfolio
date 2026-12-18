import type { ReactNode } from "react";
import { PeriodText } from "@/components/ui/PeriodText";
import type { DateRange, Pending } from "@/types";

type TimelineEntryProps = {
  /** `null` while the dates are pending: no period label is shown. */
  period: Pending<DateRange>;
  children: ReactNode;
};

/**
 * One dated entry (docs/DESIGN.md, section 9), used by the Experience and
 * Education sections: a period label and the details next to it.
 *
 * Layout: from 768px a `md:grid-12` wrapper puts the label in columns 1 to 3
 * and the details in columns 4 to 12, and `md:items-baseline` lines the
 * label up with the first line of the details (the title). Below 768px the
 * label sits above the details, with 8px between them. The grid starts at
 * 768px for the same reason as in the Hero.
 *
 * The label is Geist Mono 14px in `muted` (the `text-label` style); the dates
 * are described in `PeriodText`. An entry whose dates are still pending
 * (`null`) shows no label, and its details keep their place in columns 4 to
 * 12 (`md:col-start-4`) instead of moving into the empty label columns.
 *
 * `wrap-anywhere` on the details lets a long word break at a very large text
 * size instead of running past the edge of the page (found in browser
 * testing at 200% text size at 320px). At the default size nothing is broken.
 */
export function TimelineEntry({ period, children }: TimelineEntryProps) {
  return (
    <div className="md:grid-12 md:items-baseline">
      {period ? (
        <p className="text-label text-muted md:col-span-3">
          <PeriodText period={period} />
        </p>
      ) : null}
      <div
        className={
          period
            ? "mt-2 wrap-anywhere md:col-span-9 md:col-start-4 md:mt-0"
            : "wrap-anywhere md:col-span-9 md:col-start-4"
        }
      >
        {children}
      </div>
    </div>
  );
}
