import type { Project } from "@/types";

/*
 * The five projects, in display order (docs/DESIGN.md, O10). The text of the
 * first three is the owner's own wording from the Projects section of the
 * résumé, shortened where a verb was dropped and split into a description and
 * a list of key features (O21). Nothing is added to it. Links and images that
 * the owner has not provided are `null` and are not shown.
 */
export const projects: Project[] = [
  {
    slug: "ai-powered-forum-management-system",
    title: "AI-Powered Forum Management System",
    description:
      "A full-stack discussion platform that enables users to create questions, share answers, and manage knowledge collaboratively.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    features: [
      "RAG-based document question answering",
      "Semantic search",
      "Intelligent content assistance",
      "Secure authentication",
      "Role-based administration",
      "Content moderation",
      "Document management",
    ],
    // The public copy of the code, in the owner's learning repository. The
    // address the owner first gave (.../ai-powered-evangadi-forum) returned 404
    // to visitors. This copy is an earlier version: it has no administration or
    // moderation pages, which the live demo has (docs/DESIGN.md, O22).
    repoUrl:
      "https://github.com/abdisawaritu/Evangadi/tree/main/Phase-4(AI-Powered-Application-Development)/Week-3(Evangadi%20Forum)/AI-powered-Evangadi-Forum-I",
    liveUrl: "https://forum.abdisawaritu.com/",
    // TODO(content): project image and its alt text, once the owner provides them.
    image: null,
  },
  {
    slug: "agentic-event-management-system",
    title: "Agentic Event Management System (A-EMS)",
    description: "A multi-tenant event management platform.",
    technologies: ["React", "TypeScript", "NestJS", "Prisma", "MySQL"],
    features: [
      "Event publishing",
      "Public and admin registration workflows",
      "Registration form management",
      "Discount codes",
      "Organization-level data isolation",
    ],
    // TODO(content): GitHub link, live demo link and project image, once the
    // owner provides them.
    repoUrl: null,
    liveUrl: null,
    image: null,
  },
  {
    slug: "dinkenesh-event-management-system",
    title: "Dinkenesh Event Management System",
    description: "A full-stack platform for managing university events.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    features: ["Event setup", "User registration", "Attendee management"],
    // TODO(content): GitHub link, live demo link and project image, once the
    // owner provides them.
    repoUrl: null,
    liveUrl: null,
    image: null,
  },
  {
    slug: "ai-integrated-netflix-clone",
    title: "AI-Integrated Netflix Clone",
    // TODO(content): description, technologies, key features, GitHub link, live
    // demo link and project image, once the owner provides them.
    description: null,
    technologies: null,
    features: null,
    repoUrl: null,
    liveUrl: null,
    image: null,
  },
  {
    slug: "chatgpt-clone",
    title: "ChatGPT Clone",
    // TODO(content): description, technologies, key features, GitHub link, live
    // demo link and project image, once the owner provides them.
    description: null,
    technologies: null,
    features: null,
    repoUrl: null,
    liveUrl: null,
    image: null,
  },
];
