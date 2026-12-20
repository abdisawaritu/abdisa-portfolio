// The contact form's validation and endpoint setting (src/lib/contactForm.ts).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  contactMailto,
  validateContactField,
  validateContactForm,
} from "../src/lib/contactForm.ts";

const valid = {
  firstName: "Test",
  lastName: "Visitor",
  email: "visitor@example.com",
  subject: "General question",
  message: "Hello",
};
const fields = ["firstName", "lastName", "email", "subject", "message"];
const filled = (value) => Object.fromEntries(fields.map((f) => [f, value]));

test("a complete form has no errors", () => {
  assert.deepEqual(validateContactForm(valid), {});
});

test("every empty field has an error", () => {
  assert.deepEqual(Object.keys(validateContactForm(filled(""))), fields);
});

test("spaces alone count as empty", () => {
  assert.deepEqual(Object.keys(validateContactForm(filled(" \n "))), fields);
});

test("an email address needs a local part, an @ and a dotted domain", () => {
  for (const email of ["a@b.co", "first.last@sub.example.org"]) {
    assert.equal(validateContactField("email", email), undefined, email);
  }
  for (const email of ["a", "a@b", "@b.co", "a b@c.de"]) {
    assert.ok(validateContactField("email", email), email);
  }
});

test("each name is checked by itself", () => {
  const errors = validateContactForm({ ...valid, lastName: "" });
  assert.deepEqual(errors, { lastName: "Enter your last name." });
});

test("the names and the message have length limits", () => {
  for (const field of ["firstName", "lastName"]) {
    assert.equal(validateContactField(field, "n".repeat(50)), undefined);
    assert.ok(validateContactField(field, "n".repeat(51)));
  }
  assert.equal(validateContactField("message", "m".repeat(5000)), undefined);
  assert.ok(validateContactField("message", "m".repeat(5001)));
});

test("without an endpoint the message is put in an email link", () => {
  const link = contactMailto("owner@example.com", {
    ...valid,
    firstName: " Test ",
    message: "Line one\nLine two & three?",
  });
  const url = new URL(link);

  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, "owner@example.com");
  assert.equal(
    url.searchParams.get("subject"),
    "General question from Test Visitor",
  );
  assert.equal(
    url.searchParams.get("body"),
    "Line one\r\nLine two & three?\r\n\r\nTest Visitor\r\nvisitor@example.com",
  );
  // Spaces must be %20: some email apps show a "+" as it is.
  assert.ok(!link.includes("+"));
});

test("the endpoint comes from the environment, or is null", async () => {
  // Each query string loads a fresh copy of the module, which reads the
  // variable again.
  const load = (label) => import(`../src/lib/contactForm.ts?${label}`);

  delete process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
  assert.equal((await load("unset")).contactEndpoint, null);

  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT = "   ";
  assert.equal((await load("blank")).contactEndpoint, null);

  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT = " https://example.com/f/abc ";
  assert.equal(
    (await load("set")).contactEndpoint,
    "https://example.com/f/abc",
  );
  delete process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
});
