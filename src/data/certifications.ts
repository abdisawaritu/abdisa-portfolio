import type { Credential } from "@/types";

/*
 * Certifications and professional training (docs/DESIGN.md, O35). The program
 * names are the owner's wording of 2026-12-20. The owner holds the Evangadi
 * certificate and completed the program. Whether a certificate was issued for
 * the other two is not confirmed, so they are shown as training, with no
 * status. No dates or links are shown, because none are confirmed.
 *
 * To add a "View Credential" button, set `verificationUrl` to the real https
 * address. To call an entry a certificate, change its `kind`.
 */
export const certifications: Credential[] = [
  {
    title: "AI-Powered Full Stack Application Development",
    issuer: "Evangadi Tech Academy",
    kind: "certificate",
    status: "completed",
    // TODO(content): the dates, and `verificationUrl` if there is one.
    period: null,
  },
  {
    title: "Data Science and AI",
    issuer: "GCI World",
    kind: "training",
    // TODO(content): the status, the dates and `verificationUrl`.
    period: null,
  },
  {
    title: "Programming",
    issuer: "Udacity / Five Million Ethiopian Coders",
    kind: "training",
    // TODO(content): the status, the dates and `verificationUrl`.
    period: null,
  },
];
