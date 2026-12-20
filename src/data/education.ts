import type { Education } from "@/types";

/** The line below the heading: the owner's wording, with its typos fixed. */
export const resumeIntro =
  "My academic journey, technical skills, certifications and project experience reflect my commitment to continuous learning and professional growth in software engineering and web development.";

/*
 * Newest first. Addis Ababa University is the owner's confirmed entry: the
 * qualification, the dates (the end is the expected graduation) and the
 * coursework were approved by the owner. The CPU college's degree, dates and
 * status are the owner's wording of 2026-12-20; the résumé says B.A., and the
 * owner asked not to use it. The owner confirmed the college's official name. The high school details come from the previous
 * website, and the owner approved showing them.
 */
export const education: Education[] = [
  {
    institution: "Addis Ababa University",
    qualification:
      "Bachelor of Science in Electrical and Computer Engineering (Computer Engineering Stream)",
    period: { start: "2023", end: "2027" },
    status: "in-progress",
    coursework: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Digital Logic Design",
      "Embedded Systems",
      "Computer Architecture",
      "Database Systems",
      "Networking",
      "Operating Systems",
      "Software Engineering",
    ],
  },
  {
    institution: "CPU Business and Information Technology College",
    qualification: "Bachelor of Science in Computer Science",
    // The end is the expected graduation, as for Addis Ababa University.
    period: { start: "2024", end: "2028" },
    status: "in-progress",
  },
  {
    institution: "Lucy High School & Preparatory School",
    qualification: "High School",
    period: { start: "2014", end: "2022" },
    status: "completed",
    location: "Shashemene, Oromia",
  },
];
