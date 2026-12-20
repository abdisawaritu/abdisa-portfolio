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
 * Each link is a 44px target. On light sections it is a 24px glyph in
 * `foreground` with `accent` on hover (the navbar link hover, 150ms). In the
 * footer it is a 20px glyph in a round frame, which turns blue, glows and lifts
 * under the pointer; `accent` must never be used on the footer
 * (docs/DESIGN.md, section 3). Visitors who prefer reduced motion get the new
 * colors at once and no lift. The focus ring comes from the global
 * `:focus-visible` rule in `src/app/globals.css`, and the footer swaps it for
 * `footer-focus`.
 */
const baseLinkClasses =
  "inline-flex size-11 items-center justify-center motion-reduce:transition-none";

const toneClasses = {
  default:
    "rounded-button text-foreground transition-colors duration-150 hover:text-accent",
  footer:
    "rounded-full border border-footer-electric/30 text-footer-text transition duration-200 hover:border-footer-electric hover:text-footer-electric hover:shadow-[0_0_1rem] hover:shadow-footer-electric/40 motion-safe:hover:-translate-y-0.5 [&>svg]:size-5",
};

/*
 * On light sections the first glyph lines up with the left edge of the text
 * above. The footer's frames line up by their own edge.
 */
const listClasses = {
  default: "-ml-2.5 gap-2",
  footer: "gap-3",
};

/**
 * A row of social profile icons (docs/DESIGN.md, section 9). A network is
 * shown only when its URL has been provided, and nothing is rendered when none
 * has. The profiles are external, so each link opens in a new tab with
 * `rel="noopener noreferrer"`, and its accessible name says so.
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
      className={`flex flex-wrap ${listClasses[tone]}${className ? ` ${className}` : ""}`}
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
