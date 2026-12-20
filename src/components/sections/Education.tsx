import { Section } from "@/components/layout/Section";
import { CredentialCard } from "@/components/ui/CredentialCard";
import { EducationCard } from "@/components/ui/EducationCard";
import { ExperienceCard } from "@/components/ui/ExperienceCard";
import { LanguageCard } from "@/components/ui/LanguageCard";
import { ResumeColumn } from "@/components/ui/ResumeParts";
import type {
  Credential,
  Education as EducationEntry,
  Experience,
  Language,
} from "@/types";

type EducationProps = {
  intro: string;
  education: EducationEntry[];
  credentials: Credential[];
  languages: Language[];
  experience: Experience[];
};

/** The section's `aria-labelledby` points at the H2 through this id. */
const headingId = "education-heading";

/**
 * The Education section (docs/DESIGN.md, section 9, O35): a short résumé. Under
 * a centered heading are four parts, each an H3 with its cards: the schools,
 * the certifications and training, the spoken languages and the work
 * experience.
 *
 * Layout: from 1024px two columns, the schools beside the training and the
 * languages beside the experience, each card as tall as its content. Below that
 * one column, in that order, where the training and language cards sit three in
 * a row if there is room (the training cards need more, for their button).
 *
 * It is styled like the Feature section and the other blue sections
 * (docs/DESIGN.md, O37): the page background with the soft blue light, the
 * shared blue cards, blue highlights and the usual text colors. `accent` is the
 * blue `electric`, so links, buttons and focus rings follow, and red is a small
 * accent only. A part with no content is left out.
 */
export function Education({
  intro,
  education,
  credentials,
  languages,
  experience,
}: EducationProps) {
  return (
    <Section
      id="education"
      tone="background"
      aria-labelledby={headingId}
      className="electric-glow [--color-accent:var(--color-electric)]"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-label tracking-[0.2em] text-electric uppercase">
          Education
        </p>
        <div
          aria-hidden="true"
          className="mx-auto mt-2 h-1 w-20 rounded-full bg-linear-to-r from-electric/10 via-electric to-electric/10"
        />
        <h2 id={headingId} className="mt-4 wrap-anywhere text-h2">
          My <span className="text-electric">Resume</span>
        </h2>
        <p className="mt-3 text-balance text-muted">{intro}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
        {education.length > 0 ? (
          <ResumeColumn icon="graduation" title="Academic Background">
            <ol className="mt-5 space-y-4">
              {education.map((entry) => (
                <EducationCard
                  key={`${entry.institution}-${entry.qualification}`}
                  entry={entry}
                />
              ))}
            </ol>
          </ResumeColumn>
        ) : null}
        {credentials.length > 0 ? (
          <ResumeColumn
            icon="award"
            // A soft hyphen, so the long word can break with a hyphen.
            title={"Certifica\u00ADtions & Professional Training"}
          >
            <ul className="mt-5 grid grid-cols-1 gap-4 @min-[52rem]:grid-cols-3">
              {credentials.map((credential) => (
                <CredentialCard
                  key={`${credential.issuer}-${credential.title}`}
                  credential={credential}
                />
              ))}
            </ul>
          </ResumeColumn>
        ) : null}
        {languages.length > 0 ? (
          <ResumeColumn icon="languages" title="Languages">
            <ul className="mt-5 grid grid-cols-1 gap-4 @min-[42rem]:grid-cols-3">
              {languages.map((language) => (
                <LanguageCard key={language.name} language={language} />
              ))}
            </ul>
          </ResumeColumn>
        ) : null}
        {experience.length > 0 ? (
          <ResumeColumn icon="briefcase" title="Professional Experience">
            <ol className="mt-5 space-y-4">
              {experience.map((job) => (
                <ExperienceCard key={job.organization} job={job} />
              ))}
            </ol>
          </ResumeColumn>
        ) : null}
      </div>
    </Section>
  );
}
