import type { ComponentPropsWithoutRef } from "react";
import type { SectionId } from "@/types";
import { Container } from "./Container";

/** Section color: white (`background`) or light (`surface`). */
type SectionTone = "background" | "surface";

const toneClasses: Record<SectionTone, string> = {
  background: "bg-background",
  surface: "bg-surface",
};

/** A heading needs both a label and a title, or neither (for example the Hero). */
type SectionHeading =
  | { label: string; title: string }
  | { label?: undefined; title?: undefined };

type SectionProps = Omit<ComponentPropsWithoutRef<"section">, "id" | "title"> &
  SectionHeading & {
    id: SectionId;
    tone: SectionTone;
  };

/**
 * A page section: its anchor id, color, vertical spacing and an optional
 * heading (a Geist Mono label above an H2), with the content inside the
 * page container (docs/DESIGN.md, sections 6, 7 and 9).
 *
 * Spacing inside the section (docs/DESIGN.md, O8): 8px between the label and
 * the heading (`mt-2`), 32px between the heading and the content (`mb-8`).
 * Sections without a heading can pass their own `aria-labelledby`.
 *
 * The H2 has `wrap-anywhere`, so a long word such as "experience" breaks at a
 * very large text size instead of running past the edge of the page (found in
 * browser testing at 200% text size at 320px). At the default size nothing is
 * broken.
 */
export function Section({
  id,
  tone,
  label,
  title,
  className,
  children,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: SectionProps) {
  const headingId = `${id}-heading`;
  const classes = `section-spacing ${toneClasses[tone]}`;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : ariaLabelledBy}
      className={className ? `${classes} ${className}` : classes}
      {...props}
    >
      <Container>
        {title ? (
          <div className="mb-8">
            <p className="text-label text-muted">{label}</p>
            <h2 id={headingId} className="mt-2 wrap-anywhere text-h2">
              {title}
            </h2>
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
