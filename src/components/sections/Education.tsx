import { Container } from "@/components/layout/Container";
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
 * It has its own colors, in both themes: charcoal or off-white, with a red
 * `accent`. A part with no content is left out.
 */
export function Education({
  intro,
  education,
  credentials,
  languages,
  experience,
}: EducationProps) {
  return (
    <section
      id="education"
      aria-labelledby={headingId}
      className="section-spacing bg-resume [--color-accent-soft:var(--color-resume-soft)] [--color-accent:var(--color-contact)] [--color-line:var(--color-resume-line)] [--color-muted:var(--color-resume-muted)]"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-3 text-label tracking-[0.2em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            Education
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
          </p>
          <h2 id={headingId} className="mt-4 wrap-anywhere text-h2">
            My <span className="text-accent">Resume</span>
          </h2>
          <p className="mt-3 text-balance text-muted">{intro}</p>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent"
          />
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
      </Container>
    </section>
  );
}
