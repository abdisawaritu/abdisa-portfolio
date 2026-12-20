import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary" | "contact";

type ButtonAsLink = ComponentPropsWithoutRef<"a"> & {
  variant?: ButtonVariant;
  href: string;
};

type ButtonAsButton = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  href?: undefined;
};

type ButtonProps = ButtonAsLink | ButtonAsButton;

/*
 * Shared by both variants (docs/DESIGN.md, section 7): 8px radius, 44px
 * minimum height, 24px side padding, 500 weight, a 1px border (transparent
 * for the primary variant, so both variants have the same size), and a color
 * transition of 150ms. The focus ring comes from the global `:focus-visible`
 * rule in `src/app/globals.css`.
 *
 * A disabled button (O13, proposed) is one that has the `disabled` attribute
 * or `aria-disabled="true"` (the `inactive` variant in `globals.css` matches
 * both). It gets a "not allowed" cursor and a muted look, and the hover and
 * pressed colors below do not apply to it. `aria-disabled` is what a button
 * should use while it is busy, because a `disabled` button loses keyboard
 * focus.
 */
const baseClasses =
  "inline-flex min-h-11 items-center justify-center rounded-button border px-6 py-2 text-center font-medium transition-colors duration-150 motion-reduce:transition-none inactive:cursor-not-allowed";

const variantClasses: Record<ButtonVariant, string> = {
  // `on-accent` text on accent; hover and pressed use the other accent shades.
  // Disabled: the same text on `field` (4.76:1 or better), so it still reads
  // clearly.
  primary:
    "border-transparent bg-accent text-on-accent not-inactive:hover:bg-accent-hover not-inactive:active:bg-accent-pressed inactive:bg-field",
  // `foreground` text with a 4.5:1 `field` border; hover and pressed turn the
  // text and border blue. Disabled: `field` text (4.76:1 or better) and a
  // `line` border.
  secondary:
    "border-field text-foreground not-inactive:hover:border-accent not-inactive:hover:text-accent not-inactive:active:border-accent-pressed not-inactive:active:text-accent-pressed inactive:border-line inactive:text-field",
  // The Contact section's red button: white text on red in both themes, and a
  // darker red while it is busy.
  contact:
    "border-transparent bg-contact-fill text-white not-inactive:hover:bg-contact-fill-hover not-inactive:active:bg-contact-fill-busy inactive:bg-contact-fill-busy",
};

/**
 * A primary, secondary or contact button. It renders a link (`<a>`) when `href` is
 * given and a `<button>` otherwise. A `<button>` defaults to `type="button"`
 * so it never submits a form by accident.
 */
export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]}${
    className ? ` ${className}` : ""
  }`;

  if (props.href !== undefined) {
    return <a className={classes} {...props} />;
  }

  return <button type="button" className={classes} {...props} />;
}
