# LearnMate: AI Model and Privacy Notes

## Problem and scope

LearnMate addresses the Education E2 challenge, Personalized Learning Path. A learner can take a short built-in programming assessment or create a quiz from their own subject notes, see topic-level estimates, and receive a study order based on previous answers. The prototype is a study aid; it is not a grading, placement, or certification system.

## AI/ML technique

The prototype uses Bayesian Knowledge Tracing (BKT) to estimate the probability that a learner has mastered each topic. It updates the estimate from correct/incorrect evidence across attempts:

- Initial mastery: 0.25
- Probability of guessing correctly without mastery: 0.25
- Probability of a slip despite mastery: 0.10
- Probability of learning after an answer: 0.15

For each answer, BKT first applies Bayes' rule to estimate mastery after observing the answer, then applies the learning transition:

`P(next mastery) = P(mastery after answer) + (1 - P(mastery after answer)) * P(learn)`

Each topic is classified as **Needs practice** (<0.60), **Developing** (0.60–<0.80), or **Strong** (≥0.80). The study plan schedules every topic below 0.60 from lowest estimate upward, with one 30-minute session per topic, followed by a cumulative review and retest. If no topic is below 0.60, it schedules review for the three lowest estimates instead. A retest updates the plan from the expanded assessment history. The same topic's evidence is processed in assessment-history order. The model is implemented locally in `mastery-model.js`; the interface and history integration are in `ai-learning.js`.

The selected input is structured numeric/boolean quiz history. Teachable Machine's image/audio/pose model workflow is not used because it does not directly consume these tabular quiz records. The project does not claim to use a Teachable Machine model.

These are initial, hand-set model parameters, not parameters learned from a validated student dataset. The application labels the estimates as approximate and experimental, and does not present them as a validated grade.

The update follows the standard BKT approach described by Corbett and Anderson; this prototype contains its own small implementation rather than importing a model package:

- Corbett, A. T., & Anderson, J. R. (1994). “Knowledge tracing: Modeling the acquisition of procedural knowledge.” *User Modeling and User-Adapted Interaction*, 4, 253–278. https://doi.org/10.1007/BF01099821

## Notes-based quiz generation

The app also uses Google's Gemini generative AI to draft 6–8 multiple-choice questions from student-provided notes. Learners can upload `.txt`, `.md`, or `.pdf` files; text and Markdown are read in the browser, and PDF text is extracted locally with PDF.js. The browser sends only the extracted text and subject to the Netlify Function after the learner checks an explicit consent box. The original file is not sent or saved.

The server-side function requires `GEMINI_API_KEY`, requests source-grounded questions, and rejects responses that fail structural checks or whose quoted source excerpt cannot be found in the submitted notes. Students review each question, answer key, explanation, and source excerpt before approving the quiz. Once approved, the quiz and its short excerpts are saved in browser local storage and assessed with the same BKT flow. The source excerpts become study resources for identified weak topics.

Generated content can still be incorrect or misleading; source matching is not a guarantee of correctness. Learners should review the answer key and use their judgment. The consent notice explains that notes are sent to Google Gemini and may be processed by the provider; the app does not promise provider-side retention or use policies. Do not upload identifying, private, or sensitive information. The API key remains in the Netlify environment and is never placed in browser code. Generation requires a Netlify deployment with the key configured (or a compatible local Netlify development environment).

## Data and architecture

- `index.html` contains the static prototype, assessment questions, and page structure.
- `mastery-model.js` contains the pure BKT update, estimator, and priority-based study schedule.
- `ai-learning.js` connects model output to results, the dashboard, and topic-specific practice steps and learning resources.
- `notes-quiz.js` reads supported files, obtains consent, displays the generated quiz for review, and adds approved custom quizzes to assessment history.
- `netlify/functions/generate-quiz.mjs` calls Gemini using the server-side `GEMINI_API_KEY`; `netlify.toml` maps the API route to the function.
- `tests/mastery-model.test.js` checks the prior, direction of updates, repeated evidence, invalid evidence handling, and study-schedule ordering.
- `tests/generate-quiz.test.js` tests consent, input limits, missing server configuration, response validation, and server-only key use with a mocked Gemini response.
- Built-in questions are static. Notes-based quizzes are generated on demand; the team should verify question provenance and cite any material not created by its members.
- The nickname, assessment history, approved generated questions, and short source excerpts are stored in browser local storage. The original notes file is not saved. Quiz-generation text is sent to the Netlify Function and Google Gemini only after consent; assessment answers and BKT history are not sent to that service.

Run the model tests with:

```powershell
node --test tests/mastery-model.test.js tests/generate-quiz.test.js
```

## Responsible-use safeguards

- Profile setup uses a nickname and does not ask for email, password, or course details.
- Older local account records are removed; the current local profile stores a nickname, learning history, and only the approved generated quiz data needed to retake assessments.
- The dashboard explains local storage, and **Clear local data** removes the saved profile, assessment history, approved quizzes, and excerpts.
- Upload and transmission require an explicit consent checkbox. The app extracts text locally, enforces file/text limits, and does not upload the original file.
- Generated questions and excerpts are escaped before display, reviewed by the learner, and stored locally only after quiz approval.
- The model is an experimental learning aid. Learners should use their own judgment and learning resources; the estimate must not be used for consequential decisions.
- Do not enter identifying or sensitive information. The prototype has no server-side learner account, synchronization, or backup. Google Gemini processes submitted notes under its applicable service terms.

## Limitations and evaluation

The tests verify expected behavior of the BKT update and quiz-function safeguards, not predictive accuracy or generated-question correctness. No human-subject evaluation or model calibration has been completed. Built-in topics currently receive one quiz item per assessment, which is limited evidence. The model also uses the same guess, slip, and learning probabilities for every learner and topic. Question difficulty, confidence, elapsed time, and forgetting are not modeled. Gemini may produce flawed or incomplete questions even when the response passes structural and source-excerpt checks.

Future work could add more questions per topic, learner-consented evaluation, parameter calibration, spaced repetition, accessible learning resources, and an opt-in secure account service. Any evaluation dataset would require appropriate consent, minimization, and protection.

## Rubric alignment and remaining team actions

- **Innovation and originality:** combines a topic assessment with a history-aware BKT performance classification rather than ranking only the latest score.
- **Social impact:** targets learning gaps across subjects with a study plan that can use built-in quizzes or learner-provided notes.
- **Technical implementation:** separates and tests BKT, and validates notes-based generation in a serverless function.
- **Feasibility and usability:** keeps assessment history local and uses a server-side Gemini key for optional notes-based quiz generation.
- **Presentation and demonstration:** the assessment-to-results-to-study-plan flow is demonstrable in the browser.
- **Creativity and future scope:** lists concrete evaluation, calibration, accessibility, and spaced-repetition extensions above.

This app-focused work does not register the team, record a three-minute video, or prepare presentation slides. Those checklist items still need to be completed by the student team.

## Curated learning resources

Each built-in assessed topic maps to a named article and a short practice action in `ai-learning.js`; the exact provider and URL are displayed on its study-plan card. Custom note-generated topics instead link to the approved source excerpt stored in the learner's browser. The built-in map uses:

- Programiz topic tutorials for C and Java.
- MDN Web Docs and React Learn for web development.
- GeeksforGeeks topic tutorials for data structures and algorithms.

These are recommendations, not training data, and the application links out rather than copying their lessons. The team should review links and verify the provenance and attribution of any material it adds.
