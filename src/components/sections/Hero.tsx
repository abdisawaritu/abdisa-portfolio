import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { HeroIcon } from "@/components/ui/HeroIcons";
import { SocialLinkList } from "@/components/ui/SocialLinkList";
import { TypingText } from "@/components/ui/TypingText";
import type { HeroContent, Profile } from "@/types";

type HeroProps = Pick<Profile, "name" | "links" | "resumeUrl"> & HeroContent;

/** The Section's `aria-labelledby` points at the H1 through this id. */
const headingId = "hero-heading";

/*
 * Narrower side padding on phones, so the two buttons fit on one row down to a
 * 320px screen: 16px below 640px and 8px below 360px. They rise a little under
 * the pointer, for visitors who allow motion.
 */
const buttonClasses =
  "group gap-2 max-sm:px-4 max-[22.5rem]:px-2 motion-safe:transition motion-safe:hover:-translate-y-0.5";

/* The button icons are left out on phones, to keep the buttons on one row. */
const buttonIconClasses =
  "size-4 shrink-0 max-sm:hidden motion-safe:transition-transform";

/**
 * The Hero section (docs/DESIGN.md, section 9, O36): a label with the owner's
 * specialization, the page's only H1 (the greeting and the name), the typed
 * line of roles, a short introduction, up to two buttons side by side, the
 * social icons under their own heading and the owner's photo. From 1024px a
 * hint at the bottom leads to the About section.
 *
 * Layout: from 768px the text sits in columns 1 to 8 of the 12-column grid and
 * the photo in columns 9 to 12, centered against the text. Below 768px
 * everything is one full-width column, with the photo under the text, so
 * reading order and Tab order follow the visual order. The grid starts at
 * 768px (`md:grid-12`) because its 11 fixed gaps (24px, in rem) would be wider
 * than the content area at 320px once the visitor enlarges the text size. From
 * 1024px the section fills the screen under the header, up to 54rem, with its
 * content centered.
 *
 * Each button and the photo are shown only when they have content: the CV
 * button needs `resumeUrl`. It downloads the file under `cvDownload.fileName`,
 * which browsers honor for a file on this site. The buttons wrap onto a second
 * row only when they cannot fit, as with enlarged text.
 *
 * The parts rise into place one after another, and the photo fades in. Nothing
 * moves for visitors who prefer reduced motion. Where the screen is narrower
 * than 12rem (a phone with text at 170% or more) the label loses its dot and
 * some padding, so its longest word is not broken.
 *
 * The photo keeps its aspect ratio (it is never cropped), in a framed card at
 * most 20rem wide below 768px. It is above the fold, so it loads eagerly with
 * high priority. It is never wider than 368px (4 columns of the 1152px content
 * area), so `sizes` is that one fixed width. A viewport-based `sizes` made the
 * browser pick a different image size than the preload link around 800px
 * (found in browser testing), which downloaded two sizes and logged a
 * console warning. The cost is a few KB of extra download on tablets.
 */
export function Hero({
  name,
  specialization,
  greeting,
  rolePrefix,
  roles,
  intro,
  primaryAction,
  cvDownload,
  resumeUrl,
  socialHeading,
  links,
  photo,
}: HeroProps) {
  return (
    <Section
      id="hero"
      tone="background"
      aria-labelledby={headingId}
      className="hero-glow relative lg:flex lg:min-h-[min(calc(100svh-4rem),54rem)] lg:items-center"
    >
      <div className="md:grid-12 md:items-center">
        <div className="md:col-span-8">
          <p className="mb-4 inline-flex items-center gap-2 rounded-2xl border border-accent/30 bg-accent-soft px-3 py-1 text-label tracking-wider text-accent uppercase wrap-anywhere motion-safe:animate-rise max-[12rem]:px-2 max-[12rem]:tracking-normal">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-accent max-[12rem]:hidden"
            />
            {specialization}
          </p>
          {/* The name has a line of its own. */}
          <h1
            id={headingId}
            className="text-h1 tracking-tight motion-safe:animate-rise motion-safe:[animation-delay:60ms]"
          >
            {greeting} <span className="block">{name}</span>
          </h1>
          {roles.length > 0 ? (
            <div className="mt-3 motion-safe:animate-rise motion-safe:[animation-delay:120ms]">
              <TypingText
                prefix={rolePrefix}
                phrases={roles}
                className="text-xl font-semibold tracking-tight text-muted sm:text-2xl lg:text-3xl"
              />
            </div>
          ) : null}
          <p className="mt-5 max-w-xl text-muted motion-safe:animate-rise motion-safe:[animation-delay:180ms] lg:text-lg">
            {intro}
          </p>
          {primaryAction || resumeUrl ? (
            <div className="mt-8 flex flex-wrap gap-4 motion-safe:animate-rise motion-safe:[animation-delay:240ms] max-[22.5rem]:gap-2">
              {primaryAction ? (
                <Button
                  href={primaryAction.href}
                  className={`${buttonClasses} shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/35`}
                >
                  {primaryAction.label}
                  <HeroIcon
                    name="arrow"
                    className={`${buttonIconClasses} motion-safe:group-hover:translate-x-1`}
                  />
                </Button>
              ) : null}
              {resumeUrl ? (
                <Button
                  variant="secondary"
                  href={resumeUrl}
                  download={cvDownload.fileName}
                  className={`${buttonClasses} bg-background/70 hover:bg-accent-soft`}
                >
                  <HeroIcon
                    name="download"
                    className={`${buttonIconClasses} motion-safe:group-hover:translate-y-0.5`}
                  />
                  {cvDownload.label}
                </Button>
              ) : null}
            </div>
          ) : null}
          {Object.values(links).some(Boolean) ? (
            <div className="mt-8 motion-safe:animate-rise motion-safe:[animation-delay:300ms]">
              <h2 className="text-label text-muted">{socialHeading}</h2>
              <SocialLinkList links={links} className="mt-3" />
            </div>
          ) : null}
        </div>
        {photo ? (
          <div className="relative mx-auto mt-12 w-full max-w-xs motion-safe:animate-photo-in motion-safe:[animation-delay:150ms] md:col-span-4 md:mt-0 md:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative rounded-3xl border border-accent/25 bg-surface p-2 shadow-2xl shadow-accent/15">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="368px"
                loading="eager"
                fetchPriority="high"
                className="h-auto w-full rounded-2xl"
              />
            </div>
          </div>
        ) : null}
      </div>
      <a
        href="#about"
        className="absolute bottom-3 left-1/2 hidden min-h-11 -translate-x-1/2 flex-col items-center justify-center rounded-button px-3 text-label text-muted transition-colors duration-150 hover:text-accent motion-reduce:transition-none lg:flex"
      >
        <span>
          Scroll<span className="sr-only"> to About Me</span>
        </span>
        <HeroIcon name="chevron" className="size-4 motion-safe:animate-nudge" />
      </a>
    </Section>
  );
}
