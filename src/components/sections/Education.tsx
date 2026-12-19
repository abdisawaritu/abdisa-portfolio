import { Fragment } from "react";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { PeriodText } from "@/components/ui/PeriodText";
import { Tag } from "@/components/ui/Tag";
import { TimelineEntry } from "@/components/ui/TimelineEntry";
import { formatPartialDate } from "@/lib/period";
import type {
  Credential,
  CredentialKind,
  Education as EducationEntry,
} from "@/types";

type EducationProps = {
  education: EducationEntry[];
  credentials: Credential[];
};

/*
 * The link that verifies a certificate, in the Link style (docs/DESIGN.md,
 * section 7) with a 44px touch target, pulled in by 8px above and below.
 */
const verifyLinkClasses =
  "-my-2 inline-flex min-h-11 items-center text-accent underline-offset-4 hover:underline focus-visible:underline";

/** What the owner holds: a certificate, or training with no certificate. */
const kindLabels: Record<CredentialKind, string> = {
  certificate: "Certificate",
  training: "Training",
};

/**
 * One `muted` line of short facts separated by a middle dot (hidden from
 * screen readers). It renders nothing when there are no facts.
 */
function MetaLine({ items }: { items: string[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <p className="mt-1 text-muted">
      {items.map((item, index) => (
        <Fragment key={item}>
          {index > 0 ? (
            <>
              {" "}
              <span aria-hidden="true">·</span>{" "}
            </>
          ) : null}
          {item}
        </Fragment>
      ))}
    </p>
  );
}

/** The status line of an entry: "In progress", the expected graduation, the city. */
function entryDetails(entry: EducationEntry): string[] {
  const details: string[] = [];

  if (entry.status === "in-progress") {
    details.push("In progress");
    if (entry.period && entry.period.end !== "present") {
      details.push(`Expected graduation ${formatPartialDate(entry.period.end)}`);
    }
  } else if (entry.status === "completed") {
    details.push("Completed");
  }
  if (entry.location) {
    details.push(entry.location);
  }

  return details;
}

/**
 * The Education section (docs/DESIGN.md, section 9): the schools, then a group
 * for certifications and training (O6). The label "Education" and the H2
 * "Education and certifications" are proposed wording, because the Section
 * component needs both.
 *
 * Education entries are `TimelineEntry` rows in an ordered list, in the order
 * of the data (the newest first), with the same spacing as the Experience
 * section (O12): a 1px `line` rule with 32px above and below it, and no rule
 * above the first entry. Each entry shows the qualification (an H3, under the
 * section's H2), the institution, one `muted` line (the status, the expected
 * graduation of a program in progress, and the location) and the relevant
 * coursework as tags. A part with no content is left out, and an entry with
 * pending dates shows no period label.
 *
 * The group "Certifications and training" (an H3, 48px under the last entry,
 * the same pattern as the Languages in About) is a grid of flat Cards with the
 * approved 24px gap: one column below 768px and two from 768px. A card shows
 * the title, the issuer and the kind ("Certificate" or "Training"), and the
 * period and, for a certificate, the verification link only when there are
 * some. Training is never called a certification.
 * `wrap-anywhere` keeps a long word inside a card at a very large text size.
 *
 * Nothing is shown below the heading while there is no content.
 */
export function Education({ education, credentials }: EducationProps) {
  const hasEntries = education.length > 0;
  const hasCredentials = credentials.length > 0;

  return (
    <Section
      id="education"
      tone="surface"
      label="Education"
      title="Education and certifications"
    >
      {hasEntries ? (
        <ol>
          {education.map((entry, index) => {
            const spacing = [
              index > 0 ? "border-t border-line pt-8" : "",
              index < education.length - 1 ? "pb-8" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <li
                key={`${entry.institution}-${entry.qualification}`}
                className={spacing || undefined}
              >
                <TimelineEntry period={entry.period}>
                  <h3 className="text-h3">{entry.qualification}</h3>
                  <p className="mt-2 font-medium">{entry.institution}</p>
                  <MetaLine items={entryDetails(entry)} />
                  {entry.coursework && entry.coursework.length > 0 ? (
                    <>
                      <p className="mt-4 font-medium">Relevant coursework</p>
                      <ul
                        aria-label="Relevant coursework"
                        className="mt-2 flex flex-wrap gap-2"
                      >
                        {entry.coursework.map((course) => (
                          <li key={course}>
                            <Tag>{course}</Tag>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                  {entry.notes ? <p className="mt-4">{entry.notes}</p> : null}
                </TimelineEntry>
              </li>
            );
          })}
        </ol>
      ) : null}
      {hasCredentials ? (
        <div className={hasEntries ? "mt-12" : undefined}>
          <h3 className="text-h3">Certifications and training</h3>
          <ul className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {credentials.map((credential) => (
              <li key={`${credential.issuer}-${credential.title}`}>
                <Card className="h-full wrap-anywhere">
                  <p className="font-medium">
                    {credential.title ?? credential.issuer}
                  </p>
                  <MetaLine
                    items={[
                      ...(credential.title ? [credential.issuer] : []),
                      kindLabels[credential.kind],
                    ]}
                  />
                  {credential.period ? (
                    <p className="mt-1 text-label text-muted">
                      <PeriodText period={credential.period} />
                    </p>
                  ) : null}
                  {credential.kind === "certificate" &&
                  credential.verificationUrl ? (
                    <p className="mt-2">
                      <a
                        href={credential.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify certificate for ${credential.title ?? credential.issuer} (opens in a new tab)`}
                        className={verifyLinkClasses}
                      >
                        Verify certificate
                      </a>
                    </p>
                  ) : null}
                </Card>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
