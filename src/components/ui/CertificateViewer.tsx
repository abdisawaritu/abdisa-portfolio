"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/Button";
import { formatIsoDate } from "@/lib/period";
import type { ImageAsset } from "@/types";
import { ResumeIcon } from "./ResumeIcons";

type CertificateViewerProps = {
  /** The program, for example "Data Science and AI". */
  title: string;
  issuer: string;
  /** The picture of the certificate, kept exactly as the owner supplied it. */
  image: ImageAsset;
  /** The date on the certificate, as "YYYY-MM-DD". */
  issued?: string;
  /** Offered as "Verify online" next to the picture, when there is one. */
  verificationUrl?: string;
};

/**
 * The "View Certificate" button of a credential card, and the viewer it opens
 * (docs/DESIGN.md, section 9, O38).
 *
 * The viewer is a native modal `<dialog>`: the browser keeps the focus inside
 * it, closes it with Esc and gives the focus back to the button. It also closes
 * with the "Close" buttons and with a click outside the panel. The dialog fills
 * the screen and scrolls by itself, so the page behind it does not move. It is
 * made, and the picture is requested, only when the button is pressed, so the
 * page loads no certificate until a visitor asks for it. Without JavaScript the
 * button is replaced by a link to the original file.
 *
 * The picture is served by the image optimizer (a smaller file of the same
 * size), and "Open original in a new tab" is the owner's file, unchanged. From
 * 62rem the whole certificate fits on the screen: as wide as the viewer, but no
 * taller than the screen leaves room for (18rem go to the header, the buttons
 * and the margins), and never narrower than 44rem, so its small print stays
 * readable (a very short screen scrolls instead). Below 62rem it is 56rem wide
 * and the region around it scrolls sideways, and the original can be zoomed in
 * the browser. Where the panel is narrower than 16rem (a small phone with
 * enlarged text) the close button sits above the title instead of beside it,
 * so the title is not squeezed. The viewer is rendered into `<body>` so the card around the
 * button (which rises under the pointer and hides its overflow) cannot affect
 * it.
 */
export function CertificateViewer({
  title,
  issuer,
  image,
  issued,
  verificationUrl,
}: CertificateViewerProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOutside = useRef(false);
  const headingId = useId();

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
    }
  }, [open]);

  const close = () => dialogRef.current?.close();
  const isOutside = (target: EventTarget) =>
    !panelRef.current?.contains(target as Node);

  return (
    <>
      <Button
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="gap-2 @max-[15rem]/top:px-2 noscript:hidden"
      >
        View Certificate
        <span className="sr-only">
          {" "}
          for {title}, {issuer} (opens a viewer)
        </span>
        <ResumeIcon name="zoom" className="size-4 shrink-0" />
      </Button>
      {/* Without JavaScript the viewer cannot open, so the button is a link to
          the original file. */}
      <noscript>
        <Button
          href={image.src}
          target="_blank"
          rel="noopener noreferrer"
          className="gap-2 @max-[15rem]/top:px-2"
        >
          View Certificate
          <span className="sr-only">
            {" "}
            for {title}, {issuer} (opens in a new tab)
          </span>
          <ResumeIcon name="external" className="size-4 shrink-0" />
        </Button>
      </noscript>
      {open
        ? createPortal(
            <dialog
              ref={dialogRef}
              aria-labelledby={headingId}
              onClose={() => setOpen(false)}
              // A click that starts and ends outside the panel closes the
              // viewer, so selecting text and letting go outside does not.
              onPointerDown={(event) => {
                pressedOutside.current = isOutside(event.target);
              }}
              onClick={(event) => {
                if (pressedOutside.current && isOutside(event.target)) {
                  close();
                }
              }}
              className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent p-0 text-foreground backdrop:bg-black/75 [--color-accent:var(--color-electric)]"
            >
              <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
                <div
                  ref={panelRef}
                  className="@container w-full max-w-7xl rounded-panel border border-electric/25 bg-background shadow-2xl shadow-black/40"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-electric/20 p-4 sm:px-6 @max-[16rem]:flex-col-reverse @max-[16rem]:items-end">
                    <div className="min-w-0 @max-[16rem]:self-stretch">
                      <p className="text-label tracking-[0.2em] text-electric uppercase @max-[16rem]:tracking-normal">
                        Certificate
                      </p>
                      <h2
                        id={headingId}
                        className="mt-1 text-h3 wrap-anywhere"
                      >
                        {title}
                        <span className="text-muted"> · {issuer}</span>
                      </h2>
                      {issued ? (
                        <p className="mt-1 text-sm text-muted">
                          Issued <time dateTime={issued}>{formatIsoDate(issued)}</time>
                        </p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={close}
                      aria-label="Close certificate"
                      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-electric/25 text-foreground transition-colors duration-150 hover:border-electric hover:bg-electric/10 hover:text-electric motion-reduce:transition-none"
                    >
                      <ResumeIcon name="close" className="size-5" />
                    </button>
                  </div>
                  <div className="p-3 sm:p-4">
                    <div
                      role="region"
                      tabIndex={0}
                      aria-label="Certificate picture. Scroll sideways to read all of it."
                      className="overflow-x-auto rounded-card border border-electric/20 bg-white"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 62rem) max(44rem, min(100vw - 6rem, (100vh - 18rem) * 1.4033)), 56rem"
                        loading="eager"
                        className="h-auto w-full max-w-none min-w-[56rem] min-[62rem]:mx-auto min-[62rem]:max-w-[calc((100dvh_-_18rem)_*_1.4033)] min-[62rem]:min-w-[44rem]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 border-t border-electric/20 p-4 sm:px-6">
                    <Button
                      href={image.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gap-2"
                    >
                      Open original in a new tab
                      <span className="sr-only"> (opens in a new tab)</span>
                      <ResumeIcon name="external" className="size-4 shrink-0" />
                    </Button>
                    {verificationUrl ? (
                      <Button
                        variant="secondary"
                        href={verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-2"
                      >
                        Verify online
                        <span className="sr-only"> (opens in a new tab)</span>
                        <ResumeIcon
                          name="external"
                          className="size-4 shrink-0"
                        />
                      </Button>
                    ) : null}
                    <Button variant="secondary" onClick={close}>
                      Close
                    </Button>
                    <p className="basis-full text-sm text-muted min-[62rem]:hidden">
                      Drag sideways to read it all, or open the original to zoom
                      in.
                    </p>
                  </div>
                </div>
              </div>
            </dialog>,
            document.body,
          )
        : null}
    </>
  );
}
