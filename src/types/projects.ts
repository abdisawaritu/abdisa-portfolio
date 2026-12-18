import type { ImageAsset, Pending } from "./common";

export type Project = {
  slug: string;
  title: string;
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
