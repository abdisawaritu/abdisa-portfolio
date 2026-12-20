/*
 * Which section of the page the visitor is looking at, so the navbar can mark
 * its link (docs/DESIGN.md, section 8). Only the arithmetic is here; the hook
 * that measures the page is `components/layout/useActiveSection.ts`.
 */

/** A section's id and the distance of its top from the top of the window. */
export type SectionTop = { id: string; top: number };

export type PageView = {
  /** How far the page is scrolled. */
  scrollY: number;
  viewportHeight: number;
  pageHeight: number;
  /** The space kept above a section that a link jumps to, for the header. */
  offset: number;
  /** The fragment of the address, without `#`. */
  hash: string;
};

/**
 * The current section, from the sections in page order. It is the last one that
 * starts above a line 35% down the window, which is never higher than the place
 * a link jumps to. At the end of the page the last sections cannot reach that
 * line, so it is the section of the address if its start is on screen, and
 * otherwise the last section. `null` when the page has none of them.
 */
export function findActiveSection(
  sections: SectionTop[],
  view: PageView,
): string | null {
  const last = sections.at(-1);
  if (!last) return null;

  const atEnd =
    view.scrollY > 0 &&
    view.scrollY + view.viewportHeight >= view.pageHeight - 2;
  if (atEnd) {
    const linked = sections.find((section) => section.id === view.hash);
    return linked && linked.top >= 0 ? linked.id : last.id;
  }

  const line = Math.max(view.offset + 1, view.viewportHeight * 0.35);
  let active = sections[0].id;
  for (const { id, top } of sections) {
    if (top <= line) active = id;
  }
  return active;
}
