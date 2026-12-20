import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { about } from "@/data/about";
import { certifications } from "@/data/certifications";
import { contact } from "@/data/contact";
import { education } from "@/data/education";
import { features, featuresCta, featuresIntro } from "@/data/features";
import { hero } from "@/data/hero";
import { profile } from "@/data/profile";
import { projects, projectsIntro } from "@/data/projects";
import { alwaysLearning, skills } from "@/data/skills";
import { getSiteUrl, openGraphBase, personJsonLd } from "@/lib/site";

/*
 * The canonical link and the Open Graph address of the home page. They are
 * added only when the site's address is known, because they must be absolute
 * and it is never written in the code (docs/DESIGN.md, O27). `metadataBase`
 * comes from the root layout.
 */
export const metadata: Metadata = getSiteUrl()
  ? {
      alternates: { canonical: "/" },
      openGraph: { ...openGraphBase, url: "/" },
    }
  : {};

/*
 * The page shell (docs/DESIGN.md, section 9). `<main id="main">` is the target
 * of the skip link and holds the sections in page order. The backgrounds
 * alternate between `background` and `surface`. Every section is built: the
 * Contact section shows the contact details, the message form and the résumé
 * button. The Hero's CV download button uses the same résumé address. The navbar and footer belong to the root layout,
 * outside `<main>`.
 */
export default function Home() {
  return (
    <main id="main">
      <Hero
        name={profile.name}
        links={profile.links}
        resumeUrl={profile.resumeUrl}
        greeting={hero.greeting}
        rolePrefix={hero.rolePrefix}
        roles={hero.roles}
        primaryAction={hero.primaryAction}
        cvDownload={hero.cvDownload}
        socialHeading={hero.socialHeading}
        photo={hero.photo}
      />
      <About
        name={profile.name}
        role={about.role}
        photo={hero.photo}
        about={profile.about}
        stats={about.stats}
        languages={profile.languages}
      />
      <Skills groups={skills} learning={alwaysLearning} />
      <Projects intro={projectsIntro} projects={projects} />
      <Features intro={featuresIntro} features={features} cta={featuresCta} />
      <Education education={education} credentials={certifications} />
      <Contact
        content={contact}
        email={profile.email}
        phone={profile.phone}
        location={profile.location}
        links={profile.links}
        resumeUrl={profile.resumeUrl}
      />
      {/* Structured data for search engines. `<` is escaped so no value can
          close the script tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd(getSiteUrl())).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
    </main>
  );
}
