import Image from "next/image";
import type { ImageAsset, Pending } from "@/types";
import { Button } from "./Button";

type ProfileCardProps = {
  name: string;
  role: string;
  photo: Pending<ImageAsset>;
  className?: string;
};

/*
 * A `background` card with a blue light from the top. Inside it `accent` is
 * `electric`, so the button and its focus ring match the frame. The large
 * bottom padding keeps the text clear of the wave.
 */
const cardClasses =
  "relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-panel border border-electric/30 bg-background bg-linear-to-b from-electric/10 to-transparent px-6 pt-10 pb-28 text-center [--color-accent:var(--color-electric)] lg:pt-12 lg:pb-40";

/* 768px to 1023px: the card is as wide as the page, with the photo at the side. */
const tabletCardClasses =
  "md:max-lg:flex-row md:max-lg:justify-center md:max-lg:gap-10 md:max-lg:py-10 md:max-lg:text-left";

/* The ring around the photo: brightest at the top left, with a soft glow. */
const frameClasses =
  "w-full max-w-60 rounded-full bg-conic-300 from-electric via-electric/40 to-electric p-1 shadow-[0_0_2rem] shadow-electric/30 lg:max-w-64";

/**
 * The owner's card in the About section (docs/DESIGN.md, section 9): the photo
 * in a round electric-blue frame, the name, the title and a button to the
 * Contact section, over a decorative wave.
 *
 * The photo is the Hero's file, cropped to a circle in CSS. It has the Hero's
 * `sizes`, so the browser shows the copy it has already downloaded.
 */
export function ProfileCard({
  name,
  role,
  photo,
  className,
}: ProfileCardProps) {
  return (
    <div className={`${cardClasses} ${tabletCardClasses} ${className ?? ""}`}>
      {photo ? (
        <div className={frameClasses}>
          <div className="rounded-full bg-background p-2">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="368px"
              className="aspect-square w-full rounded-full object-cover object-top"
            />
          </div>
        </div>
      ) : null}
      <div className="max-w-full wrap-anywhere">
        <p className="text-h2">{name}</p>
        <p className="mt-1 text-lg text-electric">{role}</p>
        <div
          aria-hidden="true"
          className="my-6 h-px bg-linear-to-r from-transparent via-electric/60 to-transparent md:max-lg:from-electric/60"
        />
        <Button href="#contact">Contact Me</Button>
      </div>
      <svg
        viewBox="0 0 368 140"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 w-full text-electric lg:h-40"
      >
        <defs>
          <linearGradient id="profile-card-wave" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <g
          fill="url(#profile-card-wave)"
          stroke="currentColor"
          strokeOpacity="0.5"
        >
          <path
            d="M-2 112C92 112 132 36 220 36s112 60 150 70v36H-2Z"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M120 142C210 142 250 12 370 2v140Z"
            vectorEffect="non-scaling-stroke"
            opacity="0.6"
          />
        </g>
      </svg>
    </div>
  );
}
