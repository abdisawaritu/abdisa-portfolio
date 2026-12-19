import Image from "next/image";
import type { Project } from "@/types";
import { Button } from "./Button";
import { electricBadgeClasses, electricCardClasses } from "./ElectricParts";
import { GitHubIcon } from "./SocialIcons";

/*
 * `sizes` for the picture, which is as wide as its card: the content width, or
 * half of it in two columns (a viewport of 736px and wider). It is up to 16px
 * more than needed, as the picture is enlarged under the pointer.
 */
const imageSizes =
  "(min-width: 1216px) 564px, (min-width: 736px) calc(50vw - 28px), calc(100vw - 32px)";

/*
 * In two columns, a last card that is alone in its row is centered and keeps the
 * width of a column.
 */
const aloneClasses =
  "@min-[44rem]:last:odd:col-span-2 @min-[44rem]:last:odd:w-[calc(50%-0.75rem)] @min-[44rem]:last:odd:justify-self-center";

/*
 * The buttons have the same width and are side by side while both can be
 * 8.25rem wide. Their side padding is smaller than in other buttons, so this
 * still works on a 360px phone. Under the pointer a button glows and its icon
 * moves (`group/link`).
 */
const linkClasses =
  "group/link flex-1 basis-33 gap-2 px-3! motion-safe:transition hover:shadow-[0_0.25rem_1.25rem] hover:shadow-electric/30";

/** A box with an arrow that leaves it, a little further under the pointer. */
function LiveDemoIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="size-5 shrink-0"
    >
      <path d="M8.5 4.5H5A1.5 1.5 0 0 0 3.5 6v9A1.5 1.5 0 0 0 5 16.5h9a1.5 1.5 0 0 0 1.5-1.5v-3.5" />
      <path
        d="M12 3.5h4.5V8M16 4l-6.5 6.5"
        className="transition-transform duration-200 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
      />
    </svg>
  );
}

/**
 * A project: its picture, title, one sentence, technologies and links
 * (docs/DESIGN.md, sections 7 and 9). It is an item of the grid of cards, and
 * its five parts are rows of that grid (`subgrid`). So they line up across the
 * cards of a row when one title or sentence needs more lines.
 *
 * Every picture is cropped to 16:9 from the top, so all have the same size. The
 * links open in a new tab. Their accessible names start with the visible text
 * and add the project.
 */
export function ProjectCard({
  title,
  description,
  technologies,
  repoUrl,
  liveUrl,
  image,
}: Project) {
  return (
    <li className={`group row-span-5 grid grid-rows-subgrid ${aloneClasses}`}>
      <div
        className={`row-span-5 grid grid-rows-subgrid gap-y-0 overflow-hidden [--color-accent:var(--color-electric)] ${electricCardClasses}`}
      >
        <div className="overflow-hidden border-b border-electric/25 bg-electric/10">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={imageSizes}
            // A picture from another site comes straight from there. Through the
            // image service of Next.js it sometimes failed on a slow connection.
            unoptimized={image.src.startsWith("https:")}
            className="aspect-video w-full object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
        <div className="row-span-4 grid grid-rows-subgrid gap-y-4 card-padding">
          <h3 className="text-balance text-h3">{title}</h3>
          <p className="text-balance text-muted">{description}</p>
          <ul
            aria-label="Technologies"
            className="flex flex-wrap content-start gap-2"
          >
            {technologies.map((technology) => (
              <li key={technology} className={`py-1 ${electricBadgeClasses}`}>
                {technology}
              </li>
            ))}
          </ul>
          {repoUrl || liveUrl ? (
            <div className="flex flex-wrap gap-3 pt-2">
              {repoUrl ? (
                <Button
                  variant="secondary"
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Code of ${title} on GitHub (opens in a new tab)`}
                  className={`bg-surface hover:bg-electric/10 ${linkClasses}`}
                >
                  <GitHubIcon className="size-5 shrink-0 transition-transform duration-200 motion-safe:group-hover/link:scale-110" />
                  Code
                </Button>
              ) : null}
              {liveUrl ? (
                <Button
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live Demo of ${title} (opens in a new tab)`}
                  className={linkClasses}
                >
                  <LiveDemoIcon />
                  Live Demo
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </li>
  );
}
