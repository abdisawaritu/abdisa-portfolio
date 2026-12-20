"use client";

import type { NavLink } from "@/types";
import { useActiveSection } from "./useActiveSection";

/*
 * A section link: body size, weight 500, `foreground`, turning `accent` on
 * hover (the same hover as the secondary Button, 4.5:1 or better). The side
 * padding (8px, 12px from 1024px) and 44px minimum height give a 44px touch
 * target. The link of the section in view is `accent` and underlined, so it is
 * not told apart by color alone. The focus ring comes from the global
 * `:focus-visible` rule.
 */
const linkClasses =
  "-scroll-mt-20 inline-flex min-h-11 items-center px-2 font-medium text-foreground decoration-2 underline-offset-8 transition-colors duration-150 hover:text-accent motion-reduce:transition-none aria-[current=location]:text-accent aria-[current=location]:underline lg:px-3";

/** The section links of the navbar, with the one in view marked. */
export function NavLinks({ links }: { links: NavLink[] }) {
  const active = useActiveSection(links.map((link) => link.sectionId));

  return (
    <ul className="flex items-center lg:gap-1">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            aria-current={active === link.sectionId ? "location" : undefined}
            className={linkClasses}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
