import type { DateRange, Pending } from "./common";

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
  /** Link that verifies a certificate. Leave out if there is none. */
  verificationUrl?: string;
};
