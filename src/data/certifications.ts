import type { Credential } from "@/types";

/*
 * Certifications and professional training (docs/DESIGN.md, O35). The program
 * names are the owner's wording of 2026-12-20. The owner confirmed that all
 * three are completed and will provide their credentials and descriptions.
 *
 * For each entry, set `description` to replace "Description coming soon.", and
 * set `verificationUrl` to the real https address to turn the disabled
 * "Credential coming soon" button into "View Credential".
 *
 * Evangadi (O40): the three lines follow the owner's own earlier wording of the
 * program (HTML, CSS, Bootstrap, JavaScript, React, Node.js, Express.js,
 * MySQL, Git, GitHub, AI-assisted development, real-world projects) and the
 * AI-powered projects of the owner's Evangadi repository (a ChatGPT clone and
 * a forum). MongoDB, which the résumé also names, is left out because nothing
 * in that repository uses it. Udacity (O40): the three lines are the topics
 * that the program's public listing gives for its "Programming Fundamentals"
 * course (programming logic, problem solving, code structure, best practices,
 * essential coding skills). It names no language, so none is claimed.
 *
 * The GCI World entry has the owner's picture of the certificate (O38). Its
 * description and its issue date are the wording and the date printed on it.
 * The file is kept exactly as supplied. No certificate number and no
 * verification address is shown, because the certificate has none.
 */
export const certifications: Credential[] = [
  {
    title: "AI-Powered Full Stack Application Development",
    issuer: "Evangadi Tech Academy",
    kind: "certificate",
    status: "completed",
    // TODO(content): the dates and `verificationUrl`.
    period: null,
    description: [
      "Frontend: HTML, CSS, JavaScript and React",
      "Backend: Node.js, Express.js and MySQL",
      "AI-powered apps: a ChatGPT clone and a forum",
    ],
  },
  {
    title: "Data Science and AI",
    issuer: "GCI World",
    kind: "certificate",
    status: "completed",
    issued: "2026-08-31",
    // TODO(content): the start and end dates of the course, if the owner wants them.
    period: null,
    description:
      "A course on the fundamental theories and implementations of data science, organized by the Matsuo-Iwasawa Laboratory, The University of Tokyo.",
    certificate: {
      src: "/images/certificates/gci-world-data-science-and-ai.png",
      alt: "Certificate of Completion awarded to Abdisa Waritu Ebiso for GCI World April 2026, a course on the fundamental theories and implementations of data science, organized by the Matsuo-Iwasawa Laboratory, Graduate School of Engineering, The University of Tokyo. The recipient passed the final assessment. Date of issue: 31 August 2026. Signed by Yutaka Matsuo, Professor, and Yusuke Iwasawa, Associate Professor.",
      // The real size of the file, so the aspect ratio is kept.
      width: 1486,
      height: 1059,
    },
  },
  {
    title: "Programming",
    issuer: "Udacity / Five Million Ethiopian Coders",
    kind: "certificate",
    status: "completed",
    // TODO(content): the dates and `verificationUrl`.
    period: null,
    description: [
      "Programming logic and problem solving",
      "Code structure and programming best practices",
      "Essential coding skills for developers",
    ],
  },
];
