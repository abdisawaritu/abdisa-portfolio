import type { ImageAsset, Pending } from "./common";

/** A project, shown as one card. */
export type Project = {
  slug: string;
  title: string;
  /** One sentence of at most 70 characters, so it fits on two lines. */
  description: string;
  technologies: string[];
  /** The code on GitHub. The card has a "Code" button only when it is set. */
  repoUrl: Pending<string>;
  /** The running project. The card has a "Live Demo" button only when it is set. */
  liveUrl: Pending<string>;
  /** Shown at 16:9, cut off at the bottom if it is taller. */
  image: ImageAsset;
};
