import { Button } from "@/components/ui/Button";
import { CertificateViewer } from "@/components/ui/CertificateViewer";
import { PeriodText } from "@/components/ui/PeriodText";
import { formatIsoDate } from "@/lib/period";
import type { Credential, CredentialKind } from "@/types";
import { ResumeIcon } from "./ResumeIcons";
import { Badge, ResumeCard, StatusBadge } from "./ResumeParts";

/** What the owner holds: a certificate, or training. */
const kindLabels: Record<CredentialKind, string> = {
  certificate: "Certificate",
  training: "Training",
};

/**
 * One certification or training program: the credential button at the top left,
 * then the program as an H4, the institution, the dates, a description, and the
 * kind and status, which stay at the bottom so they line up in cards side by
 * side. A description given as lines is a short list of three. With a picture of the certificate the button is "View Certificate",
 * which opens the viewer. With only a `verificationUrl` it is the "View
 * Credential" link; with neither, a certificate has a disabled placeholder, so
 * no address is ever made up. The icon is left out where the card is too
 * narrow for it.
 */
export function CredentialCard({ credential }: { credential: Credential }) {
  const {
    title,
    issuer,
    kind,
    period,
    status,
    issued,
    description,
    certificate,
    verificationUrl,
  } = credential;
  const name = title ?? issuer;

  return (
    <li className="group">
      <ResumeCard>
        <div className="flex h-full flex-col items-start">
          <div className="@container/top w-full">
            <div className="flex items-center justify-between gap-3">
              {certificate ? (
                <CertificateViewer
                  title={name}
                  issuer={issuer}
                  image={certificate}
                  issued={issued}
                  verificationUrl={verificationUrl}
                />
              ) : verificationUrl ? (
                <Button
                  href={verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2 @max-[15rem]/top:px-2"
                >
                  View Credential
                  <span className="sr-only">
                    {" "}
                    for {name}, {issuer} (opens in a new tab)
                  </span>
                  <ResumeIcon name="external" className="size-4 shrink-0" />
                </Button>
              ) : kind === "certificate" ? (
                <Button
                  variant="secondary"
                  disabled
                  className="inactive:text-muted! @max-[15rem]/top:px-2"
                >
                  Credential coming soon
                  <span className="sr-only">
                    {" "}
                    for {name}, {issuer}
                  </span>
                </Button>
              ) : (
                <span />
              )}
              <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric @min-[18rem]/top:flex">
                <ResumeIcon name="award" className="size-5" />
              </span>
            </div>
          </div>
          <h4 className="mt-3 text-lg leading-snug font-semibold">{name}</h4>
          {title ? (
            <p className="mt-1 font-medium text-electric">{issuer}</p>
          ) : null}
          {period ? (
            <p className="mt-1 text-label text-muted">
              <PeriodText period={period} />
            </p>
          ) : null}
          {issued ? (
            <p className="mt-1 text-label text-muted">
              Issued <time dateTime={issued}>{formatIsoDate(issued)}</time>
            </p>
          ) : null}
          {Array.isArray(description) ? (
            <ul className="mt-2 list-disc space-y-0.5 pl-4 text-muted marker:text-electric @min-[17rem]:pl-5">
              {description.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-muted">
              {description ?? "Description coming soon."}
            </p>
          )}
          <div className="mt-auto flex flex-wrap gap-2 pt-3">
            <Badge>{kindLabels[kind]}</Badge>
            {status ? <StatusBadge status={status} /> : null}
          </div>
        </div>
      </ResumeCard>
    </li>
  );
}
