import type { SkillGroup } from "@/types";

/*
 * Skill names only, with no levels or ratings (docs/DESIGN.md, section 11).
 * The categories and names come from the Skills section of the owner's résumé,
 * in its own wording. TypeScript, Next.js and LLM integration are not in that
 * list: the owner asked for them to be included, so they are added to
 * "Frontend" (TypeScript, Next.js) and to their own "AI Integration" category.
 * Anything else is added only after the owner confirms it (docs/DESIGN.md,
 * O20).
 */
export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      "React.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Python (Django)",
      "Java",
      "REST APIs",
      "JWT Authentication",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    category: "AI Integration",
    skills: ["LLM integration"],
  },
  {
    category: "Testing, Integrations & Tools",
    skills: [
      "Playwright",
      "Chapa",
      "Stripe",
      "PayPal",
      "Git/GitHub",
      "Postman",
      "Vercel",
      "Render",
      "Agile",
    ],
  },
];
