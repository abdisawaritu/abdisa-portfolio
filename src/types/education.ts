import type { DateRange, Pending } from "./common";

export type EducationStatus = "completed" | "in-progress";

export type Education = {
  institution: string;
  qualification: string;
  /** For an in-progress program, the end date is the expected graduation. */
  period: Pending<DateRange>;
  status: Pending<EducationStatus>;
  /** City and region, left out when not shown. */
  location?: string;
  /** Relevant courses, one string per course. */
  coursework?: string[];
  notes?: string;
};
