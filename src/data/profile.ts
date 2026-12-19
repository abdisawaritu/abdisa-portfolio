import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Abdisa Waritu",
  role: "Full-Stack AI Developer",
  location: "Addis Ababa, Ethiopia",
  // Hero summary, wording approved by the owner on 2026-12-18 (docs/DESIGN.md,
  // O19). It uses the same description as the About text.
  summary:
    "Electrical and Computer Engineering student at Addis Ababa University focused on building modern web applications and intelligent digital solutions through software engineering and AI integration.",
  // About text and languages, written and approved by the owner on 2026-12-18.
  about: [
    "I am Abdisa Waritu, an Electrical and Computer Engineering student at Addis Ababa University, with a strong focus on Full-Stack Software Development and AI-Powered Application Development.",
    "I enjoy designing and building modern, responsive web applications that transform ideas into practical digital solutions. My learning journey has strengthened my foundation in frontend and backend development, programming, databases, and software engineering principles. I have also developed an interest in integrating AI capabilities into full-stack applications to create more intelligent and useful digital experiences.",
    "I value clean, maintainable code, thoughtful problem-solving, and continuous learning. My goal is to grow as a Full-Stack AI Developer and Software Engineer, building scalable, reliable, and user-centered applications that address real-world problems.",
  ],
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Amharic", level: "Native" },
    { name: "Afaan Oromo", level: "Native" },
  ],
  // Profile URLs confirmed by the owner on 2026-12-18.
  links: {
    github: "https://github.com/abdisawaritu",
    linkedin: "https://www.linkedin.com/in/abdisa-waritu-8b0823385",
    telegram: "https://t.me/abdisa092658",
    x: "https://x.com/abdisawaritu4",
  },
  // Public email address, approved by the owner on 2026-12-18 (the address of
  // the owner's Git commits).
  email: "abdisawaritu4@gmail.com",
  // TODO(content): the address of a current résumé (a PDF). The "View résumé"
  // button is shown only when there is one. The PDF on the previous website is
  // out of date and disagrees with this site, so it is not linked
  // (docs/DESIGN.md, O25). A new file can go in `public/documents/` and be
  // linked as "/documents/<file name>.pdf".
  resumeUrl: null,
};
