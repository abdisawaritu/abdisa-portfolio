import type { HeroContent } from "@/types";

/** Hero content approved by the owner on 2026-12-18 (docs/DESIGN.md, O14). */
export const hero: HeroContent = {
  // The greeting the owner gave on 2026-12-19, and the typed line of their
  // previous portfolio (abdisawaritu.com): its "I'm a" and its roles, in order.
  greeting: "Hello, I am",
  rolePrefix: "I'm a",
  roles: [
    "Full Stack Developer",
    "Computer Engineer",
    "Software Engineer",
    "Web Application Developer",
    "Problem Solver",
  ],
  primaryAction: { label: "View Projects", href: "#projects" },
  // Shown once `profile.resumeUrl` points at a CV (docs/DESIGN.md, O25).
  cvDownload: { label: "Download My CV", fileName: "Abdisa-Waritu-CV.pdf" },
  socialHeading: "Let's Talk",
  photo: {
    src: "/images/profile/abdisa-waritu.png",
    alt: "Portrait of Abdisa Waritu",
    // The real size of the file, so the aspect ratio is kept.
    width: 1199,
    height: 1312,
  },
};
