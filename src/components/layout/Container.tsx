import type { ComponentPropsWithoutRef } from "react";

type ContainerProps = ComponentPropsWithoutRef<"div">;

/**
 * Centers page content and limits it to 1152px, with 16px, 24px or 32px of
 * side padding outside that width (docs/DESIGN.md, section 6). The sizes come
 * from the `page-container` utility in `src/app/globals.css`.
 */
export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={className ? `page-container ${className}` : "page-container"}
      {...props}
    />
  );
}
