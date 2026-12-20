import type { Experience } from "@/types";

/*
 * The two internships, newest first, and then a university project role, which
 * comes last because its dates are not known. For the internships the titles,
 * organizations, employment type, dates, locations and work modes are the ones
 * the owner gave in the content plan. The highlights are the owner's own wording from the Experience
 * section of the résumé, with nothing added (docs/DESIGN.md, O23). Left out on
 * purpose, until Weder Strategies approves them for publication: the names of
 * the two client websites, the number of test cases and findings from the
 * A-EMS validation, and the supply chain research topic. Also left out: the
 * ALTA bullet about collaborating remotely, because the owner's work mode for
 * ALTA is On-site and the résumé says Remote.
 *
 * The owner asked on 2026-12-20 for the internships to be shown again, as they
 * were, in the Education section (O35), confirmed that ALTA was on site, and
 * asked for the Dinkenesh role to be added. Its title, organization, place and
 * highlights are the résumé's wording.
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
      "Validated the deployed A-EMS as an Event Manager and reported findings on what works and what does not.",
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
  {
    title: "Backend Developer & Phase 2 Project Manager",
    organization: "Dinkenesh Event Management System (DEMS), AAU",
    // TODO(content): the start and end dates, once the owner provides them.
    period: null,
    location: "Addis Ababa, Ethiopia",
    workMode: null,
    highlights: [
      "Developed backend functionality for a digital event management platform serving Addis Ababa University events.",
      "Managed phase 2 of the project, coordinating team members and overseeing delivery of the release.",
      "Worked closely with the project lead and developers on requirements, integration, and delivery.",
    ],
  },
];
