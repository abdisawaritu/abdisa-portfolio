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
