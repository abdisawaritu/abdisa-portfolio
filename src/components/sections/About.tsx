import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import type { Profile } from "@/types";

type AboutProps = Pick<Profile, "about" | "languages">;

/**
 * The About section (docs/DESIGN.md, section 9): the owner's own text, one
 * paragraph per string, followed by the spoken languages.
 *
 * Layout: from 768px the content sits in columns 1 to 8 of the 12-column grid
 * (`md:grid-12` with a `md:col-span-8` child, the same pattern as the Hero,
 * which starts the grid at 768px so its fixed gaps never overflow a narrow
 * screen at a large text size). Below 768px it is one full-width column.
 *
 * Spacing (proposed): 24px between paragraphs, 48px before the Languages
 * group and 16px from its H3 to the cards. The cards are in a grid, so they
 * use the approved 24px gap. They are stacked below 1024px and in three
 * columns from 1024px. Three columns were too narrow from 768px (the text
 * column is then only about 470px wide, so each card is about 140px and the
 * word "Professional" overflowed its card, found in browser testing).
 *
 * `grid-cols-1` (a track that may shrink) and `break-words` keep a long word
 * inside its card at a large text size instead of widening the page.
 *
 * Languages are a description list (name and level) inside flat Cards. The
 * paragraphs and the languages are each shown only when they have content.
 * The H2 comes from the Section, so the Languages H3 keeps the heading order.
 */
export function About({ about, languages }: AboutProps) {
  const hasText = about !== null && about.length > 0;
  const hasLanguages = languages.length > 0;

  return (
    <Section id="about" tone="surface" label="About" title="About me">
      <div className="md:grid-12">
        <div className="md:col-span-8">
          {hasText ? (
            <div className="space-y-6">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          {hasLanguages ? (
            <div className={hasText ? "mt-12" : undefined}>
              <h3 className="text-h3">Languages</h3>
              <dl className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {languages.map((language) => (
                  <Card key={language.name} className="break-words">
                    <dt className="font-medium">{language.name}</dt>
                    <dd className="mt-1 text-muted">{language.level}</dd>
                  </Card>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
