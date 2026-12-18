import type { Education } from "@/types";

/*
 * Newest first. Addis Ababa University is the owner's confirmed entry: the
 * qualification, the dates (the end is the expected graduation) and the
 * coursework were approved by the owner. The college entry has only what the
 * owner wrote, because the résumé gives no dates and the owner's previous
 * website and the résumé disagree about its name and degree (docs/DESIGN.md,
 * O24). The high school details come from the owner's previous website, and
 * the owner approved showing them.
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
    institution: "CPU Business and Technology College",
    qualification: "Computer Science",
    // TODO(content): the degree type, the dates and whether it is in progress,
    // once the owner confirms them (O24).
    period: null,
    status: null,
  },
  {
    institution: "Lucy High School & Preparatory School",
    qualification: "High School",
    period: { start: "2014", end: "2022" },
    status: "completed",
    location: "Shashemene, Oromia",
  },
];
