import type { ReactNode } from "react";
import type { EducationStatus } from "@/types";
import { electricCardClasses } from "./ElectricParts";
import { ResumeIcon, type ResumeIconName } from "./ResumeIcons";

/*
 * The parts shared by the cards of the Education section (docs/DESIGN.md,
 * section 9), in the blue style of the Feature section. Inside that section
 * `accent` is `electric`; red is used for two small accents only (the line on
 * the top edge of a card and the clock of "Ongoing"). The container queries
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
        <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric @min-[17rem]:flex">
          <ResumeIcon name={icon} className="size-5" />
        </span>
        <span className="min-w-0">{title}</span>
      </h3>
      {children}
    </div>
  );
}

/**
 * The box of an entry: the blue card of the Feature section (`electricCardClasses`
 * and its soft blue tint), with a thin red line along its top edge. It rises
 * under the pointer while the list item around it, which must have the class
 * `group`, stays still, so the card cannot slip away from a pointer at its
 * bottom edge.
 */
export function ResumeCard({ children }: { children: ReactNode }) {
  return (
    <div
      className={`relative h-full overflow-hidden bg-linear-to-b from-electric/10 to-transparent p-2 hyphens-auto @min-[17rem]:p-4 @min-[28rem]:p-5 ${electricCardClasses}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-contact via-contact/30 to-transparent opacity-50 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
      />
      {children}
    </div>
  );
}

const badgeClasses =
  "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-sm font-medium @min-[14rem]:px-2.5";

const statuses: Record<
  EducationStatus,
  { label: string; icon: ResumeIconName; classes: string; iconClasses: string }
> = {
  "in-progress": {
    label: "Ongoing",
    icon: "clock",
    classes: "border-electric/20 bg-electric/5 text-foreground",
    iconClasses: "text-contact",
  },
  completed: {
    label: "Completed",
    icon: "check",
    classes: "border-success/40 bg-background text-success",
    iconClasses: "",
  },
};

/**
 * "Ongoing" (normal text with a small red clock) or "Completed" (green with a
 * check), each with its own icon.
 */
export function StatusBadge({ status }: { status: EducationStatus }) {
  const { label, icon, classes, iconClasses } = statuses[status];

  return (
    <span className={`${badgeClasses} ${classes}`}>
      <ResumeIcon
        name={icon}
        className={`hidden size-3.5 shrink-0 @min-[14rem]:block ${iconClasses}`}
      />
      {label}
    </span>
  );
}

/** A quiet label, such as "Internship" or "Training". */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className={`${badgeClasses} border-electric/20 bg-electric/5 text-muted`}>
      {children}
    </span>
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
        className="mt-1 hidden size-4 shrink-0 text-electric @min-[14rem]:block"
      />
      <span className="min-w-0">{children}</span>
    </li>
  );
}
