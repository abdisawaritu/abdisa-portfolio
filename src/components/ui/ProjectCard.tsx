import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
};

/**
 * `sizes` for the project image, which is as wide as the card's content: the
 * card is the content width minus 48px of padding and 2px of border, so
 * 82px less than the viewport on mobile (16px page padding on each side), 98px
 * less on tablet (24px), and half the width on desktop from 1024px, where
 * there are two columns with a 24px gap, up to 514px at 1216px and wider.
 */
const imageSizes =
  "(min-width: 1216px) 514px, (min-width: 1024px) calc((100vw - 88px) / 2 - 50px), (min-width: 768px) calc(100vw - 98px), calc(100vw - 82px)";

/**
 * One project (docs/DESIGN.md, sections 9 and 11), in a flat Card. From top to
 * bottom it shows the image, the title (an H3, under the section's H2), the
 * owner's part in a team or workplace project, the description, the
 * technologies as tags, the key features as a list and the links. Every part
 * except the title is shown only when it has content.
 *
 * - A project without a description shows the labeled placeholder "Details
 *   coming soon." (the owner's decision, docs/DESIGN.md, O21), so a card is
 *   never an unexplained title.
 * - The image keeps its own aspect ratio (it is never cropped) and loads
 *   lazily, because the cards are below the fold.
 * - The links ("Live demo", then "GitHub") are the Button component, pushed to
 *   the bottom of the card so the buttons line up across a row of cards of
 *   different heights. They are external, so they open in a new tab with
 *   `rel="noopener noreferrer"`. The visible text is short; the accessible
 *   name adds the project and says it opens in a new tab, and it still starts
 *   with the visible text.
 * - Both lists are named for assistive technology ("Technologies" and "Key
 *   features"), and `wrap-anywhere` keeps a long word inside the card at a
 *   very large text size (the same fix as in the Skills section).
 *
 * Spacing (proposed): 24px under the image, 16px between the other parts, and
 * at least 24px above the links.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const {
    title,
    contribution,
    description,
    technologies,
    features,
    repoUrl,
    liveUrl,
    image,
  } = project;

  return (
    <Card className="flex h-full flex-col wrap-anywhere">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={imageSizes}
          className="mb-6 h-auto w-full rounded-card"
        />
      ) : null}
      <h3 className="text-h3">{title}</h3>
      {contribution ? <p className="mt-2 text-muted">{contribution}</p> : null}
      {description ? (
        <p className="mt-4">{description}</p>
      ) : (
        <p className="mt-4 text-muted">Details coming soon.</p>
      )}
      {technologies && technologies.length > 0 ? (
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <li key={technology}>
              <Tag>{technology}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
      {features && features.length > 0 ? (
        <ul aria-label="Key features" className="mt-4 list-disc space-y-1 pl-5">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      ) : null}
      {liveUrl || repoUrl ? (
        <div className="mt-auto flex flex-wrap gap-4 pt-6">
          {liveUrl ? (
            <Button
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${title} (opens in a new tab)`}
            >
              Live demo
            </Button>
          ) : null}
          {repoUrl ? (
            <Button
              variant="secondary"
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository of ${title} (opens in a new tab)`}
            >
              GitHub
            </Button>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
