import type { Education } from "@/types";

/*
 * Newest first. Addis Ababa University is the owner's confirmed entry: the
 * qualification, the dates (the end is the expected graduation) and the
 * coursework were approved by the owner. For the CPU college, the degree type,
 * dates and status come from the owner's previous website, which the owner told
 * us to use on 2026-12-18; the résumé says B.A., and the owner should confirm
 * the degree type (docs/DESIGN.md, O24). The college's name is the one in the
 * World Higher Education Database (whed.net) and on the résumé. The high school
 * details come from the previous website, and the owner approved showing them.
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
