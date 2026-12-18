import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { SocialLinks } from "@/types";
import { GitHubIcon, LinkedInIcon, TelegramIcon, XIcon } from "./SocialIcons";

type SocialLinkListProps = Omit<ComponentPropsWithoutRef<"ul">, "children"> & {
  links: SocialLinks;
  /** `footer` is for the dark footer background; the default is for light sections. */
  tone?: "default" | "footer";
};

type Network = {
  key: keyof SocialLinks;
  /** The accessible name of the link, before "(opens in a new tab)". */
  name: string;
  icon: ReactNode;
};

/** The order the icons are shown in (docs/DESIGN.md, section 9). */
const networks: Network[] = [
  { key: "github", name: "GitHub", icon: <GitHubIcon /> },
  { key: "linkedin", name: "LinkedIn", icon: <LinkedInIcon /> },
  { key: "telegram", name: "Telegram", icon: <TelegramIcon /> },
  { key: "x", name: "X, formerly Twitter", icon: <XIcon /> },
];

/*
 * Each link is a 44px square target around a 24px glyph. On light sections
 * the glyph is `foreground` with `accent` on hover (the navbar link hover,
 * 150ms, none for visitors who prefer reduced motion). In the footer it is
 * `footer-text` with white on hover, because `accent` must never be used on
 * the footer (docs/DESIGN.md, section 3). The focus ring comes from the global
 * `:focus-visible` rule in `src/app/globals.css`, and the footer swaps it for
 * `footer-focus`.
 */
const baseLinkClasses =
  "inline-flex size-11 items-center justify-center rounded-button transition-colors duration-150 motion-reduce:transition-none";

const toneClasses = {
  default: "text-foreground hover:text-accent",
  footer: "text-footer-text hover:text-white",
};

/**
 * A row of social profile icons (docs/DESIGN.md, section 9). A network is
 * shown only when its URL has been provided, and nothing is rendered when none
 * has. The profiles are external, so each link opens in a new tab with
 * `rel="noopener noreferrer"`, and its accessible name says so.
 *
 * A `-ml-2.5` lines the first glyph up with the left edge of the text above.
 */
export function SocialLinkList({
  links,
  tone = "default",
  className,
  ...props
}: SocialLinkListProps) {
  const shown = networks.filter((network) => links[network.key]);

  if (shown.length === 0) {
    return null;
  }

  return (
    <ul
      aria-label="Social media"
      className={`-ml-2.5 flex flex-wrap gap-2${className ? ` ${className}` : ""}`}
      {...props}
    >
      {shown.map(({ key, name, icon }) => (
        <li key={key}>
          <a
            href={links[key] ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} (opens in a new tab)`}
            className={`${baseLinkClasses} ${toneClasses[tone]}`}
          >
            {icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
