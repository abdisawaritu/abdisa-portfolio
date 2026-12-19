// The steps of the typed roles in the Hero (src/lib/typing.ts).
import assert from "node:assert/strict";
import { test } from "node:test";
import { nextTypingStep, typingStart } from "../src/lib/typing.ts";

/** Runs the animation and returns what it shows, with the wait before each. */
function play(phrases, steps, random) {
  let state = typingStart;
  return Array.from({ length: steps }, () => {
    const step = nextTypingStep(phrases, state, () => random);
    state = step.state;
    return [phrases[state.phrase].slice(0, state.length), step.delay];
  });
}

test("each phrase is typed, kept, deleted, and the list starts over", () => {
  assert.deepEqual(play(["ab", "c"], 7, 0), [
    ["a", 100],
    ["ab", 100],
    ["a", 2150], // "ab" stays before its first character is deleted
    ["", 50],
    ["c", 100],
    ["", 2150],
    ["a", 100],
  ]);
});

test("each wait is at most half as long again", () => {
  assert.deepEqual(play(["ab"], 4, 1), [
    ["a", 150],
    ["ab", 150],
    ["a", 2225],
    ["", 75],
  ]);
});
