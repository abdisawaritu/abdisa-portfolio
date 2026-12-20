import type { Credential } from "@/types";

/*
 * Certifications and professional training (docs/DESIGN.md, O35). The program
 * names are the owner's wording of 2026-12-20. The owner confirmed that all
 * three are completed and will provide their credentials and descriptions.
 *
 * For each entry, set `description` to replace "Description coming soon.", and
 * set `verificationUrl` to the real https address to turn the disabled
 * "Credential coming soon" button into "View Credential".
 */
export const certifications: Credential[] = [
  {
    title: "AI-Powered Full Stack Application Development",
    issuer: "Evangadi Tech Academy",
    kind: "certificate",
    status: "completed",
    // TODO(content): the dates, the description and `verificationUrl`.
    period: null,
    description: null,
  },
  {
    title: "Data Science and AI",
    issuer: "GCI World",
    kind: "certificate",
    status: "completed",
    // TODO(content): the dates, the description and `verificationUrl`.
    period: null,
    description: null,
  },
  {
    title: "Programming",
    issuer: "Udacity / Five Million Ethiopian Coders",
    kind: "certificate",
    status: "completed",
    // TODO(content): the dates, the description and `verificationUrl`.
    period: null,
    description: null,
  },
];
