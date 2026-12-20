"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/Button";
import { ContactIcon, type ContactIconName } from "@/components/ui/ContactIcons";
import { SelectField } from "@/components/ui/SelectField";
import { TextArea } from "@/components/ui/TextArea";
import { TextField } from "@/components/ui/TextField";
import {
  contactEndpoint,
  contactFormFields,
  validateContactField,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
} from "@/lib/contactForm";
import type { Pending } from "@/types";

/*
 * Formspree's own name for a spam-trap field: a hidden input a person never
 * sees or fills in, but a bot often does. Formspree ignores a submission that
 * has a value in it, and this form does the same without calling the service.
 */
const honeypotName = "_gotcha";

/* A request that takes longer than this counts as a failure. */
const requestTimeoutMs = 15_000;

const emptyValues: ContactFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

type Status = "idle" | "sending" | "success" | "error";

/*
 * Sends the message. It resolves to `true` only when the service accepted it.
 * Formspree uses the `email` field as the reply address and the `subject` field
 * as the subject of the notification it sends.
 */
async function sendMessage(
  endpoint: string,
  values: ContactFormValues,
): Promise<boolean> {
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

/* The icons of the button, left out where the form is too narrow for them. */
const buttonIconClasses = "hidden size-5 @min-[14rem]:block";

/* The box of a result message under the button. */
const noticeClasses = "mt-4 flex gap-3 rounded-field border p-4 wrap-anywhere";

function Notice({
  icon,
  className,
  children,
}: {
  icon: ContactIconName;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${noticeClasses} ${className}`}>
      <ContactIcon name={icon} className="mt-1 size-5" />
      <p className="min-w-0">{children}</p>
    </div>
  );
}

type ContactFormProps = {
  /** Offered as a fallback in the failure message. Omitted when there is none. */
  email: Pending<string>;
  /** The choices of the "Subject" field. */
  subjects: readonly string[];
};

/* The inline link in a result message: underlined, in the message's color. */
const inlineLinkClasses = "font-medium underline underline-offset-4";

/**
 * The contact form (docs/DESIGN.md, section 9): first and last name, email,
 * subject and message, all required, sent with `fetch` to the Formspree
 * endpoint. It never opens the visitor's email app by itself: without an
 * endpoint, sending fails like any other failure. Nothing is stored on this
 * site.
 *
 * The form checks every field when it is submitted and does not continue while
 * any field has an error. It shows each error under its field and moves focus
 * to the first one. An error is re-checked as the visitor edits that field, and
 * goes away once the value is valid. While sending, the button reads
 * "Sending…" and is `aria-disabled` (not `disabled`, so keyboard focus stays on
 * it) and the fields cannot be edited. A second press is ignored, however soon
 * it comes. When the
 * service accepts the message the fields are cleared and a success message is
 * announced. When sending fails the visitor's text stays in the fields and a
 * failure message is announced with an email link as the other way to get in
 * touch.
 *
 * Announcements: the messages sit in live regions that are always in the page
 * (`role="status"` and `role="alert"`), so a change in them is announced. The
 * form has `noValidate` because the messages above replace the browser's own
 * pop-ups, which differ by browser; the `required` and `type="email"`
 * attributes are kept for what they tell assistive technology and which
 * keyboard a phone shows.
 */
export function ContactForm({ email, subjects }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(emptyValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const isSending = status === "sending";
  // Set as soon as a message is on its way, without waiting for a new render,
  // so two presses in a row cannot both send it.
  const inFlight = useRef(false);

  /* The value, error and change handler of one field. */
  function fieldProps(field: ContactFormField) {
    return {
      name: field,
      value: values[field],
      error: errors[field],
      required: true,
      onChange: (
        event: ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => handleChange(field, event.target.value),
    };
  }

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
    if (status !== "idle" && status !== "sending") {
      setStatus("idle");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) {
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

    inFlight.current = true;
    setStatus("sending");
    const sent = contactEndpoint
      ? await sendMessage(contactEndpoint, values)
      : false;
    inFlight.current = false;
    if (sent) {
      setValues(emptyValues);
    }
    setStatus(sent ? "success" : "error");
  }

  const emailLink = email ? (
    <a href={`mailto:${email}`} className={inlineLinkClasses}>
      {email}
    </a>
  ) : null;

  // `method` and `action` only matter before this component's JavaScript has
  // loaded: without them a very quick submit would be a GET that puts the
  // message in the address bar. With them it is a normal POST.
  return (
    <form
      aria-label="Send me a message"
      aria-busy={isSending}
      method="post"
      action={contactEndpoint ?? undefined}
      noValidate
      onSubmit={handleSubmit}
      className="@container mt-6"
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
      <div className="grid grid-cols-1 items-start gap-5 @min-[22rem]:grid-cols-2">
        <TextField
          {...fieldProps("firstName")}
          label="First Name"
          icon={<ContactIcon name="user" className="size-4" />}
          autoComplete="given-name"
          placeholder="Your first name"
          readOnly={isSending}
        />
        <TextField
          {...fieldProps("lastName")}
          label="Last Name"
          icon={<ContactIcon name="user" className="size-4" />}
          autoComplete="family-name"
          placeholder="Your last name"
          readOnly={isSending}
        />
        <TextField
          {...fieldProps("email")}
          label="Email Address"
          icon={<ContactIcon name="mail" className="size-4" />}
          type="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="name@example.com"
          readOnly={isSending}
          className="@min-[22rem]:col-span-2"
        />
        <div className="@min-[22rem]:col-span-2">
          <SelectField
            {...fieldProps("subject")}
            label="Subject"
            icon={<ContactIcon name="list" className="size-4" />}
            placeholder="Select a subject"
            options={subjects}
            disabled={isSending}
          />
        </div>
        <TextArea
          {...fieldProps("message")}
          label="Message"
          icon={<ContactIcon name="message" className="size-4" />}
          placeholder="Write your message here..."
          rows={6}
          readOnly={isSending}
          className="@min-[22rem]:col-span-2"
        />
      </div>

      <div className="mt-6 text-center">
        <Button
          type="submit"
          variant="contact"
          className="group/send w-full flex-wrap gap-2 max-sm:px-3 shadow-[0_0.5rem_1.5rem] shadow-contact-fill/30 sm:w-auto sm:min-w-60"
          aria-disabled={isSending || undefined}
        >
          {isSending ? (
            <>
              <ContactIcon
                name="spinner"
                className="size-5 motion-safe:animate-spin"
              />
              Sending…
            </>
          ) : (
            <>
              <ContactIcon name="send" className={buttonIconClasses} />
              Send Message
              <ContactIcon
                name="arrow"
                className={`${buttonIconClasses} transition-transform duration-200 motion-safe:group-hover/send:translate-x-1`}
              />
            </>
          )}
        </Button>
      </div>

      <div role="status">
        {isSending ? <p className="sr-only">Sending your message…</p> : null}
        {status === "success" ? (
          <Notice
            icon="check"
            className="border-success/40 bg-success/10 text-success"
          >
            Thank you. Your message was sent.
          </Notice>
        ) : null}
      </div>
      <div role="alert">
        {status === "error" ? (
          <Notice icon="alert" className="border-error/40 bg-error/10 text-error">
            Your message could not be sent. Please try again
            {emailLink ? <>, or email me at {emailLink}.</> : " later."}
          </Notice>
        ) : null}
      </div>
    </form>
  );
}
