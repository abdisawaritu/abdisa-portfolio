import type { ReactNode } from "react";
import type { Stat, StatIcon } from "@/types";
import { electricCardClasses, IconBadge } from "./ElectricParts";
import { GitHubIcon } from "./SocialIcons";

/** A 24px glyph in the text color, the size of `GitHubIcon`. */
function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="size-6"
    >
      {children}
    </svg>
  );
}

const icons: Record<StatIcon, ReactNode> = {
  code: (
    <Glyph>
      <path
        d="m7.5 7-5 5 5 5M16.5 7l5 5-5 5M13.75 4.5l-3.5 15"
        fill="none"
        strokeWidth="2.25"
      />
    </Glyph>
  ),
  graduation: (
    <Glyph>
      <path d="M12 4.5 1.5 9.25 12 14l10.5-4.75Z" />
      <path d="M6.5 13.5v3c0 1.1 2.5 2.25 5.5 2.25s5.5-1.15 5.5-2.25v-3L12 16Z" />
      <path d="M21.5 10v5.5" strokeWidth="1.5" />
    </Glyph>
  ),
  star: (
    <Glyph>
      <path d="m12 3 2.65 5.85 6.35.7-4.75 4.3 1.3 6.3L12 16.95l-5.55 3.2 1.3-6.3L3 9.55l6.35-.7Z" />
    </Glyph>
  ),
  github: <GitHubIcon />,
};

/**
 * A number with its icon and label, for example "5+ Projects Completed"
 * (docs/DESIGN.md, section 7). It is a list item, so it belongs in a list. The
 * icon is decorative: the label says the same. The card reacts to the pointer
 * like the cards of the Skills section.
 */
export function StatCard({ value, label, icon }: Stat) {
  return (
    <li className="group">
      <div
        className={`flex h-full flex-col items-center px-2 py-5 text-center ${electricCardClasses}`}
      >
        <IconBadge>{icons[icon]}</IconBadge>
        <span className="mt-3 text-h2">{value}</span>{" "}
        <span className="mt-1 text-sm text-muted">{label}</span>
      </div>
    </li>
  );
}
