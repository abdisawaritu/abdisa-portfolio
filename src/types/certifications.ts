import type { DateRange, Pending } from "./common";
import type { EducationStatus } from "./education";

/**
 * "certificate": the owner holds a certificate for it.
 * "training": there is no certificate. Training is never described as a
 * certification (docs/DESIGN.md, section 11, O6).
 */
export type CredentialKind = "certificate" | "training";

export type Credential = {
  title: Pending<string>;
  issuer: string;
  kind: CredentialKind;
  period: Pending<DateRange>;
  /** Leave out until the owner confirms it: no status is then shown. */
  status?: EducationStatus;
  /**
   * The address of the certificate or its verification page. The "View
   * Credential" button appears only when this is set. Never guess one.
   */
  verificationUrl?: string;
};
