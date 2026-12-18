import { Section } from "@/components/layout/Section";
import { Hero } from "@/components/sections/Hero";
import { profile } from "@/data/profile";

/*
 * The page shell (docs/DESIGN.md, section 9). `<main id="main">` is the target
 * of the skip link and holds the sections in page order. The backgrounds
 * alternate between `background` and `surface`. The Hero is built; the other
 * sections are still empty wrappers, with no text of their own, and each one
 * is replaced by its real section component as that section is built. The
 * navbar and footer belong to the root layout, outside `<main>`.
 */
export default function Home() {
  return (
    <main id="main">
      {/* TODO(content): Hero button labels and targets, once the owner has approved them. */}
      <Hero
        name={profile.name}
        role={profile.role}
        summary={profile.summary}
        primaryAction={null}
        secondaryAction={null}
      />
      <Section id="about" tone="surface" />
      <Section id="skills" tone="background" />
      <Section id="projects" tone="surface" />
      <Section id="experience" tone="background" />
      <Section id="education" tone="surface" />
      <Section id="contact" tone="background" />
    </main>
  );
}
