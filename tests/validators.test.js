import { test } from "node:test";
import assert from "node:assert";

import {
  isValidStatus,
  isNonNegativeInteger,
  isValidTaskText,
} from "../src/validators.js";

test("isValidStatus accepts an allowed status", () => {
  assert.strictEqual(isValidStatus("In progress"), true);
});

test("isValidStatus rejects an invalid status", () => {
  assert.strictEqual(isValidStatus("Unknown"), false);
});

test("isNonNegativeInteger accepts a valid number", () => {
  assert.strictEqual(isNonNegativeInteger(10), true);
});

test("isNonNegativeInteger rejects a negative number", () => {
  assert.strictEqual(isNonNegativeInteger(-1), false);
});

test("isValidTaskText accepts valid text", () => {
  assert.strictEqual(isValidTaskText("Finish chapter 3"), true);
});

test("isValidTaskText rejects empty text", () => {
  assert.strictEqual(isValidTaskText("   "), false);
});