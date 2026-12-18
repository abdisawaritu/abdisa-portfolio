import type { ComponentPropsWithoutRef } from "react";

type TagProps = ComponentPropsWithoutRef<"span">;

/*
 * Approved tag style (docs/DESIGN.md, section 7): `accent` text on an
 * `accent-soft` background, Geist Mono 14px (the `text-label` style), 6px
 * radius, and 8px side / 4px top and bottom padding.
 */
const tagClasses =
  "inline-block rounded-tag bg-accent-soft px-2 py-1 text-label text-accent";

/** A short label, such as the name of a skill or a technology. */
export function Tag({ className, ...props }: TagProps) {
  return (
    <span
      className={className ? `${tagClasses} ${className}` : tagClasses}
      {...props}
    />
  );
}
