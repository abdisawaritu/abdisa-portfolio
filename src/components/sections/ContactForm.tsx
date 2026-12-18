"use client";

import { useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/Button";
import { TextArea } from "@/components/ui/TextArea";
import { TextField } from "@/components/ui/TextField";
import {
  contactFormFields,
  validateContactField,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
} from "@/lib/contactForm";
import type { Pending } from "@/types";

/*
 * Where the form is sent (docs/DESIGN.md, O1): the Formspree form endpoint,
 * read from NEXT_PUBLIC_FORMSPREE_ENDPOINT. An endpoint URL is public by
 * design (the browser has to call it), so the NEXT_PUBLIC_ prefix is correct,
 * but it is kept out of the code and out of Git: it lives in the ignored
 * `.env.local` file and in the Vercel project settings. Next.js writes the
 * value into the JavaScript at build time, so it must be set before
 * `next build`. When it is missing, sending fails with the normal failure
 * message instead of calling a wrong address.
 */
const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || null;

/*
 * Formspree's own name for a spam-trap field: a hidden input a person never
 * sees or fills in, but a bot often does. Formspree ignores a submission that
 * has a value in it, and this form does the same without calling the service.
 */
const honeypotName = "_gotcha";

/* A request that takes longer than this counts as a failure. */
const requestTimeoutMs = 15_000;

const emptyValues: ContactFormValues = { name: "", email: "", message: "" };

type Status = "idle" | "sending" | "success" | "error";

/** Sends the message. It resolves to `true` only when the service accepted it. */
async function sendMessage(values: ContactFormValues): Promise<boolean> {
  if (!endpoint) {
    return false;
  }

  const body = new FormData();
  for (const field of contactFormFields) {
    body.append(field, values[field].trim());
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      // Without this header Formspree answers with a redirect to its own page.
      headers: { Accept: "application/json" },
      body,
      signal: AbortSignal.timeout(requestTimeoutMs),
    });
    return response.ok;
  } catch {
    // The network is down, the request timed out or the service is unreachable.
    return false;
  }
}

type ContactFormProps = {
  /** Offered as a fallback in the failure message. Omitted when there is none. */
  email: Pending<string>;
};

/*
 * The inline link in the failure message: `accent` text, always underlined
 * because it sits inside a sentence of `error` text.
 */
const inlineLinkClasses =
  "text-accent underline underline-offset-4 hover:text-accent-hover";

/**
 * The contact form (docs/DESIGN.md, section 9, task T27): name, email and
 * message, all required, sent with `fetch` to the Formspree endpoint. Nothing
 * is stored on this site.
 *
 * Behavior (proposed): the form checks every field when the visitor presses
 * "Send message" and does not send while any field has an error. It shows each
 * error under its field and moves focus to the first one. An error is
 * re-checked as the visitor edits that field, and goes away once the value is
 * valid. While sending, the button reads "Sending…" and is `aria-disabled`
 * (not `disabled`, so keyboard focus stays on it) and the fields are read-only.
 * A second press is ignored. When the service accepts the message the fields
 * are cleared and a success message is announced. When sending fails the
 * visitor's text stays in the fields and a failure message is announced with
 * an email link as the other way to get in touch.
 *
 * Announcements: the two messages sit in live regions that are always in the
 * page (`role="status"` and `role="alert"`), so a change in them is announced.
 * The form has `noValidate` because the messages above replace the browser's
 * own pop-ups, which differ by browser; the `required` and `type="email"`
 * attributes are kept for what they tell assistive technology and which
 * keyboard a phone shows.
 */
export function ContactForm({ email }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(emptyValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const isSending = status === "sending";

  function handleChange(field: ContactFormField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    // A field that shows an error is checked again as it is edited.
    if (errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: validateContactField(field, value),
      }));
    }
    // New text means the last result no longer applies.
    if (status === "success" || status === "error") {
      setStatus("idle");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) {
      return;
    }

    const form = event.currentTarget;
    const nextErrors = validateContactForm(values);
    const firstInvalid = contactFormFields.find((field) => nextErrors[field]);

    // Flush the update first so the field has its error text and
    // `aria-describedby` before it takes focus, and a screen reader reads both.
    flushSync(() => {
      setErrors(nextErrors);
      if (firstInvalid) {
        setStatus("idle");
      }
    });

    if (firstInvalid) {
      const control = form.elements.namedItem(firstInvalid);
      if (control instanceof HTMLElement) {
        control.focus();
      }
      return;
    }

    // A filled spam-trap field means a bot: look successful, send nothing.
    if (new FormData(form).get(honeypotName)) {
      setValues(emptyValues);
      setStatus("success");
      return;
    }

    setStatus("sending");
    const sent = await sendMessage(values);
    if (sent) {
      setValues(emptyValues);
    }
    setStatus(sent ? "success" : "error");
  }

  // `method` and `action` only matter before this component's JavaScript has
  // loaded: without them a very quick submit would be a GET that puts the
  // message in the address bar. With them it is a normal POST.
  return (
    <form
      aria-label="Send me a message"
      aria-busy={isSending}
      method="post"
      action={endpoint ?? undefined}
      noValidate
      onSubmit={handleSubmit}
    >
      {/* The spam trap: not displayed, so it is also out of the tab order and
          hidden from screen readers. It sits outside the spaced group below, or
          its hidden box would still leave a margin under the last field. */}
      <div className="hidden">
        <label>
          Leave this field empty
          <input
            type="text"
            name={honeypotName}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <div className="space-y-6">
        <TextField
          label="Name"
          name="name"
          autoComplete="name"
          required
          readOnly={isSending}
          value={values.name}
          error={errors.name}
          onChange={(event) => handleChange("name", event.target.value)}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          readOnly={isSending}
          value={values.email}
          error={errors.email}
          onChange={(event) => handleChange("email", event.target.value)}
        />
        <TextArea
          label="Message"
          name="message"
          required
          readOnly={isSending}
          value={values.message}
          error={errors.message}
          onChange={(event) => handleChange("message", event.target.value)}
        />
      </div>

      <Button
        type="submit"
        className="mt-6"
        aria-disabled={isSending || undefined}
      >
        {isSending ? "Sending…" : "Send message"}
      </Button>

      <div role="status">
        {isSending ? (
          <p className="mt-4 text-muted">Sending your message…</p>
        ) : null}
        {status === "success" ? (
          <p className="mt-4 text-success">Thank you. Your message was sent.</p>
        ) : null}
      </div>
      <div role="alert">
        {status === "error" ? (
          <p className="mt-4 wrap-anywhere text-error">
            Your message could not be sent. Please try again
            {email ? (
              <>
                , or email me at{" "}
                <a href={`mailto:${email}`} className={inlineLinkClasses}>
                  {email}
                </a>
                .
              </>
            ) : (
              " later."
            )}
          </p>
        ) : null}
      </div>
    </form>
  );
}
