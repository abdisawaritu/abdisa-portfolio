import type { Feature } from "@/types";
import { electricCardClasses, IconBadge } from "./ElectricParts";
import { FeatureIcon } from "./FeatureIcons";

/*
 * The highlight of the main specialization: a tint, a second ring around the
 * border and a soft glow that stays without the pointer.
 */
const primaryClasses =
  "from-electric/20 ring-1 ring-electric/70 shadow-[0_0.5rem_2rem] shadow-electric/20";

/* The label on the top edge of the highlighted card. */
const primaryLabelClasses =
  "absolute top-0 left-1/2 z-10 w-max max-w-[calc(100%-1rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric px-3 py-1 text-xs font-semibold tracking-wide text-on-accent uppercase";

/**
 * Something the owner can do: an icon, a title and a sentence, centered
 * (docs/DESIGN.md, sections 7 and 9). It reacts to the pointer like the other
 * blue cards, with a light that runs around its border. The list item around it
 * stays still, so the card cannot slip away from a pointer at its bottom edge.
 */
export function FeatureCard({ title, description, icon, isPrimary }: Feature) {
  return (
    <li className="group flex">
      <div
        className={`relative isolate flex flex-1 flex-col items-center border-beam bg-linear-to-b to-transparent px-6 py-8 text-center ${electricCardClasses} ${isPrimary ? primaryClasses : "from-electric/10"}`}
      >
        {/* A light in the top corner that shows under the pointer. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-radial-[at_100%_0%] from-electric/25 to-transparent to-65% opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
        />
        <IconBadge>
          <FeatureIcon
            name={icon}
            className="size-6 transition-transform duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6"
          />
        </IconBadge>
        {/* Narrow enough that every title takes two lines, so the descriptions
            of the cards in a row start at the same height. */}
        <h3 className="mt-5 max-w-[10em] text-h3 text-balance">
          {title}
        </h3>
        {isPrimary ? (
          <p className={primaryLabelClasses}>Primary specialization</p>
        ) : null}
        <p className="mt-3 text-balance text-muted">{description}</p>
      </div>
    </li>
  );
}
