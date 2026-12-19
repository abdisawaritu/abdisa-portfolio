import type { Experience } from "@/types";

/*
 * The two internships, newest first. The titles, organizations, employment
 * type, dates, locations and work modes are the ones the owner gave in the
 * content plan. The highlights are the owner's own wording from the Experience
 * section of the résumé, with nothing added (docs/DESIGN.md, O23). Two things
 * are left out on purpose: the names of the two client websites (the owner has
 * not confirmed they may be shown) and the ALTA bullet about collaborating
 * remotely (the owner's work mode for ALTA is On-site, and the résumé says
 * Remote).
 */
export const experience: Experience[] = [
  {
    title: "Full Stack Engineer",
    organization: "Weder Strategies",
    employmentType: "Internship",
    period: { start: "2026-10", end: "present" },
    location: "Bole, Addis Ababa, Ethiopia",
    workMode: "Hybrid",
    highlights: [
      "Contributed to the development of a multi-tenant Agentic Event Management System (A-EMS) using React, TypeScript, NestJS, Prisma, and MySQL.",
      "Implemented and tested key features including event publishing, public and admin registration workflows, registration form management, discount codes, ticket code persistence, standardized API error handling, sponsor contact management, and organization-level data isolation.",
      "Validated the deployed A-EMS as an Event Manager across 26 test cases and reported 21 findings on what works and what does not.",
      "Researched fashion logistics supply chain tracking, covering how products are tracked from manufacturer dispatch through transport and warehouse operations, and how a system can maintain an auditable chain of custody and identify missing, duplicated, damaged, or incorrectly routed goods.",
      "Built the services sections of two client websites in a three-person team, using custom WordPress themes with responsive sections.",
    ],
  },
  {
    title: "Software Development Intern",
    organization: "ALTA Computec PLC",
    employmentType: "Internship",
    period: { start: "2026-10", end: "2026-11" },
    // TODO(content): the city of the ALTA internship, once the owner provides it.
    location: null,
    workMode: "On-site",
    highlights: [
      "Worked on the development of a Document Management System, a web application for uploading, organizing, storing, and retrieving documents.",
    ],
  },
];
