import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import type { SectionId } from "@/types";
import { Container } from "./Container";
import { MobileMenu } from "./MobileMenu";

/*
 * The sticky site header (docs/DESIGN.md, section 8): 64px high including its
 * 1px `line` bottom border, with an opaque `background` (no transparency or
 * blur). `z-40` keeps it above the page, and the skip link (`z-50`) above it.
 * Anchor targets are not hidden under it because `globals.css` sets
 * `scroll-padding-top: 5rem`. It is a size container, so the inline links can
 * give way to the menu button when the text is enlarged and they would not fit.
 */
const headerClasses =
  "@container sticky top-0 z-40 h-16 border-b border-line bg-background";

/*
 * The brand: the owner's name in the body size, weight 600, `foreground`. The
 * minimum height gives a 44px touch target.
 */
const brandClasses =
  "inline-flex min-h-11 items-center font-semibold text-foreground";

/*
 * A section link: body size, weight 500, `foreground`, turning `accent` on
 * hover (the same hover as the secondary Button, 4.5:1 or better on white).
 * The 12px side padding and 44px minimum height give a 44px touch target. The
 * focus ring comes from the global `:focus-visible` rule.
 */
const linkClasses =
  "inline-flex min-h-11 items-center px-3 font-medium text-foreground transition-colors duration-150 hover:text-accent motion-reduce:transition-none";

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
 * The site header: the brand on the left, linking to the top of the page, and
 * the section links in page order on the right. The links appear from the
 * 768px `md` breakpoint up, when the bar is also at least 44rem wide (704px at
 * the default text size, so only an enlarged text size changes anything).
 * Otherwise the `MobileMenu` button takes their place and opens the same links
 * in a panel under the bar. It does not track the active section (O3).
 *
 * The `-mr-3` on the list cancels the last link's 12px side padding, so its
 * text lines up with the right edge of the page content.
 */
export function Navbar() {
  const links = navigation.map((item) => ({
    label: item.label,
    href: sectionHref(item.sectionId),
  }));

  return (
    <header className={headerClasses}>
      <Container className="flex h-full items-center justify-between">
        <a href={sectionHref("hero")} className={brandClasses}>
          {profile.name}
        </a>
        <nav aria-label="Main" className="hidden md:@min-[44rem]:block">
          <ul className="-mr-3 flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClasses}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu links={links} />
      </Container>
    </header>
  );
}
