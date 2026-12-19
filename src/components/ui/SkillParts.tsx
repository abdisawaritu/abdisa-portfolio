import { electricCardClasses, IconBadge } from "./ElectricParts";

/*
 * Pieces shared by the cards and the "Always Learning" panel of the Skills
 * section, so they stay identical (docs/DESIGN.md, sections 7 and 9).
 */

/* A blue card with light from the top, like the About section's profile card. */
export const skillPanelClasses = `${electricCardClasses} bg-linear-to-b from-electric/10 to-transparent card-padding`;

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

/** The icon of a card or of the panel, in its round badge. */
export function SkillIconBadge({ icon }: Pick<SkillIconProps, "icon">) {
  return (
    <IconBadge>
      <SkillIcon icon={icon} className="size-6" />
    </IconBadge>
  );
}
