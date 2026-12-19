import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { SocialLinkList } from "@/components/ui/SocialLinkList";
import { contactEndpoint } from "@/lib/contactForm";
import type { Profile } from "@/types";

type ContactProps = Pick<Profile, "email" | "location" | "links" | "resumeUrl">;

/*
 * The email link (docs/DESIGN.md, section 7, Link): `accent` text (6.7:1 on
 * white), underlined on hover and focus. The `min-h-11` box makes it a 44px
 * touch target, and the `-my-2` pulls the box in by 8px above and below, so
 * the text sits 4px under its term like the location does (a 44px box around
 * one 28px line would otherwise leave 8px of extra space above the text). The
 * focus ring comes from the global `:focus-visible` rule.
 */
const emailLinkClasses =
  "-my-2 inline-flex min-h-11 items-center text-accent underline-offset-4 hover:underline focus-visible:underline";

/**
 * The one sentence under the heading. It only points to the details below and
 * claims nothing about the owner (docs/DESIGN.md, O25). It changes with what
 * is available, and there is no sentence when nothing is.
 */
function introText(hasEmail: boolean, hasProfiles: boolean): string | null {
  if (hasEmail && hasProfiles) {
    return "You can reach me by email or through any of my profiles below.";
  }
  if (hasEmail) {
    return "You can reach me by email.";
  }
  if (hasProfiles) {
    return "You can reach me through any of my profiles below.";
  }
  return null;
}

/**
 * The Contact section (docs/DESIGN.md, section 9, tasks T26 and T27): on the
 * left a short intro, the email address, the location and the social profiles,
 * in a description list (T26), and on the right the contact form (T27).
 *
 * Layout: from 768px the details sit in columns 1 to 5 of the 12-column grid
 * and the form in columns 6 to 12 (`md:grid-12` with `md:col-span-5` and
 * `md:col-span-7` children, the same pattern as About and the Hero, which
 * start the grid at 768px so its fixed gaps never overflow a narrow screen at
 * a large text size). Below 768px it is one full-width column, with the form
 * 48px under the details. `wrap-anywhere` lets the email address break at a
 * very large text size instead of running past the edge of the page.
 *
 * Spacing (proposed): 32px from the intro to the list, 24px between the
 * entries and 4px from a term to its value, and 32px from the list to the
 * résumé button. The label "Contact" and the H2
 * "Get in touch" are proposed wording, because the Section component needs
 * both.
 *
 * Each part is shown only when it has content: the email is a `mailto:` link
 * (it opens in the same tab, like any link that starts the mail app), the
 * profiles reuse `SocialLinkList`, which opens each one in a new tab, and the
 * résumé (T28) is a secondary `Button` that opens the PDF in a new tab. Its
 * accessible name starts with the visible text and adds that it is a PDF and
 * opens in a new tab. The form is shown only when its Formspree endpoint is
 * configured (`contactEndpoint`); until then the email link is the way to
 * write, and the build log says why.
 */
export function Contact({ email, location, links, resumeUrl }: ContactProps) {
  const hasProfiles = Object.values(links).some(Boolean);
  const intro = introText(email !== null, hasProfiles);

  if (!contactEndpoint) {
    console.warn(
      "NEXT_PUBLIC_FORMSPREE_ENDPOINT is not set, so the contact form is not shown.",
    );
  }

  return (
    <Section
      id="contact"
      tone="background"
      label="Contact"
      title="Get in touch"
    >
      <div className="md:grid-12">
        <div className="wrap-anywhere md:col-span-5">
          {intro ? <p>{intro}</p> : null}
          <dl className={intro ? "mt-8 space-y-6" : "space-y-6"}>
            {email ? (
              <div>
                <dt className="font-medium">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${email}`} className={emailLinkClasses}>
                    {email}
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="font-medium">Location</dt>
              <dd className="mt-1 text-muted">{location}</dd>
            </div>
            {hasProfiles ? (
              <div>
                <dt className="font-medium">Profiles</dt>
                <dd className="mt-1">
                  <SocialLinkList links={links} />
                </dd>
              </div>
            ) : null}
          </dl>
          {resumeUrl ? (
            <div className={intro || email || hasProfiles ? "mt-8" : undefined}>
              <Button
                variant="secondary"
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View résumé, PDF (opens in a new tab)"
              >
                View résumé
              </Button>
            </div>
          ) : null}
        </div>
        {contactEndpoint ? (
          <div className="mt-12 md:col-span-7 md:mt-0">
            <ContactForm email={email} />
          </div>
        ) : null}
      </div>
    </Section>
  );
}
