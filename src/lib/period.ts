import type { PartialDate } from "@/types";

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * Formats a year or a year and month for display: "2026-10" becomes
 * "Oct 2026" and "2026" stays "2026". The month names are fixed, so the text
 * does not depend on the server's or the visitor's locale.
 */
export function formatPartialDate(date: PartialDate): string {
  const [year, month] = date.split("-");
  const monthName: string | undefined = month
    ? monthNames[Number(month) - 1]
    : undefined;

  return monthName ? `${monthName} ${year}` : year;
}

/**
 * Formats a full date for display: "2026-08-31" becomes "31 Aug 2026". The
 * month names are fixed, like those of `formatPartialDate`. Anything that is
 * not a real date in the form "YYYY-MM-DD" is returned as it is.
 */
export function formatIsoDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const monthName: string | undefined = match
    ? monthNames[Number(match[2]) - 1]
    : undefined;

  if (!match || !monthName || Number(match[3]) < 1 || Number(match[3]) > 31) {
    return date;
  }

  return `${Number(match[3])} ${monthName} ${match[1]}`;
}
