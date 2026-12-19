/*
 * Validation for the contact form (docs/DESIGN.md, section 9, task T27). It is
 * plain TypeScript with no dependencies, so the same rules run in the form and
 * can be reused anywhere. The messages are proposed wording. They say what to
 * do, in plain words, and each one is shown under its own field.
 */

export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactFormField = keyof ContactFormValues;

/** An error message for each field that has one. A valid field has no entry. */
export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

/*
 * Where the form is sent (docs/DESIGN.md, O1): the owner's Formspree form
 * endpoint, from NEXT_PUBLIC_FORMSPREE_ENDPOINT. An endpoint URL is public by
 * design (the browser has to call it), so the NEXT_PUBLIC_ prefix is correct,
 * but it is kept out of the code and out of Git: it lives in the ignored
 * `.env.local` file and in the Vercel project settings. Next.js writes the
 * value into the server and browser code at build time, so it must be set
 * before `next build`. `null` means it is not set, and then the Contact section
 * leaves the form out, because a form that cannot send only loses messages.
 */
export const contactEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || null;

/** The order of the fields on the page, used to find the first one to fix. */
export const contactFormFields: readonly ContactFormField[] = [
  "name",
  "email",
  "message",
];

/*
 * Upper limits, in characters. They stop a pasted wall of text, not normal
 * use. 254 is the longest valid email address.
 */
const maxLength: Record<ContactFormField, number> = {
  name: 100,
  email: 254,
  message: 5000,
};

/*
 * A deliberately simple email check: something, an "@", something, a ".",
 * something, and no spaces. A stricter pattern rejects real addresses, and the
 * delivery service checks the address again.
 */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The error for one field, or `undefined` when its value is acceptable. */
export function validateContactField(
  field: ContactFormField,
  rawValue: string,
): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name":
      if (value === "") return "Enter your name.";
      if (value.length > maxLength.name) {
        return "Use 100 characters or fewer for your name.";
      }
      return undefined;
    case "email":
      if (value === "") return "Enter your email address.";
      if (value.length > maxLength.email || !emailPattern.test(value)) {
        return "Enter a valid email address, such as name@example.com.";
      }
      return undefined;
    case "message":
      if (value === "") return "Enter a message.";
      if (value.length > maxLength.message) {
        return "Use 5,000 characters or fewer for your message.";
      }
      return undefined;
  }
}

/** The errors for every field. An empty object means the form can be sent. */
export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  for (const field of contactFormFields) {
    const error = validateContactField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
