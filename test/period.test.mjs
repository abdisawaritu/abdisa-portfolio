// Date text in the Education section (src/lib/period.ts).
import assert from "node:assert/strict";
import { test } from "node:test";
import { formatIsoDate, formatPartialDate } from "../src/lib/period.ts";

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

test("a full date shows the day, the month name and the year", () => {
  assert.equal(formatIsoDate("2026-08-31"), "31 Aug 2026");
  assert.equal(formatIsoDate("2026-08-05"), "5 Aug 2026");
});

test("something that is not a full date is left as it is", () => {
  assert.equal(formatIsoDate("2026-13-01"), "2026-13-01");
  assert.equal(formatIsoDate("2026-08-00"), "2026-08-00");
  assert.equal(formatIsoDate("Aug 2026"), "Aug 2026");
});
