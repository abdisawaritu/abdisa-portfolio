import type { ImageAsset, Pending } from "./common";

/** A Hero button: the visible label and where the button goes. */
export type HeroAction = {
  label: string;
  /** For a section of this page, for example `#projects`. */
  href: string;
};

/**
 * Content that belongs to the Hero only (docs/DESIGN.md, section 9). The name
 * and the summary come from the profile.
 */
export type HeroContent = {
  /**
   * The phrases of the rotating introduction, in the order they are shown.
   * The role is written exactly as "Full-Stack AI Developer" (O9).
   */
  phrases: string[];
  primaryAction: Pending<HeroAction>;
  secondaryAction: Pending<HeroAction>;
  /** The owner's photo, shown in columns 9 to 12. */
  photo: Pending<ImageAsset>;
};
