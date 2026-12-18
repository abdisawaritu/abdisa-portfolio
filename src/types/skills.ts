/**
 * A named group of skills. Skills are names only: there are no proficiency
 * levels, ratings or bars (docs/DESIGN.md, section 11).
 */
export type SkillGroup = {
  category: string;
  skills: string[];
};
