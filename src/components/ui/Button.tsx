import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary";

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
 */
const baseClasses =
  "inline-flex min-h-11 items-center justify-center rounded-button border px-6 py-2 text-center font-medium transition-colors duration-150 motion-reduce:transition-none";

const variantClasses: Record<ButtonVariant, string> = {
  // White text on accent; hover and pressed use the darker blues.
  primary:
    "border-transparent bg-accent text-white hover:bg-accent-hover active:bg-accent-pressed",
  // Dark text with a 4.5:1 `field` border; hover and pressed turn the text and
  // border blue.
  secondary:
    "border-field text-foreground hover:border-accent hover:text-accent active:border-accent-pressed active:text-accent-pressed",
};

/**
 * A primary or secondary button. It renders a link (`<a>`) when `href` is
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
