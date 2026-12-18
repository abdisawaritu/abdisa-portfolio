import { formatPartialDate } from "@/lib/period";
import type { DateRange } from "@/types";

type PeriodTextProps = {
  period: DateRange;
};

/**
 * A period as text, such as "Oct 2026 – Nov 2026" or "2023 – 2027". Each date
 * is a `<time>` element. A screen reader hears "to" between the two dates
 * instead of the dash, and "Present" for an end that is still going on. It
 * renders inline, so the caller supplies the element and its text style.
 */
export function PeriodText({ period }: PeriodTextProps) {
  return (
    <>
      <time dateTime={period.start}>{formatPartialDate(period.start)}</time>
      <span aria-hidden="true"> – </span>
      <span className="sr-only"> to </span>
      {period.end === "present" ? (
        "Present"
      ) : (
        <time dateTime={period.end}>{formatPartialDate(period.end)}</time>
      )}
    </>
  );
}
