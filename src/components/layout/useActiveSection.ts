import { useSyncExternalStore } from "react";
import { findActiveSection } from "@/lib/activeSection";

/*
 * Calls `onChange` once per frame while the page is scrolled or resized, when
 * its height changes (a picture or a font arrives) and when the fragment of the
 * address changes.
 */
function subscribe(onChange: () => void) {
  let frame = 0;
  const schedule = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      onChange();
    });
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  const observer = new ResizeObserver(schedule);
  observer.observe(document.body);

  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", schedule);
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}

/* The server does not know where the visitor is. */
const getServerSnapshot = () => null;

/**
 * The id of the section in view, out of `ids` in page order, or `null` where
 * none of them is on the page (the not-found page, or before the page runs).
 */
export function useActiveSection(ids: string[]): string | null {
  return useSyncExternalStore(
    subscribe,
    () => {
      const sections = ids.flatMap((id) => {
        const element = document.getElementById(id);
        return element
          ? [{ id, top: element.getBoundingClientRect().top }]
          : [];
      });
      const root = document.documentElement;
      return findActiveSection(sections, {
        scrollY: window.scrollY,
        viewportHeight: window.innerHeight,
        pageHeight: root.scrollHeight,
        offset: parseFloat(getComputedStyle(root).scrollPaddingTop) || 0,
        hash: window.location.hash.slice(1),
      });
    },
    getServerSnapshot,
  );
}
