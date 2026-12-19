/*
 * The typed roles in the Hero, with the timing of the previous portfolio,
 * which used Typed.js with these values as `typeSpeed`, `backSpeed` and
 * `backDelay` (milliseconds). As Typed.js does, each character takes its time
 * plus up to half as much again, chosen at random, so the typing looks human.
 */
const TYPE_MS = 100;
const DELETE_MS = 50;
const HOLD_MS = 2000;

/** Which phrase is on screen, how many of its characters, and which way. */
export type TypingState = {
  phrase: number;
  length: number;
  deleting: boolean;
};

export const typingStart: TypingState = {
  phrase: 0,
  length: 0,
  deleting: false,
};

export type TypingStep = {
  /** What is shown next. */
  state: TypingState;
  /** How long to wait before showing it, in milliseconds. */
  delay: number;
};

/**
 * The next step of the animation: type the phrase one character at a time, keep
 * it for two seconds, delete it one character at a time and go on to the next
 * one, forever. `phrases` must not be empty.
 */
export function nextTypingStep(
  phrases: readonly string[],
  { phrase, length, deleting }: TypingState,
  random: () => number = Math.random,
): TypingStep {
  const human = (ms: number) => ms + Math.round((random() * ms) / 2);

  if (!deleting && length < phrases[phrase].length) {
    return {
      state: { phrase, length: length + 1, deleting: false },
      delay: human(TYPE_MS),
    };
  }
  if (length > 0) {
    // Before the first deletion the full phrase stays, so it can be read.
    const hold = deleting ? 0 : human(TYPE_MS) + HOLD_MS;
    return {
      state: { phrase, length: length - 1, deleting: true },
      delay: hold + human(DELETE_MS),
    };
  }
  return {
    state: {
      phrase: (phrase + 1) % phrases.length,
      length: 1,
      deleting: false,
    },
    delay: human(TYPE_MS),
  };
}
