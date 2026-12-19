import type { Project } from "@/types";

/** The line below the heading "Featured Projects". */
export const projectsIntro =
  "A showcase of my recent work, featuring full-stack applications, AI integrations, and interactive web interfaces.";

/*
 * The projects, in display order (docs/DESIGN.md, O30).
 *
 * - A button is added by giving `repoUrl` or `liveUrl` an address.
 * - To change a picture, put the new file (16:9 is best) in
 *   public/images/projects/ and change `src`, `alt`, `width` and `height`. `src`
 *   can also be the https address of a picture on another site.
 */
export const projects: Project[] = [
  {
    slug: "ai-powered-forum-management-system",
    title: "AI-Powered Forum Management System",
    description:
      "A full-stack discussion forum with AI search and document Q&A.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    // An earlier version of the code: it has no administration or moderation
    // pages, which the live demo has (docs/DESIGN.md, O22).
    repoUrl:
      "https://github.com/abdisawaritu/Evangadi/tree/main/Phase-4(AI-Powered-Application-Development)/Week-3(Evangadi%20Forum)/AI-powered-Evangadi-Forum-I",
    liveUrl: "https://forum.abdisawaritu.com/",
    // The live demo's home page on 2026-12-19, without its translation overlay.
    image: {
      src: "/images/projects/forum.png",
      alt: "Home page of the forum, headed “A calm place for technical Q&A”, with buttons to get started and a list of its features.",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "dinkinesh-event-management-system",
    title: "Dinkinesh Event Management System",
    description:
      "A full-stack, team-built platform for managing university events.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    repoUrl:
      "https://github.com/abdisawaritu/Dinkinesh-Event-Management-System",
    // The demo calls itself "ShegerEvent".
    liveUrl: "https://shegerevent.abdurehman.com/",
    // The live demo's home page on 2026-12-19.
    image: {
      src: "/images/projects/dinkinesh.jpg",
      alt: "Home page of the live demo: the words “Addis Abeba Ethiopie” over a view of the city, with buttons to explore events and to start organizing.",
      width: 1600,
      height: 900,
    },
  },
  {
    slug: "apple-store-clone",
    title: "Apple Store Clone",
    description:
      "A responsive rebuild of the Apple homepage and product sections.",
    technologies: ["HTML", "CSS", "Bootstrap"],
    // The page in the picture is new-apple-index.html in this folder.
    repoUrl:
      "https://github.com/abdisawaritu/Evangadi/tree/main/Phase-1/Week-6/AppleBootstrapProject/Project/apple-responsive-staring-base-code",
    // TODO(content): the live demo, if there is one.
    liveUrl: null,
    // The picture of the previous portfolio.
    image: {
      src: "/images/projects/apple-store-clone.png",
      alt: "Top of the page: a half-open MacBook Air under its name and the buttons “Learn more” and “Buy”.",
      width: 910,
      height: 762,
    },
  },
  {
    slug: "chatgpt-clone",
    title: "ChatGPT Clone",
    description:
      "A full-stack AI chat app that answers programming questions.",
    technologies: ["React", "Node.js", "Express", "MySQL", "Google Gemini API"],
    repoUrl:
      "https://github.com/abdisawaritu/Evangadi/tree/main/Phase-4(AI-Powered-Application-Development)/Week-2(Chatgpt-Clone)/chatgpt-clone",
    // TODO(content): the live demo, which the owner will add later.
    liveUrl: null,
    // TODO(content): a screenshot of the app. Until then, a free stock photo by
    // Levart_Photographer: https://unsplash.com/photos/drwpcjkvxuU
    image: {
      src: "https://images.unsplash.com/photo-1675865254433-6ba341f0f00b?auto=format&fit=crop&w=1280&h=720&q=80",
      alt: "Photo of the ChatGPT start page on a dark blue screen.",
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "netflix-clone",
    title: "Netflix Clone",
    description:
      "A Netflix-inspired app for browsing trending movies and shows.",
    technologies: ["React", "Vite", "JavaScript", "Axios", "TMDB API", "Swiper"],
    repoUrl: "https://github.com/abdisawaritu/netflix",
    // TODO(content): the live demo, which the owner will add later.
    liveUrl: null,
    // TODO(content): a screenshot of the app. Until then, a free stock photo by
    // Thibault Penin: https://unsplash.com/photos/GrzoKN1aqSg
    image: {
      src: "https://images.unsplash.com/photo-1643208589889-0735ad7218f0?auto=format&fit=crop&w=1280&h=720&q=80",
      alt: "Photo of a television with the Netflix logo in a dark room lit in red.",
      width: 1280,
      height: 720,
    },
  },
];
