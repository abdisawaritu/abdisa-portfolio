import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import type { Pending } from "@/types";

/** A Hero button: the visible label and where the button goes. */
export type HeroAction = {
  label: string;
  href: string;
};

type HeroProps = {
  name: string;
  /** Written exactly as "Full-Stack AI Developer" (docs/DESIGN.md, O9). */
  role: string;
  summary: Pending<string>;
  /** The primary button. Not shown while it is `null`. */
  primaryAction: Pending<HeroAction>;
  /** The secondary button. Not shown while it is `null`. */
  secondaryAction: Pending<HeroAction>;
};

/** The Section's `aria-labelledby` points at the H1 through this id. */
const headingId = "hero-heading";

/**
 * The Hero section (docs/DESIGN.md, section 9): the page's only H1 (the
 * name), the role line, a short summary and up to two buttons, left-aligned
 * in columns 1 to 8 of the 12-column grid from 768px (full width below).
 * Columns 9 to 12 stay free for the optional photo (O11, still open).
 *
 * The grid starts at 768px (`md:grid-12`). Below that the content is a single
 * block, because the 11 grid gaps are fixed at 24px (in rem) and would be wider
 * than the content area at 320px once the visitor enlarges the text size.
 *
 * The summary and each button are shown only when they have content, so the
 * Hero never displays an empty paragraph or a button without a label.
 *
 * Spacing (proposed, docs/DESIGN.md O12): 8px from the H1 to the role line,
 * 24px to the summary, 32px to the buttons, 16px between the buttons.
 */
export function Hero({
  name,
  role,
  summary,
  primaryAction,
  secondaryAction,
}: HeroProps) {
  return (
    <Section id="hero" tone="background" aria-labelledby={headingId}>
      <div className="md:grid-12">
        <div className="md:col-span-8">
          <h1 id={headingId} className="text-h1">
            {name}
          </h1>
          <p className="mt-2 text-h3 text-muted">{role}</p>
          {summary ? <p className="mt-6">{summary}</p> : null}
          {primaryAction || secondaryAction ? (
            <div className="mt-8 flex flex-wrap gap-4">
              {primaryAction ? (
                <Button href={primaryAction.href}>{primaryAction.label}</Button>
              ) : null}
              {secondaryAction ? (
                <Button variant="secondary" href={secondaryAction.href}>
                  {secondaryAction.label}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
