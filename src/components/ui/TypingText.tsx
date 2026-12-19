"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { nextTypingStep, typingStart } from "@/lib/typing";

type TypingTextProps = {
  /** Written before every phrase, for example "I'm a". */
  prefix: string;
  /** The phrases, in the order they are typed. Not empty. */
  phrases: readonly string[];
  /** The text style of the line (size, weight and color). */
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

const listFormat = new Intl.ListFormat("en", { type: "conjunction" });

/**
 * A line that types its phrases one after another, as on the previous
 * portfolio (docs/DESIGN.md, section 9; the timing is in `src/lib/typing.ts`).
 * The typed phrase is `accent` with a 2px line under it, followed by a cursor
 * that blinks while the whole phrase is shown.
 *
 * - **Stable size.** Invisible copies of every full line sit in the same grid
 *   cell, so the line keeps the height of the longest one and nothing below it
 *   moves while typing.
 * - **Screen readers.** The animation is hidden from assistive technology,
 *   which reads one still sentence with all the phrases instead.
 * - **Reduced motion and no JavaScript.** Nothing is animated and that sentence
 *   is shown. This is done in CSS, so there is no flash, and the timer also
 *   stays off.
 * - **No pause button**, at the owner's request (2026-12-19). The animation
 *   runs for more than 5 seconds, so WCAG 2.2.2 is met only for visitors who
 *   ask their system for reduced motion (docs/DESIGN.md, section 10).
 */
export function TypingText({ prefix, phrases, className }: TypingTextProps) {
  const [state, setState] = useState(typingStart);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  useEffect(() => {
    if (reducedMotion) {
      return;
    }
    const step = nextTypingStep(phrases, state);
    const timer = window.setTimeout(() => setState(step.state), step.delay);
    return () => window.clearTimeout(timer);
  }, [phrases, state, reducedMotion]);

  const current = phrases[state.phrase];
  const holding = !state.deleting && state.length === current.length;

  const line = (text: string, blinking = false) => (
    <>
      {prefix}{" "}
      <span className="border-b-2 border-accent text-accent">
        {text}
        <span className={blinking ? "animate-cursor-blink" : undefined}>|</span>
      </span>
    </>
  );

  return (
    // `wrap-anywhere` keeps a long word inside the screen at a very large text
    // size.
    <p className={`wrap-anywhere ${className ?? ""}`}>
      <span className="sr-only motion-reduce:not-sr-only noscript:not-sr-only">
        {prefix} {listFormat.format(phrases)}
      </span>
      <span
        aria-hidden="true"
        className="grid motion-reduce:hidden noscript:hidden"
      >
        {phrases.map((phrase) => (
          <span key={phrase} className="invisible col-start-1 row-start-1">
            {line(phrase)}
          </span>
        ))}
        <span className="col-start-1 row-start-1">
          {line(current.slice(0, state.length), holding)}
        </span>
      </span>
    </p>
  );
}
