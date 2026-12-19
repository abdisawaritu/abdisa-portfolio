/** The glyph of a statistic, drawn by `StatCard`. */
export type StatIcon = "code" | "graduation" | "star" | "github";

/** One number in "My Journey in Numbers". */
export type Stat = {
  /** Written as it is shown, for example "5+". */
  value: string;
  label: string;
  icon: StatIcon;
};

/**
 * Content that belongs to the About section only (docs/DESIGN.md, section 9).
 * The name, the text and the languages come from the profile, and the photo is
 * the Hero's.
 */
export type AboutContent = {
  /** The title under the name in the profile card. */
  role: string;
  stats: Stat[];
};
