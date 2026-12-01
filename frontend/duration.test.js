import { test } from "node:test"
import assert from "node:assert/strict"
import { formatDuration } from "./duration.js"

test("90 seconds reads 1:30", () => {
  assert.equal(formatDuration(90), "1:30")
})

test("5 seconds keeps two digits", () => {
  assert.equal(formatDuration(5), "0:05")
})

test("a negative duration is refused", () => {
  assert.throws(() => formatDuration(-1), RangeError)
})
