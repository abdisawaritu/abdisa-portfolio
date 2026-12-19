/**
 * A technology or a practice, by name and icon only: there are no proficiency
 * levels, ratings or bars (docs/DESIGN.md, section 11).
 */
export type Skill = {
  name: string;
  /** The id of a symbol in public/images/skills/icons.svg. */
  icon: string;
};

/** A category of skills, shown as one card. */
export type SkillGroup = {
  category: string;
  /** One sentence on what these skills are for. */
  description: string;
  /** The id of a symbol in public/images/skills/icons.svg. */
  icon: string;
  skills: Skill[];
};
