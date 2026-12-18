import type { Credential } from "@/types";

/*
 * Certifications and training (docs/DESIGN.md, O6 and O24). The Evangadi
 * Tech program is a certificate, and the owner holds it. ALX has no
 * certificate, so it is training and is never described as a certification.
 * The program title for Evangadi comes from the owner's résumé, and the ALX
 * title comes from the owner's previous website. No dates or verification
 * links are shown, because none are confirmed.
 */
export const certifications: Credential[] = [
  {
    title: "AI-Powered Full Stack Web Application Development",
    issuer: "Evangadi Tech Academy",
    kind: "certificate",
    // TODO(content): the start and completion dates, and a verification link
    // if there is one, once the owner provides them (O24).
    period: null,
  },
  {
    title: "AI Career Essentials",
    issuer: "ALX Africa",
    kind: "training",
    // TODO(content): the year (2024 is on the previous website only), once the
    // owner confirms it (O24).
    period: null,
  },
];
