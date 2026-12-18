import { Section } from "@/components/layout/Section";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { hero } from "@/data/hero";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

/*
 * The page shell (docs/DESIGN.md, section 9). `<main id="main">` is the target
 * of the skip link and holds the sections in page order. The backgrounds
 * alternate between `background` and `surface`. The Hero, About, Skills,
 * Projects, Experience and Education are built; the Contact section is still
 * an empty wrapper, with no text of its own, and is replaced by its real
 * section component when it is built. The navbar and footer belong to the
 * root layout, outside `<main>`.
 */
export default function Home() {
  return (
    <main id="main">
      <Hero
        name={profile.name}
        summary={profile.summary}
        links={profile.links}
        phrases={hero.phrases}
        primaryAction={hero.primaryAction}
        secondaryAction={hero.secondaryAction}
        photo={hero.photo}
      />
      <About about={profile.about} languages={profile.languages} />
      <Skills groups={skills} />
      <Projects projects={projects} />
      <Experience entries={experience} />
      <Education education={education} credentials={certifications} />
      <Section id="contact" tone="background" />
    </main>
  );
}
