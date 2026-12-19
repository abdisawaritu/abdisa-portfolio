"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type RotatingTextProps = {
  /** The phrases, in the order they are shown. */
  phrases: readonly string[];
  /** How long each phrase stays, in milliseconds. */
  intervalMs?: number;
  /** The text style of the phrases (size, weight and color). */
  className?: string;
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
// The server cannot know the preference. The page is first drawn for visitors
// who allow motion, and the CSS `motion-reduce:` classes below correct it
// before the first paint for visitors who do not.
const getServerReducedMotion = () => false;

/**
 * Phrases that take turns on one line (docs/DESIGN.md, section 9): each stays
 * for `intervalMs` and changes with a 500ms fade of opacity, with no movement.
 *
 * - **Stable size.** All phrases sit in the same grid cell, so the line is as
 *   tall as the longest phrase and nothing below it shifts.
 * - **Screen readers.** The animated display is hidden from assistive
 *   technology. A visually hidden list holds all phrases, so they are read
 *   once and a change is never announced.
 * - **Pause.** A button pauses and resumes the rotation (WCAG 2.2.2, text that
 *   changes by itself for more than 5 seconds needs one).
 * - **Reduced motion.** The text never rotates, the pause button is hidden and
 *   all phrases are shown stacked on separate lines, without a transition.
 *   This is done in CSS, so there is no flash, and the timer also stays off.
 */
export function RotatingText({
  phrases,
  intervalMs = 3500,
  className,
}: RotatingTextProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const rotates = phrases.length > 1;

  useEffect(() => {
    if (!rotates || paused || reducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [rotates, paused, reducedMotion, phrases.length, intervalMs]);

  return (
    <div className="flex items-center gap-[8px]">
      {/* `min-w-0` and the breaks keep a long word inside the screen at a very
          large text size, next to the pause button. */}
      <div
        aria-hidden="true"
        className={`grid min-w-0 hyphens-auto wrap-anywhere ${className ?? ""}`}
      >
        {phrases.map((phrase, index) => (
          <span
            key={phrase}
            className={`col-start-1 row-start-1 transition-opacity duration-500 ease-in-out motion-reduce:row-start-auto motion-reduce:opacity-100 motion-reduce:transition-none ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            {phrase}
          </span>
        ))}
      </div>
      <ul className="sr-only">
        {phrases.map((phrase) => (
          <li key={phrase}>{phrase}</li>
        ))}
      </ul>
      {rotates ? (
        // 44px target, in px so it takes no extra width from the phrases at a
        // large text size. The negative margin keeps the button from making
        // the line taller, so the approved gaps around the line stay exact.
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Play rotating text" : "Pause rotating text"}
          className="-my-[10px] inline-flex size-[44px] shrink-0 items-center justify-center rounded-button text-muted transition-colors duration-150 hover:text-accent motion-reduce:hidden motion-reduce:transition-none"
        >
          <svg
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            className="size-[20px]"
          >
            {paused ? (
              <path d="M4 2.5v11a.5.5 0 0 0 .77.42l8.5-5.5a.5.5 0 0 0 0-.84l-8.5-5.5A.5.5 0 0 0 4 2.5Z" />
            ) : (
              <>
                <rect x="3" y="2" width="4" height="12" rx="1" />
                <rect x="9" y="2" width="4" height="12" rx="1" />
              </>
            )}
          </svg>
        </button>
      ) : null}
    </div>
  );
}
