import type { SkillGroup } from "@/types";

/*
 * The categories, their order and the skill names are the owner's list of
 * 2026-12-19 (docs/DESIGN.md, O29), with one move: Chapa is a payment service,
 * so it is beside Stripe and PayPal instead of in "Testing". Names only, with
 * no levels or ratings (section 11). Anything else is added only after the
 * owner confirms it.
 *
 * `icon` is the id of a symbol in public/images/skills/icons.svg. Two skills
 * cannot share a name, and a test checks that every icon exists.
 */
export const skills: SkillGroup[] = [
  {
    category: "Frontend Development",
    description: "Creating responsive, modern interfaces for the web.",
    icon: "frontend",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Next.js", icon: "nextjs" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Bootstrap", icon: "bootstrap" },
    ],
  },
  {
    category: "Backend Development",
    description:
      "Building APIs, authentication, and server logic for web applications.",
    icon: "backend",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Python", icon: "python" },
      { name: "Django", icon: "django" },
      { name: "Java", icon: "java" },
      { name: "REST APIs", icon: "rest" },
      { name: "JWT Authentication", icon: "jwt" },
    ],
  },
  {
    category: "Database & Data Management",
    description: "Designing, querying, and managing application data.",
    icon: "database",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase" },
      { name: "Prisma", icon: "prisma" },
      { name: "Drizzle ORM", icon: "drizzle" },
    ],
  },
  {
    category: "AI & Integrations",
    description:
      "Adding AI features and connecting payment and third-party services.",
    icon: "ai",
    skills: [
      { name: "LLM Integration", icon: "llm" },
      { name: "AI-powered Applications", icon: "sparkles" },
      { name: "API Integration", icon: "plug" },
      { name: "Stripe", icon: "stripe" },
      { name: "PayPal", icon: "paypal" },
      { name: "Chapa", icon: "card" },
    ],
  },
  {
    category: "Testing & Quality Assurance",
    description:
      "Checking that features, APIs, and authentication work as expected.",
    icon: "testing",
    skills: [
      { name: "Playwright", icon: "playwright" },
      { name: "Jest", icon: "jest" },
      { name: "Postman", icon: "postman" },
      { name: "API Testing", icon: "flask" },
      { name: "Authentication Testing", icon: "lock" },
    ],
  },
  {
    category: "Development Tools & Deployment",
    description:
      "Managing code, organizing work, and deploying web applications.",
    icon: "deployment",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Linux", icon: "linux" },
      { name: "VS Code", icon: "vscode" },
      { name: "Vercel", icon: "vercel" },
      { name: "Render", icon: "render" },
      { name: "Railway", icon: "railway" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Agile", icon: "agile" },
    ],
  },
];

/** The text of the "Always Learning" panel below the cards. */
export const alwaysLearning =
  "Technology keeps changing, so I keep learning new technologies, frameworks, and best practices.";
