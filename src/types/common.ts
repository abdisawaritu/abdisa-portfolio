/**
 * Shared building blocks for the portfolio content types.
 * See docs/DESIGN.md, sections 11 and 12.
 */

/**
 * A value the owner has not provided or approved yet.
 *
 * Pending values are stored as `null` with a `TODO(content)` comment, and the
 * final QA task searches for them before release. A property that does not
 * apply to an entry is left out instead of being set to `null`.
 */
export type Pending<T> = T | null;

/** A year ("2026") or a year and month ("2026-10"). */
export type PartialDate = `${number}` | `${number}-${number}`;

/** A period of time. `"present"` as the end means it is still going on. */
export type DateRange = {
  start: PartialDate;
  end: PartialDate | "present";
};

/** An image with its alternative text (use an empty `alt` only if decorative). */
export type ImageAsset = {
  /**
   * A path under `public/`, starting with a slash. A project's picture can also
   * be the https address of a picture on another site.
   */
  src: string;
  alt: string;
  /**
   * The file's real size in pixels. It gives the aspect ratio, so the image is
   * never stretched and the page does not shift while it loads.
   */
  width: number;
  height: number;
};
