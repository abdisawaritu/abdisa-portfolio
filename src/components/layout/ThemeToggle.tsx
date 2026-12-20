"use client";

import { useLayoutEffect } from "react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

/*
 * An icon button with a 44px target, in the navbar link colors. The sizes are
 * in px, like the Menu button, so the header still fits at a large text size.
 * When the section links show it is the last item, and the negative margin
 * lines its icon up with the right edge of the page content. Without
 * JavaScript it cannot work, so it is hidden and the page follows the system's
 * preference.
 */
const buttonClasses =
  "-scroll-mt-20 inline-flex size-[44px] shrink-0 items-center justify-center rounded-button text-foreground transition-colors duration-150 hover:text-accent motion-reduce:transition-none nav-fits:-mr-[12px] noscript:hidden";

const iconProps = {
  "aria-hidden": true,
  focusable: false,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The theme on screen: the visitor's choice, or else the system's. */
function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * The navbar's Light and Dark theme button. It shows a moon in the light theme
 * and a sun in the dark one, and its name says what a press will do. Both are
 * switched in CSS (the `dark:` variant), so they are right from the first
 * paint and follow the system without any state here.
 */
export function ThemeToggle() {
  // In development React can remount the page and drop the attribute that the
  // script in <head> set on <html>, so put the saved theme back before paint
  // (see the Next.js guide "preventing flash before hydration"). In production
  // this changes nothing.
  useLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        document.documentElement.dataset.theme = saved;
      }
    } catch {
      // Storage is blocked: there is no saved theme to put back.
    }
  }, []);

  function toggle() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
  }

  return (
    <button type="button" onClick={toggle} className={buttonClasses}>
      <svg {...iconProps} className="size-[20px] dark:hidden">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <svg {...iconProps} className="hidden size-[20px] dark:block">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:block">Switch to light theme</span>
    </button>
  );
}
