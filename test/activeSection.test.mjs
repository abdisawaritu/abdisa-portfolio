// Which section the navbar marks (src/lib/activeSection.ts).
import assert from "node:assert/strict";
import { test } from "node:test";
import { findActiveSection } from "../src/lib/activeSection.ts";

// A window 900px high (the line is at 315px) on a page 5000px high.
const view = {
  scrollY: 0,
  viewportHeight: 900,
  pageHeight: 5000,
  offset: 80,
  hash: "",
};
const sections = (...tops) =>
  ["hero", "about", "skills", "contact"].map((id, i) => ({ id, top: tops[i] }));

test("the first section at the top of the page", () => {
  assert.equal(findActiveSection(sections(64, 900, 1800, 2700), view), "hero");
});

test("the last section that starts above the line", () => {
  const scrolled = { ...view, scrollY: 1000 };
  assert.equal(
    findActiveSection(sections(-936, 315, 1215, 2115), scrolled),
    "about",
  );
  assert.equal(
    findActiveSection(sections(-935, 316, 1216, 2116), scrolled),
    "hero",
  );
});

test("a section that a link jumped to counts, also in a low window", () => {
  const low = { ...view, scrollY: 800, viewportHeight: 200 };
  assert.equal(findActiveSection(sections(-736, 80, 900, 1800), low), "about");
});

test("the last section at the end of the page", () => {
  const end = { ...view, scrollY: 4100 };
  assert.equal(
    findActiveSection(sections(-4036, -3000, -200, 400), end),
    "contact",
  );
});

test("at the end of the page, a linked section that is still on screen", () => {
  const end = { ...view, scrollY: 4100, hash: "skills" };
  assert.equal(
    findActiveSection(sections(-4036, -3000, 200, 500), end),
    "skills",
  );
  // Scrolled past it, the address no longer counts.
  assert.equal(
    findActiveSection(sections(-4036, -3000, -200, 400), end),
    "contact",
  );
});

test("nothing on a page without the sections", () => {
  assert.equal(findActiveSection([], view), null);
});
