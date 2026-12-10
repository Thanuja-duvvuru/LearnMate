(function (root, factory) {
  const model = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = model;
  }
  root.LearnMateMasteryModel = model;
})(globalThis, function () {
  const parameters = Object.freeze({
    initialMastery: 0.25,
    learn: 0.15,
    guess: 0.25,
    slip: 0.1,
  });
  const thresholds = Object.freeze({
    practice: 0.6,
    strong: 0.8,
  });

  function updateMastery(prior, correct) {
    const masteredLikelihood = correct ? 1 - parameters.slip : parameters.slip;
    const unmasteredLikelihood = correct
      ? parameters.guess
      : 1 - parameters.guess;
    const evidenceLikelihood =
      prior * masteredLikelihood + (1 - prior) * unmasteredLikelihood;
    const posterior =
      evidenceLikelihood === 0
        ? prior
        : (prior * masteredLikelihood) / evidenceLikelihood;

    return posterior + (1 - posterior) * parameters.learn;
  }

  function estimateMastery(responses) {
    return responses
      .filter((correct) => typeof correct === "boolean")
      .reduce(updateMastery, parameters.initialMastery);
  }

  function classifyPerformance(mastery) {
    if (mastery < thresholds.practice) return "Needs practice";
    if (mastery < thresholds.strong) return "Developing";
    return "Strong";
  }

  function createStudySchedule(topicMasteries) {
    if (
      !Array.isArray(topicMasteries) ||
      topicMasteries.some(
        (entry) =>
          !entry ||
          typeof entry.topic !== "string" ||
          !Number.isFinite(entry.mastery),
      )
    ) {
      throw new TypeError("Study schedule requires topic mastery estimates.");
    }

    const rankedTopics = [...topicMasteries].sort(
      (left, right) => left.mastery - right.mastery,
    );
    const focusTopics = rankedTopics.filter(
      ({ mastery }) => mastery < thresholds.practice,
    );
    const selectedTopics = focusTopics.length
      ? focusTopics
      : rankedTopics.slice(0, 3);
    const mode = focusTopics.length
      ? "focus"
      : rankedTopics.length
        ? "maintenance"
        : "empty";
    const topicSessions = selectedTopics.map(({ topic, mastery }, index) => ({
      day: index + 1,
      kind: mode,
      topic,
      mastery,
      minutes: 30,
    }));
    const reviewTopics = selectedTopics.map(({ topic }) => topic);
    const sessions = [...topicSessions];

    if (selectedTopics.length) {
      sessions.push(
        {
          day: sessions.length + 1,
          kind: "review",
          topics: reviewTopics,
          minutes: 30,
        },
        {
          day: sessions.length + 2,
          kind: "retest",
          topics: reviewTopics,
          minutes: 30,
        },
      );
    }

    return { mode, topicSessions, reviewTopics, sessions };
  }

  return Object.freeze({
    parameters,
    thresholds,
    updateMastery,
    estimateMastery,
    classifyPerformance,
    createStudySchedule,
  });
});
