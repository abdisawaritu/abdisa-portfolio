import { PeriodText } from "@/components/ui/PeriodText";
import type { Credential, CredentialKind } from "@/types";
import { ResumeIcon } from "./ResumeIcons";
import { Badge, ResumeCard, StatusBadge } from "./ResumeParts";

/** What the owner holds: a certificate, or training. */
const kindLabels: Record<CredentialKind, string> = {
  certificate: "Certificate",
  training: "Training",
};

/**
 * One certification or training program: an icon, the program as an H4, the
 * institution and the dates, then the kind and, once confirmed, the status.
 * These badges stay at the bottom, so they line up in cards side by side. The
 * "View Credential" button appears only for an entry with a `verificationUrl`,
 * so no address is ever made up.
 */
export function CredentialCard({ credential }: { credential: Credential }) {
  const { title, issuer, kind, period, status, verificationUrl } = credential;
  const name = title ?? issuer;

  return (
    <li className="group">
      <ResumeCard>
        <div className="flex h-full flex-col items-start">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent-soft text-accent">
            <ResumeIcon name="award" className="size-5" />
          </span>
          <h4 className="mt-3 text-lg leading-snug font-semibold">{name}</h4>
          {title ? (
            <p className="mt-1 font-medium text-accent">{issuer}</p>
          ) : null}
          {period ? (
            <p className="mt-1 text-label text-muted">
              <PeriodText period={period} />
            </p>
          ) : null}
          <div className="mt-auto flex flex-wrap gap-2 pt-3">
            <Badge>{kindLabels[kind]}</Badge>
            {status ? <StatusBadge status={status} /> : null}
          </div>
          {verificationUrl ? (
            <a
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-button bg-contact-fill px-4 py-2 font-medium text-white transition-colors duration-150 hover:bg-contact-fill-hover motion-reduce:transition-none"
            >
              View Credential
              <span className="sr-only">
                {" "}
                for {name}, {issuer} (opens in a new tab)
              </span>
              <ResumeIcon name="external" className="size-4 shrink-0" />
            </a>
          ) : null}
        </div>
      </ResumeCard>
    </li>
  );
}
