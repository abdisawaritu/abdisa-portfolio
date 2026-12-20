import type { ReactNode } from "react";
import { ContactIcon } from "./ContactIcons";

/*
 * Pieces shared by TextField, TextArea and SelectField so they stay identical
 * (docs/DESIGN.md, section 7). Nothing here holds state or submission logic.
 */

/*
 * The control itself: a `background` fill, a 1px border, 8px radius, 16px side
 * and 8px vertical padding, and a 48px minimum height. Typed text is
 * `foreground` and the placeholder is `field` (4.76:1 on white). The border is
 * `field` (4.76:1 on white, 4.55:1 on `surface`), or `error` while the field
 * has an error. With focus the border turns `accent` and glows, inside the
 * global outline, which sits against the border (no offset). `accent` is red
 * in the Contact section.
 *
 * A read-only or disabled field (O13, proposed) is filled with `surface`
 * instead of `background`, so it looks inactive while its text stays readable.
 * The read-only fill is added by the text fields themselves, because CSS also
 * counts every `<select>` as read-only. A disabled field gets `muted` text and
 * a "not allowed" cursor.
 */
const controlClasses =
  "block min-h-12 w-full rounded-field border bg-background px-4 py-2 text-foreground transition-[border-color,box-shadow] duration-200 placeholder:text-field focus:border-accent focus:shadow-[0_0_0.75rem] focus:shadow-accent/30 focus-visible:outline-offset-0 disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted motion-reduce:transition-none";

export function fieldControlClasses(hasError: boolean): string {
  return `${controlClasses} ${hasError ? "border-error" : "border-field hover:border-accent"}`;
}

/** Joins element ids for `aria-describedby`, skipping empty values. */
export function joinIds(
  ...ids: Array<string | undefined>
): string | undefined {
  const joined = ids.filter(Boolean).join(" ");
  return joined === "" ? undefined : joined;
}

type FieldLabelProps = {
  htmlFor: string;
  required?: boolean;
  /** A small decorative icon before the text. */
  icon?: ReactNode;
  children: ReactNode;
};

/**
 * The label shown above a field: body size, weight 500, `foreground`, with an
 * 8px gap before the control. A required field also shows a red asterisk. It is
 * hidden from screen readers because the native `required` attribute on the
 * control already announces it.
 */
export function FieldLabel({
  htmlFor,
  required,
  icon,
  children,
}: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 flex items-center gap-2 font-medium text-foreground"
    >
      {icon}
      <span>
        {children}
        {required ? (
          <span aria-hidden="true" className="text-error">
            {" *"}
          </span>
        ) : null}
      </span>
    </label>
  );
}

type FieldErrorProps = {
  id: string;
  children: ReactNode;
};

/**
 * The error message under a field, in `error` text with a warning icon and an
 * 8px gap. The control points at it with `aria-describedby`.
 */
export function FieldError({ id, children }: FieldErrorProps) {
  return (
    <p id={id} className="mt-2 flex gap-2 text-sm text-error">
      <ContactIcon name="alert" className="mt-0.5 size-4" />
      <span>{children}</span>
    </p>
  );
}
