// The script that applies a saved theme before the first paint (src/lib/theme.ts).
import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { THEME_STORAGE_KEY, themeScript } from "../src/lib/theme.ts";

/** Runs the script with a fake page and returns the theme it set, if any. */
function run(getItem) {
  const attributes = {};
  runInNewContext(themeScript, {
    localStorage: { getItem },
    document: {
      documentElement: {
        setAttribute: (name, value) => (attributes[name] = value),
      },
    },
  });
  return attributes["data-theme"] ?? null;
}

test("a saved theme is applied", () => {
  for (const theme of ["light", "dark"]) {
    assert.equal(
      run((key) => (key === THEME_STORAGE_KEY ? theme : null)),
      theme,
    );
  }
});

test("without a saved theme nothing is set, so the dark default applies", () => {
  assert.equal(
    run(() => null),
    null,
  );
  assert.equal(
    run(() => "blue"),
    null,
  );
});

test("blocked storage is not an error", () => {
  const theme = run(() => {
    throw new Error("The operation is insecure.");
  });
  assert.equal(theme, null);
});

test("the styles open dark and no longer follow the system preference", () => {
  const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
  // The default `color-scheme` on <html> is dark, and only a saved choice of
  // light changes it.
  assert.match(css, /html\s*\{[^}]*color-scheme:\s*dark;/);
  assert.match(css, /html\[data-theme="light"\]\s*\{\s*color-scheme:\s*light;/);
  // `dark:` is on unless the light theme is chosen.
  assert.match(css, /:root:not\(\[data-theme="light"\]\)/);
  assert.doesNotMatch(css, /prefers-color-scheme/);
});
