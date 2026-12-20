import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { FeatureIcon } from "@/components/ui/FeatureIcons";
import type { Feature } from "@/types";

type FeaturesProps = {
  /** The line below the heading. */
  intro: string;
  features: Feature[];
  /** The invitation below the cards and the label of its button. */
  cta: { text: string; label: string };
};

/** The Section's `aria-labelledby` points at the H2 through this id. */
const headingId = "feature-heading";

/**
 * The Feature section (docs/DESIGN.md, section 9), in the blue style of the
 * About, Skills and Projects sections: a centered heading with a line of text,
 * one card per feature, in the order of the data, and an invitation that leads
 * to the Contact section.
 *
 * Layout: the cards are in one, two or three columns with the approved 24px
 * gap. It depends on the width of the content in rem, so enlarged text gets
 * fewer columns. At the default text size there are two columns from 736px and
 * three from 976px. In two or three columns all cards are the same height.
 */
export function Features({ intro, features, cta }: FeaturesProps) {
  return (
    <Section
      id="feature"
      tone="background"
      aria-labelledby={headingId}
      className="electric-glow"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-label tracking-[0.2em] text-electric uppercase">
          Feature
        </p>
        <div
          aria-hidden="true"
          className="mx-auto mt-2 h-1 w-20 rounded-full bg-linear-to-r from-electric/10 via-electric to-electric/10"
        />
        <h2 id={headingId} className="mt-4 wrap-anywhere text-h2">
          What Can I <span className="text-electric">Do</span>
        </h2>
        <p className="mt-3 text-balance text-muted">{intro}</p>
      </div>
      <div className="@container mt-10">
        <ul className="grid grid-cols-1 gap-6 @min-[44rem]:auto-rows-fr @min-[44rem]:grid-cols-2 @min-[58rem]:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </ul>
      </div>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-panel border border-electric/25 bg-electric/5 p-6 text-center [--color-accent:var(--color-electric)] sm:flex-row sm:gap-8">
        <p className="font-medium text-balance">{cta.text}</p>
        <Button href="#contact" className="group/cta shrink-0 gap-2">
          {cta.label}
          <FeatureIcon
            name="arrow"
            className="size-5 shrink-0 transition-transform duration-200 motion-safe:group-hover/cta:translate-x-1"
          />
        </Button>
      </div>
    </Section>
  );
}
