/*
 * The skip-to-content link (docs/DESIGN.md, section 10): the first focus stop
 * on every page. It sits just above the top edge of the viewport, so it is
 * out of sight but still reachable by keyboard and screen reader. When it
 * receives focus it moves 16px into view at the top left, styled like the
 * primary Button (`on-accent` text on `accent`, 8px radius, 44px minimum
 * height). `z-50` keeps it above the sticky navbar. There is no animation, so
 * nothing needs a reduced-motion rule. The focus ring comes from the global
 * `:focus-visible` rule in `src/app/globals.css`.
 */
const skipLinkClasses =
  "fixed left-4 top-0 z-50 inline-flex min-h-11 -translate-y-[calc(100%+4px)] items-center rounded-button bg-accent px-6 py-2 font-medium text-on-accent focus:translate-y-4";

/** A link that jumps past the navigation to the `<main id="main">` content. */
export function SkipLink() {
  return (
    <a href="#main" className={skipLinkClasses}>
      Skip to main content
    </a>
  );
}
