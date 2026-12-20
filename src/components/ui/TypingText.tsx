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
 * The typed phrase is bold `accent` with a soft underline, followed by a 2px
 * cursor that blinks while the whole phrase is shown.
 *
 * - **Words never jump.** The letters still to be typed are in the line,
 *   invisible, and the cursor takes no width, so a word is typed where it will
 *   stay: it never starts on one line and moves to the next, and never breaks
 *   in the middle for lack of room that the full phrase has.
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

  const line = (typed: string, rest = "", blinking = false) => (
    <>
      {prefix}{" "}
      <span className="font-bold text-accent">
        <span className="underline decoration-accent/40 decoration-2 underline-offset-[0.3em]">
          {typed}
        </span>
        {/* The word joiner keeps the typed and untyped letters one word. */}
        <span className="relative">
          {"\u2060"}
          <span
            className={`absolute top-1/2 left-0.5 h-[1.1em] w-0.5 -translate-y-1/2 rounded-full bg-accent ${blinking ? "animate-cursor-blink" : ""}`}
          />
        </span>
        <span className="invisible">{rest}</span>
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
          {line(
            current.slice(0, state.length),
            current.slice(state.length),
            holding,
          )}
        </span>
      </span>
    </p>
  );
}
