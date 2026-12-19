// Date text in the Experience and Education sections (src/lib/period.ts).
import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPartialDate } from "../src/lib/period.ts";

test("a year and month shows the month name", () => {
  assert.equal(formatPartialDate("2026-10"), "Oct 2026");
  assert.equal(formatPartialDate("2024-01"), "Jan 2024");
});

test("a year alone stays a year", () => {
  assert.equal(formatPartialDate("2027"), "2027");
});

test("a month that does not exist shows only the year", () => {
  assert.equal(formatPartialDate("2026-13"), "2026");
});
