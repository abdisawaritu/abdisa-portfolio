import type { Project } from "@/types";

/*
 * The five projects, in display order (docs/DESIGN.md, O10). The text of the
 * first three is the owner's own wording from the Projects section of the
 * résumé, shortened where a verb was dropped and split into a description and
 * a list of key features (O21). The last two are written from their code.
 * Links and images that are not known are `null` and are not shown.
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
    // A screenshot of the live demo, taken on 2026-12-19 with its translation
    // overlay hidden.
    image: {
      src: "/images/projects/forum.png",
      alt: "Home page of the forum, headed “A calm place for technical Q&A”, with buttons to get started and a list of its features.",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "agentic-event-management-system",
    title: "Agentic Event Management System (A-EMS)",
    contribution:
      "I contributed to this system during my internship at Weder Strategies.",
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
    // The role as the owner's résumé states it.
    contribution:
      "Team project. My role: Backend Developer and Phase 2 Project Manager.",
    description: "A full-stack platform for managing university events.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    features: ["Event setup", "User registration", "Attendee management"],
    // TODO(content): GitHub link, live demo link and project image, once the
    // owner provides them.
    repoUrl: null,
    liveUrl: null,
    image: null,
  },
  // The next two are described from their public code. The first was listed as
  // "AI-Integrated Netflix Clone", but its code has no AI feature, so the title
  // does not claim one (docs/DESIGN.md, O22).
  {
    slug: "netflix-clone",
    title: "Netflix Clone",
    description:
      "A Netflix-inspired interface for browsing movies and shows, with data and images from The Movie Database (TMDB) API.",
    technologies: ["React", "Vite", "JavaScript", "Axios", "TMDB API", "Swiper"],
    features: [
      "Featured banner with a randomly chosen Netflix original",
      "Rows for trending, popular, action and top-rated titles",
      "Carousels with next and previous arrows",
      "Preview card on hover",
    ],
    repoUrl: "https://github.com/abdisawaritu/netflix",
    // TODO(content): live demo link and project image, if the owner has them.
    liveUrl: null,
    image: null,
  },
  {
    slug: "chatgpt-clone",
    title: "ChatGPT Clone",
    description:
      "A chat app for programming questions. A React interface sends each question to an Express server, which answers with Google Gemini and saves the conversation in MySQL.",
    technologies: ["React", "Node.js", "Express", "MySQL", "Google Gemini API"],
    features: [
      "Assistant focused on programming questions",
      "Recent messages sent as context for follow-up questions",
      "Saved conversation loaded when the app opens",
      "Markdown formatting in answers",
    ],
    repoUrl:
      "https://github.com/abdisawaritu/Evangadi/tree/main/Phase-4(AI-Powered-Application-Development)/Week-2(Chatgpt-Clone)/chatgpt-clone",
    // TODO(content): live demo link and project image, if the owner has them.
    liveUrl: null,
    image: null,
  },
];
