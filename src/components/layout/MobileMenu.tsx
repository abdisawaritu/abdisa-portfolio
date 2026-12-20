"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { NavLink } from "@/types";
import { Container } from "./Container";
import { useActiveSection } from "./useActiveSection";

type MobileMenuProps = {
  links: NavLink[];
};

/*
 * The menu button (docs/DESIGN.md, section 8): a hamburger icon that turns
 * into an X while the menu is open, plus the visible word "Menu", which is
 * also the button's accessible name. It uses the navbar link style (weight
 * 500, `foreground`, `accent` on hover) with 12px of side padding and a 44px
 * minimum height. The negative right margin cancels the right padding so the
 * button lines up with the right edge of the page content, like the desktop
 * links. The spacing and icon are in px, so that at a doubled text size the
 * button still fits beside the name on a 320px screen. The focus ring comes
 * from the global `:focus-visible` rule.
 */
const buttonClasses =
  "-mr-[12px] -scroll-mt-20 inline-flex min-h-11 items-center gap-[8px] px-[12px] font-medium text-foreground transition-colors duration-150 hover:text-accent motion-reduce:transition-none";

/*
 * The open panel is a full-width drop-down just below the 64px bar. It sits on
 * top of the page instead of pushing it down. It has an opaque `background`
 * and `line` borders at the top and bottom. The bar is the nearest positioned
 * ancestor, so `top-full` places the panel under it. On a short screen the
 * panel scrolls instead of running off the bottom, and `scroll-py-2` makes the
 * browser leave 8px around a link it scrolls into view, so the 2px focus ring
 * (plus its 2px offset) is not cut off at the edge.
 */
const panelClasses =
  "absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] scroll-py-2 overflow-y-auto border-y border-line bg-background";

/*
 * A link in the panel: the navbar link style on its own 44px row, `accent` and
 * underlined for the section in view.
 */
const linkClasses =
  "flex min-h-11 items-center font-medium text-foreground decoration-2 underline-offset-8 transition-colors duration-150 hover:text-accent motion-reduce:transition-none aria-[current=location]:text-accent aria-[current=location]:underline";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      className="h-[24px] w-[24px] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );
}

/**
 * The navigation for when the section links do not fit in the bar (below 800px
 * at the default text size, see `nav-fits:` in globals.css): a disclosure
 * button that shows and hides the list of section links (docs/DESIGN.md,
 * section 8).
 *
 * - The button has the accessible name "Menu", `aria-expanded` and
 *   `aria-controls` (the id of the panel).
 * - While the menu is closed the panel is `hidden`, so its links cannot be
 *   reached by keyboard or screen reader.
 * - Escape closes the menu and returns focus to the button.
 * - Selecting a link in the bar closes the menu. That includes the section
 *   links and the brand. Focus is not moved, so the browser continues from the
 *   section that was jumped to.
 * - Pressing outside the header, or moving the focus outside it (for example
 *   with Tab after the last link), closes the menu, so it never covers the part
 *   of the page the visitor is using. Focus stays where it went.
 *
 * The link of the section in view is marked, as in the navbar.
 *
 * It renders nothing visible when the navbar shows the links inline. No
 * third-party library is used.
 */
export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const active = useActiveSection(links.map((link) => link.sectionId));
  const buttonRef = useRef<HTMLButtonElement>(null);

  // While the menu is open: Escape closes it from anywhere on the page and puts
  // focus back on the button, selecting any link in the bar (a section link or
  // the brand) closes it, and so does pressing or focusing anything outside the
  // header.
  useEffect(() => {
    if (!open) return;

    const header = buttonRef.current?.closest("header");

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    function handleClick(event: MouseEvent) {
      const link =
        event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (link && header?.contains(link)) {
        setOpen(false);
      }
    }

    function closeIfOutside(event: Event) {
      if (event.target instanceof Node && !header?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClick);
    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
    };
  }, [open]);

  return (
    <nav aria-label="Main" className="nav-fits:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className={`${buttonClasses} noscript:hidden`}
      >
        <MenuIcon open={open} />
        Menu
      </button>
      {/* Without JavaScript the button cannot work, so this link leads to the
          same section links in the footer instead. */}
      <noscript>
        <a href="#footer-nav" className={buttonClasses}>
          <MenuIcon open={false} />
          Menu
        </a>
      </noscript>
      <div id={panelId} hidden={!open} className={panelClasses}>
        <Container>
          <ul className="py-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={
                    active === link.sectionId ? "location" : undefined
                  }
                  className={linkClasses}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </nav>
  );
}
