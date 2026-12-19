import { Section } from "@/components/layout/Section";
import { ProfileCard } from "@/components/ui/ProfileCard";
import { StatCard } from "@/components/ui/StatCard";
import type { AboutContent, HeroContent, Profile } from "@/types";

type AboutProps = Pick<Profile, "name" | "about" | "languages"> &
  Pick<HeroContent, "photo"> &
  AboutContent;

/** The Section's `aria-labelledby` points at the H2 through this id. */
const headingId = "about-heading";

/**
 * The About section (docs/DESIGN.md, section 9), after the owner's design
 * reference of 2026-12-19: a profile card beside the heading, the text, "My
 * Journey in Numbers" and the spoken languages, with `electric` blue accents.
 *
 * Layout: from 1024px the card fills columns 1 to 4 of the 12-column grid, as
 * tall as the content in columns 5 to 12. Below that everything is one column:
 * the heading, the card, then the rest. The heading comes first in the code
 * too, so a screen reader hears it before the card it belongs to.
 *
 * The statistics are in one, two or four columns. It depends on the width of
 * their own column in rem, so enlarged text gets fewer columns and no label
 * runs out of its card.
 *
 * The text, the statistics and the languages are each shown only when they
 * have content.
 */
export function About({
  name,
  role,
  photo,
  about,
  stats,
  languages,
}: AboutProps) {
  return (
    <Section
      id="about"
      tone="surface"
      aria-labelledby={headingId}
      className="electric-glow"
    >
      <div className="lg:grid-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-8 lg:col-start-5 lg:pl-6">
          <div
            aria-hidden="true"
            className="h-1 w-20 rounded-full bg-linear-to-r from-electric to-electric/10"
          />
          <h2 id={headingId} className="mt-4 wrap-anywhere text-h2">
            About <span className="text-electric">Me</span>
          </h2>
        </div>
        <ProfileCard
          name={name}
          role={role}
          photo={photo}
          className="mt-8 lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0"
        />
        <div className="@container mt-8 space-y-10 lg:col-span-8 lg:col-start-5 lg:mt-0 lg:pl-6">
          {about && about.length > 0 ? (
            <div className="space-y-4">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          {stats.length > 0 ? (
            <div>
              <h3 className="border-l-4 border-electric pl-3 wrap-anywhere text-h3">
                My Journey in <span className="text-electric">Numbers</span>
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-4 @min-[17rem]:grid-cols-2 @min-[36rem]:grid-cols-4">
                {stats.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </ul>
            </div>
          ) : null}
          {languages.length > 0 ? (
            <div>
              <h3 className="text-label text-muted">Languages</h3>
              <dl className="mt-3 flex flex-wrap gap-x-10 gap-y-4 wrap-anywhere">
                {languages.map((language) => (
                  <div key={language.name}>
                    <dt className="font-medium">{language.name}</dt>
                    <dd className="text-sm text-muted">{language.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
