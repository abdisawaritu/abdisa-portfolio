import type { AboutContent } from "@/types";

/**
 * The profile card's title and the numbers of the About section, as the owner
 * gave them on 2026-12-19 (docs/DESIGN.md, O28). The numbers are written by
 * hand, so update them here as they grow.
 */
export const about: AboutContent = {
  role: "Full Stack AI Developer",
  stats: [
    { value: "5+", label: "Projects Completed", icon: "code" },
    { value: "30+", label: "Technologies Learned", icon: "graduation" },
    { value: "2+", label: "Years of Experience", icon: "star" },
    { value: "100+", label: "GitHub Commits", icon: "github" },
  ],
};
