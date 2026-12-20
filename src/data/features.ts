import type { Feature } from "@/types";

/*
 * The Feature section (docs/DESIGN.md, O31). The line below the heading, the
 * titles and the descriptions are the ones of the previous portfolio; two
 * descriptions got a missing final period. "Web Application Development" and
 * "Problem Solving" were left out at the owner's request. The cards show in
 * this order.
 */

export const featuresIntro =
  "I specialize in designing and developing modern software solutions, ranging from responsive web applications to AI-powered systems, with a strong focus on clean architecture, performance, and user experience.";

export const features: Feature[] = [
  {
    title: "AI-Powered Full Stack Applications",
    description:
      "Integrating AI models and Large Language Models into modern full-stack applications to build intelligent and automated software solutions.",
    icon: "ai",
    isPrimary: true,
  },
  {
    title: "Frontend Development",
    description:
      "Building responsive interfaces using HTML, CSS, Bootstrap, JavaScript and React.",
    icon: "frontend",
  },
  {
    title: "Backend Development",
    description:
      "Developing secure APIs, authentication systems and server-side applications using Node.js and Express.",
    icon: "backend",
  },
  {
    title: "Database Management",
    description:
      "Designing relational databases and optimizing queries using MySQL and MongoDB.",
    icon: "database",
  },
  {
    title: "REST API Development",
    description:
      "Designing scalable RESTful APIs that efficiently connect frontend and backend systems.",
    icon: "api",
  },
  {
    title: "Java Desktop Applications",
    description:
      "Developing Java Swing desktop applications integrated with relational databases.",
    icon: "desktop",
  },
];

/** The invitation below the cards. Its button leads to the Contact section. */
export const featuresCta = {
  text: "Have a project in mind? Let's work together.",
  label: "Contact Me",
};
