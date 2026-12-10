const NOTES_MAX_FILE_BYTES = 5 * 1024 * 1024;
const NOTES_MAX_TEXT_LENGTH = 20000;
const NOTES_MIN_TEXT_LENGTH = 300;
const NOTES_API_URL = "/api/generate-quiz";
let pendingNotesQuiz = null;

if (globalThis.pdfjsLib) {
  globalThis.pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

function renderDomainCards(entries) {
  return entries
    .map(
      ([name, domain]) => `
        <div class="card domain-card">
          <div class="feature-icon">${escapeHtml(domain.icon || "📘")}</div>
          <div>
            <h3>${escapeHtml(domain.label || name)}</h3>
            <p>${escapeHtml(domain.desc || "")}</p>
            <div class="meta">${domain.topics.length} topics · ${domain.questions.length} questions</div>
            <button class="btn primary" type="button" data-domain="${escapeHtml(name)}">Start assessment →</button>
          </div>
        </div>`,
    )
    .join("");
}

function renderDomains() {
  const entries = Object.entries(domains);
  const builtInDomains = entries.filter(([name]) => !name.startsWith("notes-"));
  const customDomains = entries.filter(([name]) => name.startsWith("notes-"));
  const grid = $("domainGrid");
  const customGrid = $("customDomainGrid");

  grid.innerHTML = renderDomainCards(builtInDomains);
  customGrid.innerHTML = renderDomainCards(customDomains);
  $("customDomainSection").classList.toggle("hidden", customDomains.length === 0);

  [grid, customGrid].forEach((domainGrid) => {
    domainGrid.querySelectorAll("[data-domain]").forEach((button) => {
      button.addEventListener("click", () => startAssessment(button.dataset.domain));
    });
  });
}

function createNotesQuizPage() {
  const page = document.createElement("main");
  page.id = "notesQuiz";
  page.className = "container hidden";
  page.innerHTML = `
    <div class="pagehead">
      <div>
        <p class="eyebrow">PERSONALIZED QUIZ · YOUR MATERIAL</p>
        <h1>Create a quiz from your notes</h1>
        <p class="muted">Upload text, Markdown, or a text-based PDF. LearnMate extracts the text in your browser and asks Gemini to draft a short, source-grounded quiz.</p>
      </div>
      <button class="btn ghost" type="button" id="notesBack">← Choose a domain</button>
    </div>
    <section class="panel">
      <form id="notesForm">
        <div class="field">
          <label for="notesSubject">Subject or course</label>
          <input id="notesSubject" name="subject" maxlength="80" required placeholder="e.g. Cell biology">
        </div>
        <div class="field">
          <label for="notesFile">Notes file (.txt, .md, or text-based .pdf; up to 5 MB)</label>
          <input id="notesFile" name="notesFile" type="file" accept=".txt,.md,.markdown,.pdf,text/plain,text/markdown,application/pdf" required>
        </div>
        <label class="small" style="display:flex;gap:10px;align-items:flex-start;line-height:1.55">
          <input id="notesConsent" type="checkbox" required style="margin-top:3px">
          <span>I agree to send the subject and extracted notes to Google Gemini to generate this quiz. I understand the provider may process submitted text. I have removed private or sensitive information.</span>
        </label>
        <p class="notice">Only the subject and extracted text are sent; the original file is not uploaded or saved. The quiz and brief source excerpts are saved in this browser after you approve them. AI-generated questions can be wrong, so review every question and answer before starting.</p>
        <button class="btn primary" id="generateQuizButton" type="submit">Generate quiz</button>
        <p class="small muted" id="notesStatus" role="status" aria-live="polite"></p>
      </form>
    </section>
    <section id="notesReview" class="hidden" style="margin-top:20px">
      <div class="pagehead">
        <div><h2>Review your questions</h2><p class="muted">Check the answer and source evidence for each question. Nothing is added to your learning history until you approve this quiz.</p></div>
      </div>
      <div id="notesQuestionList" class="plan-list"></div>
      <div class="actions">
        <button class="btn primary" id="useGeneratedQuiz" type="button">Approve and start quiz</button>
        <button class="btn ghost" id="discardGeneratedQuiz" type="button">Discard quiz</button>
      </div>
    </section>`;
  document.querySelector(".footer").before(page);

  $("notesBack").addEventListener("click", () => showPage("domains"));
  $("notesForm").addEventListener("submit", generateQuizFromNotes);
  $("useGeneratedQuiz").addEventListener("click", useGeneratedQuiz);
  $("discardGeneratedQuiz").addEventListener("click", discardGeneratedQuiz);

  const customSection = document.createElement("section");
  customSection.id = "customDomainSection";
  customSection.className = "hidden";
  customSection.innerHTML = `
    <div class="pagehead">
      <div>
        <h2>Your notes quizzes</h2>
        <p class="muted">Saved quizzes made from your own study material.</p>
      </div>
    </div>
    <div class="domain-grid" id="customDomainGrid"></div>`;
  $("domainGrid").insertAdjacentElement("afterend", customSection);

  const notesCard = document.createElement("section");
  notesCard.className = "card";
  notesCard.style.cssText = "display:flex;gap:16px;align-items:flex-start;margin-top:20px";
  notesCard.innerHTML = `
    <div class="feature-icon">📝</div>
    <div>
      <h3 style="margin:2px 0 7px">Studying a different subject?</h3>
      <p class="muted">Keep the programming quizzes above. Upload notes from another subject to create an additional practice quiz.</p>
      <button class="btn secondary" type="button" id="openNotesQuiz" style="margin-top:14px">Create a quiz from your notes →</button>
    </div>`;
  customSection.insertAdjacentElement("afterend", notesCard);
  $("openNotesQuiz").addEventListener("click", () => showPage("notesQuiz"));
}

function normalizedText(text) {
  return text
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim()
    .toLowerCase();
}

async function extractNotes(file) {
  if (!file) throw new Error("Choose a notes file first.");
  if (file.size > NOTES_MAX_FILE_BYTES) {
    throw new Error("The selected file is larger than 5 MB.");
  }

  const extension = file.name.split(".").pop().toLowerCase();
  let text;
  if (extension === "txt" || extension === "md" || extension === "markdown") {
    text = await file.text();
  } else if (extension === "pdf") {
    if (!globalThis.pdfjsLib) {
      throw new Error("PDF reading is unavailable. Try a .txt or .md file instead.");
    }
    const pdf = await globalThis.pdfjsLib
      .getDocument({ data: new Uint8Array(await file.arrayBuffer()) })
      .promise;
    if (pdf.numPages > 80) {
      throw new Error("This PDF has more than 80 pages. Upload a shorter selection.");
    }
    const pages = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => item.str || "").join(" "));
    }
    text = pages.join("\n\n");
  } else {
    throw new Error("Use a .txt, .md, .markdown, or .pdf file.");
  }

  text = text.replace(/\u0000/g, "").trim();
  if (text.length < NOTES_MIN_TEXT_LENGTH) {
    throw new Error("Add at least 300 characters of readable notes.");
  }
  if (text.length > NOTES_MAX_TEXT_LENGTH) {
    throw new Error("The extracted notes exceed 20,000 characters. Upload a shorter selection.");
  }
  return text;
}

function validateGeneratedQuiz(quiz, notes) {
  if (!quiz || !Array.isArray(quiz.questions) || quiz.questions.length < 6 || quiz.questions.length > 8) {
    throw new Error("The generated quiz did not contain 6–8 valid questions. Please try again.");
  }
  const evidenceText = normalizedText(notes);
  const questions = quiz.questions.map((question) => {
    if (
      !question ||
      typeof question.topic !== "string" ||
      question.topic.trim().length < 2 ||
      question.topic.length > 80 ||
      typeof question.question !== "string" ||
      question.question.trim().length < 15 ||
      question.question.length > 500 ||
      !Array.isArray(question.options) ||
      question.options.length !== 4 ||
      !question.options.every(
        (option) =>
          typeof option === "string" &&
          option.trim().length > 0 &&
          option.length <= 250,
      ) ||
      !Number.isInteger(question.answerIndex) ||
      question.answerIndex < 0 ||
      question.answerIndex > 3 ||
      typeof question.explanation !== "string" ||
      question.explanation.trim().length < 10 ||
      question.explanation.length > 500 ||
      typeof question.sourceReference !== "string" ||
      question.sourceReference.length > 100 ||
      typeof question.sourceExcerpt !== "string" ||
      question.sourceExcerpt.length < 30 ||
      question.sourceExcerpt.length > 600 ||
      !evidenceText.includes(normalizedText(question.sourceExcerpt))
    ) {
      throw new Error("A generated question did not pass the source and answer checks. Please generate a new quiz.");
    }
    return {
      topic: question.topic.trim(),
      question: question.question.trim(),
      options: question.options.map((option) => option.trim()),
      answerIndex: question.answerIndex,
      explanation: question.explanation.trim(),
      sourceReference: question.sourceReference.trim(),
      sourceExcerpt: question.sourceExcerpt.trim(),
    };
  });
  return {
    subject: typeof quiz.subject === "string" ? quiz.subject.trim() : "",
    questions,
  };
}

function renderQuizReview(quiz) {
  $("notesQuestionList").innerHTML = quiz.questions
    .map(
      (question, index) => `
        <article class="card">
          <div class="qtop"><b>Question ${index + 1}</b><span class="topic-tag">${escapeHtml(question.topic)}</span></div>
          <p class="question">${escapeHtml(question.question)}</p>
          <ol type="A">${question.options.map((option) => `<li>${escapeHtml(option)}</li>`).join("")}</ol>
          <details>
            <summary>Show answer, explanation, and source</summary>
            <p><b>Answer:</b> ${escapeHtml(question.options[question.answerIndex])}</p>
            <p>${escapeHtml(question.explanation)}</p>
            <p class="small muted"><b>Source:</b> ${escapeHtml(question.sourceReference)}</p>
            <blockquote class="small muted">${escapeHtml(question.sourceExcerpt)}</blockquote>
          </details>
        </article>`,
    )
    .join("");
  $("notesReview").classList.remove("hidden");
}

async function generateQuizFromNotes(event) {
  event.preventDefault();
  const button = $("generateQuizButton");
  const status = $("notesStatus");
  button.disabled = true;
  pendingNotesQuiz = null;
  $("notesReview").classList.add("hidden");
  status.className = "small muted";

  try {
    const subject = $("notesSubject").value.trim();
    if (!subject || subject.length > 80) {
      throw new Error("Enter a subject between 1 and 80 characters.");
    }
    if (!$("notesConsent").checked) {
      throw new Error("Consent is required before sending notes for quiz generation.");
    }
    status.textContent = "Extracting notes locally…";
    const notes = await extractNotes($("notesFile").files[0]);
    status.textContent = "Generating and checking questions…";
    const response = await fetch(NOTES_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, notes, consent: true }),
    });
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload?.error || `Quiz generation failed (${response.status}).`);
    }
    pendingNotesQuiz = validateGeneratedQuiz(payload.quiz, notes);
    pendingNotesQuiz.subject = subject;
    renderQuizReview(pendingNotesQuiz);
    status.textContent = "Review every answer and source excerpt before approving.";
  } catch (error) {
    status.className = "small";
    status.textContent = error instanceof Error ? error.message : "Quiz generation failed unexpectedly.";
  } finally {
    button.disabled = false;
  }
}

function makeDomainKey(subject) {
  const slug = subject
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40) || "subject";
  return `notes-${slug}-${Date.now()}`;
}

function isValidStoredDomain(domain) {
  if (
    !domain ||
    typeof domain.key !== "string" ||
    !/^notes-[a-z0-9-]+-\d{13}$/.test(domain.key) ||
    typeof domain.label !== "string" ||
    domain.label.length > 100 ||
    typeof domain.desc !== "string" ||
    domain.desc.length > 300 ||
    !Array.isArray(domain.topics) ||
    domain.topics.length < 1 ||
    domain.topics.length > 8 ||
    !domain.topics.every((topic) => typeof topic === "string" && topic.length <= 100) ||
    !Array.isArray(domain.questions) ||
    domain.questions.length < 6 ||
    domain.questions.length > 8 ||
    !domain.topicResources ||
    typeof domain.topicResources !== "object" ||
    Array.isArray(domain.topicResources)
  ) {
    return false;
  }
  const validQuestions = domain.questions.every(
    (question) =>
      Array.isArray(question) &&
      question.length === 4 &&
      typeof question[0] === "string" &&
      domain.topics.includes(question[0]) &&
      typeof question[1] === "string" &&
      question[1].length <= 1000 &&
      Array.isArray(question[2]) &&
      question[2].length === 4 &&
      question[2].every((option) => typeof option === "string" && option.length <= 300) &&
      Number.isInteger(question[3]) &&
      question[3] >= 0 &&
      question[3] < 4,
  );
  if (!validQuestions) return false;
  return domain.topics.every((topic) => {
    const resource = domain.topicResources[topic];
    return resource &&
      typeof resource.title === "string" &&
      resource.title.length <= 250 &&
      typeof resource.activity === "string" &&
      resource.activity.length <= 500 &&
      typeof resource.excerpt === "string" &&
      resource.excerpt.length <= 600;
  });
}

function restoreCustomDomains() {
  (user?.customDomains || []).forEach((savedDomain) => {
    if (!isValidStoredDomain(savedDomain)) return;
    const topicResources = Object.create(null);
    savedDomain.topics.forEach((topic) => {
      const resource = savedDomain.topicResources[topic];
      topicResources[topic] = {
        title: resource.title,
        activity: resource.activity,
        excerpt: resource.excerpt,
      };
    });
    domains[savedDomain.key] = {
      icon: "📝",
      label: savedDomain.label,
      desc: savedDomain.desc,
      topics: savedDomain.topics,
      questions: savedDomain.questions,
      topicResources,
    };
  });
}

function useGeneratedQuiz() {
  if (!pendingNotesQuiz) {
    $("notesStatus").textContent = "Generate and review a quiz before approving it.";
    return;
  }
  if (!user) {
    $("notesStatus").textContent = "Create a local learner profile before saving your quiz.";
    showPage("signup");
    return;
  }

  const key = makeDomainKey(pendingNotesQuiz.subject);
  const topics = [...new Set(pendingNotesQuiz.questions.map((question) => question.topic))];
  const topicResources = Object.create(null);
  pendingNotesQuiz.questions.forEach((question) => {
    if (topicResources[question.topic]) return;
    topicResources[question.topic] = {
      title: question.sourceReference
        ? `Your notes · ${question.sourceReference}`
        : "Your uploaded notes",
      activity: `Review the excerpt from your notes, then explain the key idea in your own words.`,
      excerpt: question.sourceExcerpt,
    };
  });
  const domain = {
    key,
    label: `Notes quiz: ${pendingNotesQuiz.subject}`,
    desc: "A reviewed quiz generated from your own notes. Study recommendations link back to source excerpts.",
    icon: "📝",
    topics,
    questions: pendingNotesQuiz.questions.map((question) => [
      question.topic,
      question.question,
      question.options,
      question.answerIndex,
    ]),
    topicResources,
  };

  user.customDomains = Array.isArray(user.customDomains) ? user.customDomains : [];
  user.customDomains.push(domain);
  domains[key] = domain;
  try {
    saveUser();
  } catch (error) {
    user.customDomains.pop();
    delete domains[key];
    $("notesStatus").textContent = error instanceof Error
      ? `Could not save this quiz locally: ${error.message}`
      : "Could not save this quiz locally.";
    return;
  }

  const selectedDomain = key;
  pendingNotesQuiz = null;
  $("notesReview").classList.add("hidden");
  $("notesForm").reset();
  renderDomains();
  startAssessment(selectedDomain);
}

function discardGeneratedQuiz() {
  pendingNotesQuiz = null;
  $("notesReview").classList.add("hidden");
  $("notesStatus").textContent = "The generated quiz was discarded.";
}

function getAssessmentQuestion(domain, index) {
  const question = domain.questions[index];
  return Array.isArray(question)
    ? {
        topic: question[0],
        prompt: question[1],
        options: question[2],
        answerIndex: question[3],
      }
    : question;
}

function startAssessment(name) {
  const domain = domains[name];
  if (!domain || !Array.isArray(domain.questions) || domain.questions.length === 0) {
    toast("This assessment is unavailable. Choose a valid subject.");
    return;
  }
  currentDomain = name;
  qIndex = 0;
  answers = Array(domain.questions.length).fill(null);
  $("assessDomain").textContent = (domain.label || name).toLocaleUpperCase();
  renderQuestion();
  showPage("assessment");
}

function renderQuestion() {
  const questions = domains[currentDomain]?.questions || [];
  if (!questions.length) {
    toast("This assessment has no questions.");
    showPage("domains");
    return;
  }
  const question = getAssessmentQuestion(domains[currentDomain], qIndex);
  $("qCount").textContent = `Question ${qIndex + 1} of ${questions.length}`;
  $("qTopic").textContent = question.topic;
  $("qProgress").style.width = `${((qIndex + 1) / questions.length) * 100}%`;
  $("qText").textContent = question.prompt;
  $("options").innerHTML = question.options
    .map(
      (option, index) => `
        <button class="option ${answers[qIndex] === index ? "selected" : ""}" type="button" data-answer="${index}">
          <span class="letter">${"ABCD"[index]}</span>${escapeHtml(option)}
        </button>`,
    )
    .join("");
  $("options").querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer)));
  });
  $("prevBtn").disabled = qIndex === 0;
  $("prevBtn").style.opacity = qIndex === 0 ? ".45" : "1";
  const lastQuestion = qIndex === questions.length - 1;
  $("nextBtn").classList.toggle("hidden", lastQuestion);
  $("submitBtn").classList.toggle("hidden", !lastQuestion);
}

function moveQuestion(direction) {
  const length = domains[currentDomain]?.questions.length || 0;
  qIndex = Math.max(0, Math.min(length - 1, qIndex + direction));
  renderQuestion();
}

function submitAssessment() {
  const questions = domains[currentDomain]?.questions || [];
  const unanswered = answers.filter((answer) => answer === null).length;
  if (unanswered) {
    toast(`Please answer all questions. ${unanswered} remaining.`);
    return;
  }

  const topicStats = Object.create(null);
  questions.forEach((_, index) => {
    const question = getAssessmentQuestion(domains[currentDomain], index);
    const stats = topicStats[question.topic] || { correct: 0, total: 0 };
    stats.total += 1;
    if (answers[index] === question.answerIndex) stats.correct += 1;
    topicStats[question.topic] = stats;
  });
  const topics = Object.fromEntries(
    Object.entries(topicStats).map(([topic, stats]) => {
      const score = Math.round((stats.correct / stats.total) * 100);
      return [topic, { correct: score >= 60, score }];
    }),
  );
  const correct = questions.reduce(
    (count, question, index) =>
      count + (answers[index] === getAssessmentQuestion(domains[currentDomain], index).answerIndex ? 1 : 0),
    0,
  );
  const result = {
    domain: currentDomain,
    domainLabel: domains[currentDomain].label || currentDomain,
    score: Math.round((correct / questions.length) * 100),
    correct,
    questionCount: questions.length,
    weak: Object.entries(topics)
      .filter(([, evidence]) => evidence.score < 60)
      .map(([topic]) => topic),
    topics,
    date: new Date().toLocaleDateString(),
  };
  lastResult = result;
  user.history = Array.isArray(user.history) ? user.history : [];
  user.history.push(result);
  try {
    saveUser();
  } catch (error) {
    user.history.pop();
    toast(error instanceof Error ? `Could not save your result: ${error.message}` : "Could not save your result locally.");
    return;
  }
  renderResults(result);
  showPage("results");
}

const originalNotesRenderDashboard = renderDashboard;
renderDashboard = function () {
  originalNotesRenderDashboard();
  const history = user?.history || [];
  $("activity").innerHTML = history.length
    ? history
        .slice(-4)
        .reverse()
        .map((attempt) => {
          const label =
            domains[attempt.domain]?.label || attempt.domainLabel || attempt.domain;
          return `<p>✓ <b>${escapeHtml(label)}</b> · ${Number(attempt.score) || 0}% <span class="muted">· ${escapeHtml(attempt.date || "")}</span></p>`;
        })
        .join("")
    : "No assessments yet. Choose a programming domain or create a quiz from your notes.";
};

function renderHistory() {
  const history = user?.history || [];
  $("historyContent").innerHTML = history.length
    ? `<table style="width:100%;border-collapse:collapse;text-align:left">
        <tr><th style="padding:10px">Subject</th><th>Date</th><th>Score</th><th>Focus topics</th></tr>
        ${history
          .slice()
          .reverse()
          .map((attempt) => {
            const label =
              domains[attempt.domain]?.label || attempt.domainLabel || attempt.domain;
            const focus = Array.isArray(attempt.weak) ? attempt.weak.join(", ") : "None";
            return `<tr style="border-top:1px solid var(--line)">
              <td style="padding:12px 10px">${escapeHtml(label)}</td>
              <td>${escapeHtml(attempt.date || "")}</td>
              <td><b>${Number(attempt.score) || 0}%</b></td>
              <td>${escapeHtml(focus || "None")}</td>
            </tr>`;
          })
          .join("")}
      </table>`
    : '<div class="empty"><h3>No assessment history yet</h3><p class="muted">Your completed assessments will appear here.</p></div>';
}

const originalNotesLogout = logout;
logout = function () {
  pendingNotesQuiz = null;
  $("notesReview")?.classList.add("hidden");
  $("notesQuestionList")?.replaceChildren();
  Object.keys(domains)
    .filter((key) => key.startsWith("notes-"))
    .forEach((key) => delete domains[key]);
  originalNotesLogout();
  renderDomains();
};

createNotesQuizPage();
restoreCustomDomains();
renderDomains();
if (user) renderDashboard();
