import { test } from "node:test"
import assert from "node:assert/strict"
import { pumpedVolume } from "./volume.js"

test("a negative time is refused", () => {
  assert.throws(() => pumpedVolume(2, -1), RangeError)
})
