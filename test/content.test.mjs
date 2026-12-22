// Checks the content in src/data for broken assets and links before a release.
// It does not load any address: it only checks their form and the local files.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import nextConfig from "../next.config.ts";
import { certifications } from "../src/data/certifications.ts";
import { contact } from "../src/data/contact.ts";
import { education } from "../src/data/education.ts";
import { experience } from "../src/data/experience.ts";
import { features, featuresCta } from "../src/data/features.ts";
import { hero } from "../src/data/hero.ts";
import { navigation } from "../src/data/navigation.ts";
import { profile } from "../src/data/profile.ts";
import { projects } from "../src/data/projects.ts";
import { skills } from "../src/data/skills.ts";

const publicFile = (src) => new URL(`../public${src}`, import.meta.url);
const isHttps = (url) => new URL(url).protocol === "https:";

/** The width and height stored in a PNG or JPEG file. */
function imageSize(file) {
  const bytes = readFileSync(file);
  if (bytes.toString("latin1", 1, 4) === "PNG") {
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  }
  assert.equal(bytes.readUInt16BE(0), 0xffd8, `${file} is not a PNG or JPEG`);
  // A JPEG is a list of parts: a marker, its length and its content. The size
  // is in the first "start of frame" part (FFC0, FFC1 or FFC2).
  let part = 2;
  while (bytes[part + 1] < 0xc0 || bytes[part + 1] > 0xc2) {
    part += 2 + bytes.readUInt16BE(part + 2);
  }
  return [bytes.readUInt16BE(part + 7), bytes.readUInt16BE(part + 5)];
}

test("project slugs are unique", () => {
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("every project has a short description and no link is left as http", () => {
  for (const { slug, description, repoUrl, liveUrl } of projects) {
    assert.ok(description, `${slug} has no description`);
    // More than 70 characters need a third line on a phone.
    assert.ok(description.length <= 70, `${slug}: the description is too long`);
    for (const url of [repoUrl, liveUrl].filter(Boolean)) {
      assert.ok(isHttps(url), `${slug}: ${url}`);
    }
  }
});

test("six features, each with its own title and a sentence", () => {
  assert.equal(features.length, 6);
  assert.equal(new Set(features.map((feature) => feature.title)).size, 6);
  for (const { title, description } of features) {
    assert.match(description, /\.$/, `${title}: the description is unfinished`);
  }
  assert.ok(featuresCta.text && featuresCta.label);
});

test("only the AI feature is highlighted", () => {
  assert.deepEqual(
    features.filter((feature) => feature.isPrimary).map(({ title }) => title),
    ["AI-Powered Full Stack Applications"],
  );
});

test("the navigation links are in page order, with Feature", () => {
  assert.deepEqual(
    navigation.map(({ label, sectionId }) => `${label}:${sectionId}`),
    [
      "Home:hero",
      "About:about",
      "Skills:skills",
      "Projects:projects",
      "Feature:feature",
      "Education:education",
      "Contact:contact",
    ],
  );
});

test("profile and certificate links are https", () => {
  const urls = [
    ...Object.values(profile.links),
    ...certifications.map((credential) => credential.verificationUrl),
  ].filter(Boolean);
  for (const url of urls) {
    assert.ok(isHttps(url), url);
  }
});

test("every school and job has dates in order, and every job a description", () => {
  for (const { period, institution, organization } of [
    ...education,
    ...experience,
  ]) {
    if (period && period.end !== "present") {
      assert.ok(period.start <= period.end, institution ?? organization);
    }
  }
  for (const { organization, highlights } of experience) {
    assert.ok(highlights.length > 0, `${organization} has no description`);
  }
});

test("an issue date is a real date", () => {
  for (const { title, issued } of certifications.filter((c) => c.issued)) {
    assert.match(issued, /^\d{4}-\d{2}-\d{2}$/, title);
    assert.equal(new Date(`${issued}T00:00:00Z`).toISOString().slice(0, 10), issued, title);
  }
});

test("a description given as lines is exactly three short lines", () => {
  const lined = certifications.filter((c) => Array.isArray(c.description));
  assert.ok(lined.length >= 2, "Evangadi and Udacity have three lines each");
  for (const { title, description } of lined) {
    assert.equal(description.length, 3, `${title}: three lines`);
    assert.equal(new Set(description).size, 3, `${title}: three different lines`);
    for (const line of description) {
      // More than 46 characters no longer fit one line in the narrowest
      // desktop card (1024px).
      assert.ok(line.length > 10 && line.length <= 46, `${title}: "${line}"`);
      assert.doesNotMatch(line, /\.$/, `${title}: a line has no full stop`);
    }
  }
});

test("the old website's addresses lead to files and sections that exist", async () => {
  const redirects = await nextConfig.redirects();
  assert.ok(redirects.length >= 3);
  for (const { source, destination, permanent } of redirects) {
    assert.ok(permanent, `${source} is a permanent redirect`);
    const [path, hash] = destination.split("#");
    if (path.startsWith("/documents/")) {
      assert.ok(existsSync(publicFile(path)), `${destination} is missing`);
    }
    if (hash) {
      assert.ok(navigation.some((item) => item.sectionId === hash), `#${hash} is not a section`);
    }
  }
  // The old CV link is the one the previous website had.
  assert.ok(redirects.some(({ source }) => source === "/documents/Abdisa_Waritu_CV.pdf"));
});

test("a local résumé path points at a file in public/", () => {
  if (profile.resumeUrl?.startsWith("/")) {
    assert.ok(existsSync(publicFile(profile.resumeUrl)), profile.resumeUrl);
  }
});

test("every skill is listed once and has an icon in the icon file", () => {
  const file = readFileSync(publicFile("/images/skills/icons.svg"), "utf8");
  const icons = [...file.matchAll(/<symbol id="([^"]+)"/g)].map(([, id]) => id);
  const names = skills.flatMap((group) => group.skills.map(({ name }) => name));
  assert.equal(new Set(names).size, names.length);
  for (const group of skills) {
    assert.ok(group.description, `${group.category} has no description`);
    for (const icon of [group.icon, ...group.skills.map(({ icon }) => icon)]) {
      assert.ok(icons.includes(icon), `${group.category}: no icon "${icon}"`);
    }
  }
});

test("every image has alt text and is a file of that size or an https address", () => {
  const images = [
    hero.photo,
    ...projects.map((project) => project.image),
    ...certifications.map((credential) => credential.certificate),
  ];
  for (const { src, alt, width, height } of images.filter(Boolean)) {
    assert.ok(alt.trim(), `${src} has no alt text`);
    if (src.startsWith("/")) {
      assert.ok(existsSync(publicFile(src)), `${src} is missing`);
      assert.deepEqual(imageSize(publicFile(src)), [width, height], src);
    } else {
      assert.ok(isHttps(src), src);
    }
  }
});

test("the phone number has a country code, and the subjects are distinct", () => {
  // The link to call it keeps only the "+" and the digits.
  assert.match(profile.phone ?? "+251900000000", /^\+251( ?\d){9}$/);
  const { subjects } = contact.form;
  assert.ok(subjects.length >= 2);
  assert.equal(new Set(subjects).size, subjects.length);
});
