import type { DateRange, ImageAsset, Pending } from "./common";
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
  /**
   * What the program covered: one sentence, or a list of short lines (three,
   * each short enough for one line on a desktop). `null` shows "Description
   * coming soon.".
   */
  description: Pending<string | string[]>;
  /** Leave out until the owner confirms it: no status is then shown. */
  status?: EducationStatus;
  /** The date on the certificate, as "YYYY-MM-DD". Never guess one. */
  issued?: string;
  /**
   * A picture of the certificate, as a file in `public/` that is kept exactly
   * as the owner supplied it. With it the card's button is "View Certificate",
   * which opens the picture in a viewer with a link to the original file.
   */
  certificate?: ImageAsset;
  /**
   * The address of the certificate or its verification page. With it, and
   * without a `certificate` picture, the card has a "View Credential" link;
   * with neither, a certificate has a disabled "Credential coming soon"
   * button. With a picture it is offered as "Verify online" in the viewer.
   * Never guess one.
   */
  verificationUrl?: string;
};
