import { test } from "node:test"
import assert from "node:assert/strict"
import { formatHours } from "./hours.js"

test("one hour reads 1:00, not 1:60", () => {
  assert.equal(formatHours(3600), "1:00")
})

test("90 minutes reads 1:30", () => {
  assert.equal(formatHours(5400), "1:30")
})

test("a negative duration is refused", () => {
  assert.throws(() => formatHours(-1), RangeError)
})
