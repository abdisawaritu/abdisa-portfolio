import type { ReactNode } from "react";
import type { EducationStatus } from "@/types";
import { ResumeIcon, type ResumeIconName } from "./ResumeIcons";

/*
 * The parts shared by the cards of the Education section (docs/DESIGN.md,
 * section 9). Inside that section `accent` is red. The container queries
 * measure the column: where it is narrow in rem (a small screen with enlarged
 * text) the cards have less padding and the badges and facts no icon, so that
 * words are not broken in the middle.
 */

/** One of the four parts of the section: an icon and an H3 above its cards. */
export function ResumeColumn({
  icon,
  title,
  children,
}: {
  icon: ResumeIconName;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="@container flex flex-col">
      <h3 className="flex items-center gap-3 wrap-anywhere text-h3">
        <span className="hidden size-10 shrink-0 items-center justify-center rounded-card border border-accent/30 bg-accent-soft text-accent @min-[17rem]:flex">
          <ResumeIcon name={icon} className="size-5" />
        </span>
        <span className="min-w-0">{title}</span>
      </h3>
      {children}
    </div>
  );
}

/**
 * The box of an entry, with a red line along its top. It rises under the
 * pointer while the list item around it, which must have the class `group`,
 * stays still, so the card cannot slip away from a pointer at its bottom edge.
 */
export function ResumeCard({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full overflow-hidden rounded-panel border border-line bg-resume-card p-2 shadow-sm wrap-anywhere hyphens-auto transition duration-200 group-hover:border-accent/50 group-hover:shadow-[0_0.75rem_1.75rem] group-hover:shadow-accent/10 motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none @min-[17rem]:p-4 @min-[28rem]:p-5">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-accent via-accent/30 to-transparent opacity-50 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
      />
      {children}
    </div>
  );
}

const badgeClasses =
  "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-sm font-medium @min-[14rem]:px-2.5";

const statuses: Record<
  EducationStatus,
  { label: string; icon: ResumeIconName; classes: string }
> = {
  "in-progress": {
    label: "Ongoing",
    icon: "clock",
    classes: "border-accent/30 bg-accent-soft text-accent",
  },
  completed: {
    label: "Completed",
    icon: "check",
    classes: "border-success/40 text-success",
  },
};

/** "Ongoing" in red or "Completed" in green, each with its own icon. */
export function StatusBadge({ status }: { status: EducationStatus }) {
  const { label, icon, classes } = statuses[status];

  return (
    <span className={`${badgeClasses} ${classes}`}>
      <ResumeIcon
        name={icon}
        className="hidden size-3.5 shrink-0 @min-[14rem]:block"
      />
      {label}
    </span>
  );
}

/** A quiet label, such as "Internship" or "Training". */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className={`${badgeClasses} border-line text-muted`}>{children}</span>
  );
}

/** A short fact with its icon, as an item of a list. */
export function MetaItem({
  icon,
  children,
}: {
  icon: ResumeIconName;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-1.5">
      <ResumeIcon
        name={icon}
        className="mt-1 hidden size-4 shrink-0 text-accent @min-[14rem]:block"
      />
      <span className="min-w-0">{children}</span>
    </li>
  );
}
