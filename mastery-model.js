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

  return Object.freeze({
    parameters,
    thresholds,
    updateMastery,
    estimateMastery,
    classifyPerformance,
  });
});
