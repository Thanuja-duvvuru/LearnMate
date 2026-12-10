import assert from "node:assert/strict";
import { test } from "node:test";
import handler from "../netlify/functions/generate-quiz.mjs";

const notes =
  "Arrays store elements in contiguous memory locations. An array index starts at zero. " +
  "A loop can visit each element in order. The final index is one less than the array length. " +
  "Bounds should be checked before accessing an array element. These facts help students use arrays safely. " +
  "Programs should also explain the reasoning behind an answer and connect each practice question to a topic.";
const excerpt =
  "Arrays store elements in contiguous memory locations.";

function request(payload, method = "POST") {
  return new Request("https://learnmate.test/api/generate-quiz", {
    method,
    headers: { "Content-Type": "application/json" },
    body: method === "POST" ? JSON.stringify(payload) : undefined,
  });
}

function validQuiz() {
  return {
    subject: "Data Structures",
    questions: Array.from({ length: 6 }, (_, index) => ({
      topic: `Topic ${index + 1}`,
      question: `Which statement best describes concept ${index + 1}?`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      answerIndex: 0,
      explanation: "This answer is supported by the provided notes.",
      sourceReference: "Arrays section",
      sourceExcerpt: excerpt,
    })),
  };
}

test("requires explicit consent before processing notes", async () => {
  const response = await handler(request({ notes, consent: false }));

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /consent/i);
});

test("rejects notes outside the configured size limits", async () => {
  const response = await handler(
    request({ notes: "short", consent: true }),
  );

  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /300 to 20,000/);
});

test("reports missing server-side Gemini configuration", async () => {
  const originalKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    const response = await handler(request({ notes, consent: true }));

    assert.equal(response.status, 503);
    assert.match((await response.json()).error, /GEMINI_API_KEY/);
  } finally {
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
  }
});

test("returns only validated questions and keeps the key on the server", async () => {
  const originalKey = process.env.GEMINI_API_KEY;
  const originalFetch = globalThis.fetch;
  process.env.GEMINI_API_KEY = "test-secret";
  let requestedUrl = "";
  let requestedHeaders;
  globalThis.fetch = async (url, options) => {
    requestedUrl = url;
    requestedHeaders = options.headers;
    return new Response(
      JSON.stringify({
        candidates: [
          { content: { parts: [{ text: JSON.stringify(validQuiz()) }] } },
        ],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  };

  try {
    const response = await handler(request({ notes, subject: "Arrays", consent: true }));
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.equal(payload.quiz.subject, "Arrays");
    assert.equal(payload.quiz.questions.length, 6);
    assert.match(requestedUrl, /generateContent$/);
    assert.equal(requestedHeaders["x-goog-api-key"], "test-secret");
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
  }
});

test("rejects generated questions whose evidence is not in the notes", async () => {
  const originalKey = process.env.GEMINI_API_KEY;
  const originalFetch = globalThis.fetch;
  process.env.GEMINI_API_KEY = "test-secret";
  const quiz = validQuiz();
  quiz.questions[0].sourceExcerpt = "This was invented and is not in the notes.";
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        candidates: [
          { content: { parts: [{ text: JSON.stringify(quiz) }] } },
        ],
      }),
      { status: 200 },
    );

  try {
    const response = await handler(request({ notes, consent: true }));

    assert.equal(response.status, 502);
    assert.match((await response.json()).error, /quality checks/i);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
  }
});
