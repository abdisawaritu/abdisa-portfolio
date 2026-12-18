import type { SkillGroup } from "@/types";

/*
 * Skill names only, with no levels or ratings (docs/DESIGN.md, section 11).
 * The categories and names come from the Skills section of the owner's résumé,
 * in its own wording. Six names are not in that list and were added at the
 * owner's request: TypeScript and Next.js (in "Frontend"), NestJS, Prisma and
 * LLM integration (in "Backend"), and WordPress (in "Testing, Integrations &
 * Tools"). NestJS, Prisma and WordPress appear in the résumé's experience and
 * projects. Anything else is added only after the owner confirms it
 * (docs/DESIGN.md, O20).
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
      "NestJS",
      "Prisma",
      "Python (Django)",
      "Java",
      "REST APIs",
      "JWT Authentication",
      "LLM integration",
    ],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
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
      "WordPress",
      "Agile",
    ],
  },
];
