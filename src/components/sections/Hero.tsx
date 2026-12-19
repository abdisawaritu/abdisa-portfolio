import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { RotatingText } from "@/components/ui/RotatingText";
import { SocialLinkList } from "@/components/ui/SocialLinkList";
import type { HeroContent, Profile } from "@/types";

type HeroProps = Pick<Profile, "name" | "links" | "resumeUrl"> & HeroContent;

/** The Section's `aria-labelledby` points at the H1 through this id. */
const headingId = "hero-heading";

/**
 * The Hero section (docs/DESIGN.md, section 9): the page's only H1 (the
 * name), the rotating introduction, up to two stacked buttons, the social icons
 * and the owner's photo.
 *
 * Layout: from 768px the text sits in columns 1 to 8 of the 12-column grid and
 * the photo in columns 9 to 12, centered against the text. Below 768px
 * everything is one full-width column, with the photo under the text, so
 * reading order and Tab order follow the visual order. The grid starts at
 * 768px (`md:grid-12`) because its 11 fixed gaps (24px, in rem) would be wider
 * than the content area at 320px once the visitor enlarges the text size.
 *
 * Each button and the photo are shown only when they have content: the CV
 * button needs `resumeUrl`. It downloads the file under `cvDownload.fileName`,
 * which browsers honor for a file on this site. Spacing (docs/DESIGN.md, O14):
 * 8px from the H1 to the rotating line, 32px to the buttons, 16px between the
 * buttons, then 32px to the social icons. The buttons are one above the other,
 * both as wide as the wider one.
 *
 * The photo keeps its aspect ratio (it is never cropped), and is at most 20rem
 * wide below 768px. It is above the fold, so it loads eagerly with high
 * priority. It is never wider than 368px (4 columns of the 1152px content
 * area), so `sizes` is that one fixed width. A viewport-based `sizes` made the
 * browser pick a different image size than the preload link around 800px
 * (found in browser testing), which downloaded two sizes and logged a
 * console warning. The cost is a few KB of extra download on tablets.
 */
export function Hero({
  name,
  phrases,
  primaryAction,
  cvDownload,
  resumeUrl,
  links,
  photo,
}: HeroProps) {
  return (
    <Section id="hero" tone="background" aria-labelledby={headingId}>
      <div className="md:grid-12 md:items-center">
        <div className="md:col-span-8">
          <h1 id={headingId} className="text-h1">
            {name}
          </h1>
          <div className="mt-2">
            <RotatingText phrases={phrases} className="text-h3 text-muted" />
          </div>
          {primaryAction || resumeUrl ? (
            <div className="mt-8 flex w-fit flex-col gap-4">
              {primaryAction ? (
                <Button href={primaryAction.href}>{primaryAction.label}</Button>
              ) : null}
              {resumeUrl ? (
                <Button
                  variant="secondary"
                  href={resumeUrl}
                  download={cvDownload.fileName}
                >
                  {cvDownload.label}
                </Button>
              ) : null}
            </div>
          ) : null}
          <SocialLinkList links={links} className="mt-8" />
        </div>
        {photo ? (
          <div className="mt-8 md:col-span-4 md:mt-0">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="368px"
              loading="eager"
              fetchPriority="high"
              className="h-auto w-full max-w-xs rounded-card md:max-w-none"
            />
          </div>
        ) : null}
      </div>
    </Section>
  );
}
