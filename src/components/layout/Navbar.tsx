import Image from "next/image";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import type { SectionId } from "@/types";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

/*
 * The sticky site header (docs/DESIGN.md, section 8): 64px high including its
 * 1px `line` bottom border, with an opaque `background` (no transparency or
 * blur). `z-40` keeps it above the page, and the skip link (`z-50`) above it.
 * Anchor targets are not hidden under it because `globals.css` sets
 * `scroll-padding-top: 5rem`. It is a size container, so it can adapt when the
 * text is enlarged and its contents would not fit.
 */
const headerClasses =
  "@container sticky top-0 z-40 h-16 border-b border-line bg-background";

/*
 * The brand: the logo mark and the owner's name in the body size, weight 600,
 * `foreground`, as one link. The minimum sizes give a 44px touch target, also
 * when only the mark is shown.
 */
const brandClasses =
  "inline-flex min-h-11 min-w-[44px] items-center gap-[8px] font-semibold text-foreground";

/*
 * The logo mark from the owner's brand sheet, in two files: navy and blue for
 * the light theme, bright blue and white for the dark one. Both are 144 x 96px
 * (three times the largest size shown) and are served as they are. The size is
 * in px, so the mark does not grow with the text.
 */
const logoClasses = "h-[28px] w-[42px] shrink-0 md:h-[32px] md:w-[48px]";

/*
 * A section link: body size, weight 500, `foreground`, turning `accent` on
 * hover (the same hover as the secondary Button, 4.5:1 or better). The side
 * padding (8px, 12px from 1024px) and 44px minimum height give a 44px touch
 * target. The focus ring comes from the global `:focus-visible` rule.
 */
const linkClasses =
  "inline-flex min-h-11 items-center px-2 font-medium text-foreground transition-colors duration-150 hover:text-accent motion-reduce:transition-none lg:px-3";

/*
 * The links are plain anchors, not `next/link`. A router link to the URL the
 * visitor is already on does nothing, so a second click on the same section
 * link (after scrolling away) would not scroll. A plain anchor always does.
 * The hrefs start with `/`, so they also work from other routes, such as the
 * not-found page, which uses the same layout.
 */
function sectionHref(sectionId: SectionId): string {
  return `/#${sectionId}`;
}

/**
 * The site header: the brand on the left, linking to the Hero, and on the
 * right the section links in page order and the theme button. The links appear
 * when they fit (the `nav-fits:` variant in globals.css: from 800px at the
 * default text size). Otherwise the `MobileMenu` button takes their place and
 * opens the same links in a panel under the bar. It does not track the active
 * section (O3).
 *
 * When the bar is narrower than 20rem (only with enlarged text on a phone, or
 * a screen under 320px) the name is shown to screen readers only, and the logo
 * stands for it.
 */
export function Navbar() {
  const links = navigation.map((item) => ({
    label: item.label,
    href: sectionHref(item.sectionId),
  }));

  return (
    <header className={headerClasses}>
      <Container className="flex h-full items-center justify-between md:gap-2">
        <a href={sectionHref("hero")} className={brandClasses}>
          <Image
            src="/images/logo/mark-on-light.png"
            alt=""
            width={48}
            height={32}
            unoptimized
            loading="eager"
            className={`${logoClasses} dark:hidden`}
          />
          <Image
            src="/images/logo/mark-on-dark.png"
            alt=""
            width={48}
            height={32}
            unoptimized
            loading="eager"
            className={`${logoClasses} hidden dark:block`}
          />
          <span className="whitespace-nowrap @max-[20rem]:sr-only">
            {profile.name}
          </span>
        </a>
        <div className="flex items-center lg:gap-2">
          <nav aria-label="Main" className="hidden nav-fits:block">
            <ul className="flex items-center lg:gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClasses}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <MobileMenu links={links} />
        </div>
      </Container>
    </header>
  );
}
