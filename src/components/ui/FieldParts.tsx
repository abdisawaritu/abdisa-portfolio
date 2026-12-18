import type { ReactNode } from "react";

/*
 * Pieces shared by TextField and TextArea so the two stay identical
 * (docs/DESIGN.md, section 7). Nothing here holds state or submission logic.
 * The focus ring comes from the global `:focus-visible` rule in
 * `src/app/globals.css`.
 */

/*
 * The control itself: a `background` fill, a 1px border, 8px radius, 16px side
 * and 8px vertical padding, and a 44px minimum height (the same touch target
 * as Button). Typed text is `foreground` and the placeholder is `field`
 * (4.76:1 on white). The border is `field` (4.76:1 on white, 4.55:1 on the
 * `surface` background), or `error` while the field has an error.
 *
 * A read-only or disabled field (O13, proposed) is filled with `surface`
 * instead of `background`, so it looks inactive while its text stays readable.
 * A disabled field also gets `muted` text and a "not allowed" cursor.
 */
const controlClasses =
  "block min-h-11 w-full rounded-field border bg-background px-4 py-2 text-foreground placeholder:text-field read-only:bg-surface disabled:cursor-not-allowed disabled:text-muted";

export function fieldControlClasses(hasError: boolean): string {
  return `${controlClasses} ${hasError ? "border-error" : "border-field"}`;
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
  children: ReactNode;
};

/**
 * The label shown above a field: body size, weight 500, `foreground`, with an
 * 8px gap before the control. A required field also shows "(required)" in
 * `muted`. That text is hidden from screen readers because the native
 * `required` attribute on the control already announces it.
 */
export function FieldLabel({ htmlFor, required, children }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block font-medium text-foreground">
      {children}
      {required ? (
        <>
          {" "}
          <span aria-hidden="true" className="font-normal text-muted">
            (required)
          </span>
        </>
      ) : null}
    </label>
  );
}

type FieldErrorProps = {
  id: string;
  children: ReactNode;
};

/**
 * The error message under a field, in `error` text at the body size with an
 * 8px gap. The control points at it with `aria-describedby`.
 */
export function FieldError({ id, children }: FieldErrorProps) {
  return (
    <p id={id} className="mt-2 text-error">
      {children}
    </p>
  );
}
