import type { DateRange, Pending } from "./common";

/** Extend this union when an entry with another employment type is added. */
export type EmploymentType = "Internship";

export type WorkMode = "Hybrid" | "On-site" | "Remote";

export type Experience = {
  title: Pending<string>;
  organization: string;
  /** Left out for a role that was not an employment, such as a university project. */
  employmentType?: EmploymentType;
  period: Pending<DateRange>;
  location: Pending<string>;
  workMode: Pending<WorkMode>;
  /** What the owner did, one string per item. */
  highlights: string[];
};
