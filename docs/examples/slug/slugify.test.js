import assert from "node:assert/strict";
import test from "node:test";

import { slugify } from "./slugify.js";

test("converts words to lowercase underscore-separated slug", () => {
  assert.equal(slugify("Hello World"), "hello_world");
});

test("treats punctuation as a gap and trims separators", () => {
  assert.equal(slugify("Release notes: v2!"), "release_notes_v2");
});
