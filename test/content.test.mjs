// Checks the content in src/data for broken assets and links before a release.
// It does not load any address: it only checks their form and the local files.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { certifications } from "../src/data/certifications.ts";
import { hero } from "../src/data/hero.ts";
import { profile } from "../src/data/profile.ts";
import { projects } from "../src/data/projects.ts";
import { skills } from "../src/data/skills.ts";

const publicFile = (src) => new URL(`../public${src}`, import.meta.url);
const isHttps = (url) => new URL(url).protocol === "https:";

test("project slugs are unique", () => {
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("every project has a description and no link is left as http", () => {
  for (const { slug, description, repoUrl, liveUrl } of projects) {
    assert.ok(description, `${slug} has no description`);
    for (const url of [repoUrl, liveUrl].filter(Boolean)) {
      assert.ok(isHttps(url), `${slug}: ${url}`);
    }
  }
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

test("every image exists, has alt text and its real PNG size", () => {
  const images = [hero.photo, ...projects.map((project) => project.image)];
  for (const image of images.filter(Boolean)) {
    assert.ok(image.alt.trim(), `${image.src} has no alt text`);
    const file = publicFile(image.src);
    assert.ok(existsSync(file), `${image.src} is missing`);
    if (image.src.endsWith(".png")) {
      // A PNG stores its width and height at bytes 16 to 23.
      const header = readFileSync(file).subarray(16, 24);
      assert.deepEqual(
        [header.readUInt32BE(0), header.readUInt32BE(4)],
        [image.width, image.height],
        image.src,
      );
    }
  }
});
