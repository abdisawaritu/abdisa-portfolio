/*
 * Pieces shared by the cards and the "Always Learning" panel of the Skills
 * section, so they stay identical (docs/DESIGN.md, sections 7 and 9).
 */

/*
 * A panel that looks like the About section's profile card. While the pointer
 * is over its `group` it rises 4px, its border gets brighter and it glows. The
 * `group` must be a box around the panel: it stays still, so the panel cannot
 * slip away from a pointer at its bottom edge. Visitors who prefer reduced
 * motion get the new colors at once and no rise.
 */
export const skillPanelClasses =
  "rounded-panel border border-electric/25 bg-background bg-linear-to-b from-electric/10 to-transparent card-padding wrap-anywhere transition duration-200 group-hover:border-electric/70 group-hover:shadow-[0_0.5rem_2rem] group-hover:shadow-electric/20 motion-safe:group-hover:-translate-y-1 motion-reduce:transition-none";

/*
 * All icons are in one file, where their license note is too. The browser loads
 * it once, so the page does not carry the drawings in its HTML.
 */
const iconFile = "/images/skills/icons.svg";

type SkillIconProps = {
  /** The id of a symbol in the icon file. */
  icon: string;
  className?: string;
};

/**
 * An icon in the text color. It is decorative, because the name is always next
 * to it.
 */
export function SkillIcon({ icon, className }: SkillIconProps) {
  return (
    <svg
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <use href={`${iconFile}#${icon}`} />
    </svg>
  );
}

/**
 * The icon of a panel in a round badge, like those of the About section's
 * numbers. It fills with blue while the pointer is over the `group`.
 */
export function SkillIconBadge({ icon }: Pick<SkillIconProps, "icon">) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric transition-colors duration-200 group-hover:bg-electric group-hover:text-on-accent motion-reduce:transition-none">
      <SkillIcon icon={icon} className="size-6" />
    </span>
  );
}
