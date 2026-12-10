const assert = require("node:assert/strict");
const test = require("node:test");
const model = require("../mastery-model.js");

test("starts at the configured prior when there is no evidence", () => {
  assert.equal(model.estimateMastery([]), model.parameters.initialMastery);
});

test("incorrect evidence lowers mastery and correct evidence raises it", () => {
  const prior = model.estimateMastery([]);
  const afterIncorrect = model.estimateMastery([false]);
  const afterCorrect = model.estimateMastery([true]);

  assert.ok(afterIncorrect < prior);
  assert.ok(afterCorrect > prior);
});

test("repeated correct evidence can move a topic above the practice threshold", () => {
  const afterOneCorrect = model.estimateMastery([true]);
  const afterRepeatedCorrect = model.estimateMastery([true, true, true]);

  assert.ok(afterRepeatedCorrect > afterOneCorrect);
  assert.ok(afterRepeatedCorrect > 0.8);
});

test("classifies mastery at the stated performance-band boundaries", () => {
  assert.equal(model.classifyPerformance(0.59), "Needs practice");
  assert.equal(model.classifyPerformance(0.6), "Developing");
  assert.equal(model.classifyPerformance(0.79), "Developing");
  assert.equal(model.classifyPerformance(0.8), "Strong");
});

test("ignores values that are not recorded answer evidence", () => {
  assert.equal(model.estimateMastery([null, "correct", true]), model.estimateMastery([true]));
});
