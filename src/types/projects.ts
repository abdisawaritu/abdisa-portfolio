import type { ImageAsset, Pending } from "./common";

export type Project = {
  slug: string;
  title: string;
  /**
   * The owner's part in a team or workplace project, as one short line. Leave it
   * out for a project of the owner's own.
   */
  contribution?: string;
  description: Pending<string>;
  technologies: Pending<string[]>;
  /** Key features, one string per feature. */
  features: Pending<string[]>;
  /** GitHub repository link. Leave out if the project has none. */
  repoUrl?: Pending<string>;
  /** Live demo link. Leave out if the project has none. */
  liveUrl?: Pending<string>;
  /** Project image with alt text. Leave out if the project has none. */
  image?: Pending<ImageAsset>;
};
