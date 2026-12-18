import type { ComponentPropsWithoutRef } from "react";

type CardProps = ComponentPropsWithoutRef<"div">;

/*
 * Approved card style (docs/DESIGN.md, section 7): a `background` fill, a 1px
 * `line` border, 8px radius and 24px padding. Cards are flat, with no
 * elevation effects. The white fill stands out on the light `surface`
 * sections.
 */
const cardClasses = "card-padding rounded-card border border-line bg-background";

/** A bordered box that groups related content. */
export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={className ? `${cardClasses} ${className}` : cardClasses}
      {...props}
    />
  );
}
