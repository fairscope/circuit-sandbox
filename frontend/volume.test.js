import { test } from "node:test"
import assert from "node:assert/strict"
import { pumpedVolume } from "./volume.js"

test("2 mL/min for 90 s is 3 mL", () => {
  assert.equal(pumpedVolume(2, 90), 3)
})

test("a negative time is refused", () => {
  assert.throws(() => pumpedVolume(2, -1), RangeError)
})
