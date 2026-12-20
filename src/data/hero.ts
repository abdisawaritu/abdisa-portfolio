import type { HeroContent } from "@/types";

/** Hero content approved by the owner (docs/DESIGN.md, O14, O17 and O36). */
export const hero: HeroContent = {
  specialization: "Full Stack & AI Development",
  // The greeting the owner gave on 2026-12-19, with the "I'm a" of their
  // previous portfolio and the three titles they gave on 2026-12-20.
  greeting: "Hello, I am",
  rolePrefix: "I'm a",
  roles: ["Full Stack AI Developer", "Software Engineer", "Computer Engineer"],
  intro:
    "I build full-stack web applications and AI-powered features, turning ideas into practical digital solutions for real-world problems.",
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
