import type { HeroContent } from "@/types";

/** Hero content approved by the owner on 2026-12-18 (docs/DESIGN.md, O14). */
export const hero: HeroContent = {
  phrases: [
    "I am a Software Engineer",
    "I am a Computer Engineer",
    "I am a Full-Stack AI Developer",
  ],
  primaryAction: { label: "View Projects", href: "#projects" },
  secondaryAction: { label: "Contact Me", href: "#contact" },
  photo: {
    src: "/images/profile/abdisa-waritu.png",
    alt: "Portrait of Abdisa Waritu",
    // The real size of the file, so the aspect ratio is kept.
    width: 1199,
    height: 1312,
  },
};
