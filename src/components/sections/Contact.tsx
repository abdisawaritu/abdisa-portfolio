import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { ContactCard } from "@/components/ui/ContactCard";
import { ContactIcon } from "@/components/ui/ContactIcons";
import { SocialLinkList } from "@/components/ui/SocialLinkList";
import { contactEndpoint } from "@/lib/contactForm";
import type { ContactContent, Profile } from "@/types";

type ContactProps = Pick<
  Profile,
  "email" | "phone" | "location" | "links" | "resumeUrl"
> & {
  content: ContactContent;
};

/** The Section's `aria-labelledby` points at the H2 through this id. */
const headingId = "contact-heading";

/**
 * The Contact section (docs/DESIGN.md, section 9), following the owner's design
 * reference (O34): a centered heading, then on the left a card each for the
 * address, the phone number and the email, with the social profiles and the
 * résumé under them, and on the right the message form, then a closing line.
 *
 * The section has its own accent: `--color-accent` is red here, so links, focus
 * rings and field borders are red in both themes. A soft blue light falls from
 * its sides, like the sections above it.
 *
 * Layout: one column below 768px, the cards above the form. From 768px the
 * cards take 5 of the 12 grid columns and the form 7, and from 1024px 4 and 8.
 * Side by side, the three cards share the height of the form.
 *
 * Each part is shown only when it has content. The phone number and the email
 * are links (`tel:` and `mailto:`), the profiles reuse `SocialLinkList`, and
 * the résumé is a secondary `Button` that opens the PDF in a new tab. Its
 * accessible name starts with the visible text and adds that it is a PDF and
 * opens in a new tab. The form needs a way to deliver: the Formspree endpoint
 * (`contactEndpoint`) or else the email address.
 */
export function Contact({
  email,
  phone,
  location,
  links,
  resumeUrl,
  content,
}: ContactProps) {
  if (!contactEndpoint) {
    console.warn(
      "NEXT_PUBLIC_FORMSPREE_ENDPOINT is not set, so the contact form opens the visitor's email app instead of sending.",
    );
  }

  const hasForm = Boolean(contactEndpoint ?? email);

  return (
    <section
      id="contact"
      aria-labelledby={headingId}
      className="electric-glow section-spacing bg-background [--color-accent:var(--color-contact)]"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-3 text-label tracking-[0.2em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
            {content.eyebrow}
            <span aria-hidden="true" className="h-px w-10 bg-accent" />
          </p>
          <h2 id={headingId} className="mt-4 wrap-anywhere text-h2">
            {content.title.lead}{" "}
            <span className="text-accent">{content.title.highlight}</span>
          </h2>
          <p className="mt-3 text-balance text-muted">{content.intro}</p>
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="flex flex-col md:col-span-5 lg:col-span-4">
            <ul className="grid flex-1 auto-rows-fr gap-4">
              <ContactCard
                icon="pin"
                title={content.cards.address}
                value={location}
              />
              {phone ? (
                <ContactCard
                  icon="phone"
                  title={content.cards.phone}
                  value={phone}
                  href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                />
              ) : null}
              {email ? (
                <ContactCard
                  icon="mail"
                  title={content.cards.email}
                  value={email}
                  href={`mailto:${email}`}
                />
              ) : null}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 md:justify-start">
              <SocialLinkList links={links} />
              {resumeUrl ? (
                <Button
                  variant="secondary"
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View résumé, PDF (opens in a new tab)"
                >
                  View résumé
                </Button>
              ) : null}
            </div>
          </div>

          {hasForm ? (
            <div className="rounded-panel border border-electric/40 bg-surface p-4 shadow-[0_0_2.5rem] shadow-electric/15 sm:p-5 md:col-span-7 md:p-6 lg:col-span-8 lg:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-electric/30 bg-electric/10 text-electric">
                  <ContactIcon name="send" className="size-6" />
                </span>
                <div className="min-w-0 flex-1 basis-40 wrap-anywhere">
                  <h3 className="text-h3">{content.form.title}</h3>
                  <p className="text-muted">{content.form.intro}</p>
                </div>
              </div>
              <ContactForm email={email} subjects={content.form.subjects} />
            </div>
          ) : null}
        </div>

        <p className="mt-10 flex items-center justify-center gap-4 text-center text-muted">
          <span
            aria-hidden="true"
            className="h-px w-16 bg-linear-to-r from-transparent to-electric"
          />
          {content.closing}
          <span
            aria-hidden="true"
            className="h-px w-16 bg-linear-to-l from-transparent to-electric"
          />
        </p>
      </Container>
    </section>
  );
}
