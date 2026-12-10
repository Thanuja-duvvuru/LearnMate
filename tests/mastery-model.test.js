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

test("schedules weakest topics first, followed by review and a retest", () => {
  const plan = model.createStudySchedule([
    { topic: "Arrays", mastery: 0.7 },
    { topic: "Pointers", mastery: 0.3 },
    { topic: "Loops", mastery: 0.5 },
  ]);

  assert.equal(plan.mode, "focus");
  assert.deepEqual(
    plan.topicSessions.map(({ topic }) => topic),
    ["Pointers", "Loops"],
  );
  assert.deepEqual(
    plan.sessions.map(({ kind }) => kind),
    ["focus", "focus", "review", "retest"],
  );
  assert.ok(plan.sessions.every(({ minutes }) => minutes === 30));
});

test("uses the three least-mastered topics for maintenance when none need practice", () => {
  const plan = model.createStudySchedule([
    { topic: "Arrays", mastery: 0.82 },
    { topic: "Pointers", mastery: 0.75 },
    { topic: "Loops", mastery: 0.68 },
    { topic: "Functions", mastery: 0.9 },
  ]);

  assert.equal(plan.mode, "maintenance");
  assert.deepEqual(
    plan.topicSessions.map(({ topic }) => topic),
    ["Loops", "Pointers", "Arrays"],
  );
  assert.equal(plan.sessions.at(-2).kind, "review");
  assert.equal(plan.sessions.at(-1).kind, "retest");
});

test("returns no sessions when there are no topic estimates", () => {
  assert.deepEqual(model.createStudySchedule([]), {
    mode: "empty",
    topicSessions: [],
    reviewTopics: [],
    sessions: [],
  });
});

test("rejects malformed topic estimates", () => {
  assert.throws(
    () => model.createStudySchedule([{ topic: "Arrays", mastery: "low" }]),
    TypeError,
  );
});
