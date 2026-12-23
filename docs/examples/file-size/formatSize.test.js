import assert from "node:assert/strict";
import test from "node:test";

import { formatSize } from "./formatSize.js";

test("formats byte values below one kilobyte", () => {
  assert.equal(formatSize(500), "500 B");
});

test("formats one kilobyte", () => {
  assert.equal(formatSize(1000), "1 kB");
});

test("formats fractional kilobytes", () => {
  assert.equal(formatSize(1500), "1.5 kB");
});
