import type { ReactNode } from "react";

/*
 * Pieces shared by the blue cards of the About, Skills and Projects sections,
 * so they look and react the same (docs/DESIGN.md, section 7).
 */

/*
 * The frame of a card and its hover effect. While the pointer is over the
 * card's `group` it rises 4px, its border gets brighter and it glows. The
 * `group` must be a box around the card: it stays still, so the card cannot
 * slip away from a pointer at its bottom edge. Visitors who prefer reduced
 * motion get the new colors at once and no rise.
 */
export const electricCardClasses =
  "rounded-panel border border-electric/25 bg-background wrap-anywhere transition duration-200 group-hover:border-electric/70 group-hover:shadow-[0_0.5rem_2rem] group-hover:shadow-electric/20 motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none";

/* The small box around the name of a skill or a technology. */
export const electricBadgeClasses =
  "rounded-tag border border-electric/20 bg-electric/5 px-2.5 text-sm font-medium transition-colors duration-200 hover:border-electric/70 hover:bg-electric/15 motion-reduce:transition-none";

/**
 * A round badge for a card's 24px icon. It fills with blue while the pointer is
 * over the card's `group`.
 */
export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric transition-colors duration-200 group-hover:bg-electric group-hover:text-on-accent motion-reduce:transition-none">
      {children}
    </span>
  );
}
