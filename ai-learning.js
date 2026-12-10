const masteryThreshold = LearnMateMasteryModel.thresholds.practice;
const performanceStyles = {
  "Needs practice": { className: "weak", color: "#e56b7b" },
  Developing: { className: "average", color: "#e6ad49" },
  Strong: { className: "strong", color: "#20a47b" },
};
const learningResources = {
  "C Programming": {
    "Variables and Data Types": {
      title: "C data types · Programiz",
      url: "https://www.programiz.com/c-programming/c-data-types",
      activity: "Declare an integer, a decimal and a character; print each with its correct format specifier.",
    },
    Operators: {
      title: "C operators · Programiz",
      url: "https://www.programiz.com/c-programming/c-operators",
      activity: "Evaluate arithmetic, comparison and logical expressions, including 7 % 3.",
    },
    "Conditional Statements": {
      title: "C if...else and switch · Programiz",
      url: "https://www.programiz.com/c-programming/c-if-else-statement",
      activity: "Write a switch statement that selects an action from three menu choices.",
    },
    Loops: {
      title: "C for loop · Programiz",
      url: "https://www.programiz.com/c-programming/c-for-loop",
      activity: "Trace a loop by hand, then write one that prints the numbers 1 through 10.",
    },
    Arrays: {
      title: "C arrays · Programiz",
      url: "https://www.programiz.com/c-programming/c-arrays",
      activity: "Create an array of five values and find its minimum and maximum.",
    },
    Strings: {
      title: "C strings · Programiz",
      url: "https://www.programiz.com/c-programming/c-strings",
      activity: "Walk through a string until its null terminator and count its characters.",
    },
    Pointers: {
      title: "C pointers · Programiz",
      url: "https://www.programiz.com/c-programming/c-pointers",
      activity: "Print a variable's address, then use a pointer to read and update its value.",
    },
    Functions: {
      title: "C functions · Programiz",
      url: "https://www.programiz.com/c-programming/c-functions",
      activity: "Declare, define and call a function that returns the larger of two numbers.",
    },
    "Structures and Unions": {
      title: "C structures · Programiz",
      url: "https://www.programiz.com/c-programming/c-structures",
      activity: "Define a Student structure and access two of its fields.",
    },
    "Dynamic Memory Allocation": {
      title: "C dynamic memory allocation · Programiz",
      url: "https://www.programiz.com/c-programming/c-dynamic-memory-allocation",
      activity: "Allocate an integer array, use it, and release it with free.",
    },
  },
  "Java Programming": {
    "Variables and Data Types": {
      title: "Java variables and primitive types · Programiz",
      url: "https://www.programiz.com/java-programming/variables-primitive-data-types",
      activity: "Choose appropriate primitive types for a count, a price and a true/false flag.",
    },
    "Classes and Objects": {
      title: "Java classes and objects · Programiz",
      url: "https://www.programiz.com/java-programming/class-objects",
      activity: "Create a Book class and instantiate two objects with different titles.",
    },
    Constructors: {
      title: "Java constructors · Programiz",
      url: "https://www.programiz.com/java-programming/constructors",
      activity: "Add a constructor that initializes two fields when an object is created.",
    },
    Inheritance: {
      title: "Java inheritance · Programiz",
      url: "https://www.programiz.com/java-programming/inheritance",
      activity: "Extend a base class and call one inherited method from the subclass.",
    },
    Polymorphism: {
      title: "Java polymorphism · Programiz",
      url: "https://www.programiz.com/java-programming/polymorphism",
      activity: "Override one method and explain which implementation runs at runtime.",
    },
    Abstraction: {
      title: "Java abstract classes · Programiz",
      url: "https://www.programiz.com/java-programming/abstract-classes-methods",
      activity: "Create an abstract Shape class and implement its area method in a subclass.",
    },
    Interfaces: {
      title: "Java interfaces · Programiz",
      url: "https://www.programiz.com/java-programming/interfaces",
      activity: "Define an interface and implement it in a small class.",
    },
    "Exception Handling": {
      title: "Java exceptions · Programiz",
      url: "https://www.programiz.com/java-programming/exceptions",
      activity: "Handle invalid numeric input with a try/catch block.",
    },
    Packages: {
      title: "Java packages and imports · Programiz",
      url: "https://www.programiz.com/java-programming/packages-import",
      activity: "Place a class in a named package and import it from another class.",
    },
    Collections: {
      title: "Java collections · Programiz",
      url: "https://www.programiz.com/java-programming/collections",
      activity: "Use a Set to store values while preventing duplicates.",
    },
  },
  "Web Development": {
    HTML: {
      title: "Basic HTML syntax · MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax",
      activity: "Build a short page with a heading, paragraph and semantic section.",
    },
    CSS: {
      title: "CSS color property · MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color",
      activity: "Style a heading's text color and check contrast against its background.",
    },
    JavaScript: {
      title: "JavaScript let statement · MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let",
      activity: "Declare a block-scoped variable with let and update its value.",
    },
    "DOM Manipulation": {
      title: "Document.getElementById() · MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById",
      activity: "Select an element by ID and update its text from a button click.",
    },
    "Responsive Web Design": {
      title: "Responsive design · MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
      activity: "Add a media query and check the layout at a narrow viewport width.",
    },
    "React Basics": {
      title: "Writing markup with JSX · React",
      url: "https://react.dev/learn/writing-markup-with-jsx",
      activity: "Write a JSX heading and render a value from a JavaScript variable.",
    },
    Components: {
      title: "Your first component · React",
      url: "https://react.dev/learn/your-first-component",
      activity: "Build and reuse a small function component in two places.",
    },
    "Props and State": {
      title: "State: a component's memory · React",
      url: "https://react.dev/learn/state-a-components-memory",
      activity: "Use state to make a button update a visible counter.",
    },
    "API Integration": {
      title: "Using the Fetch API · MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
      activity: "Fetch sample JSON and display one field after handling a failed response.",
    },
    "Frontend Development": {
      title: "Your first website · MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website",
      activity: "Build a page with semantic structure, styling and one interactive control.",
    },
  },
  "Data Structures and Algorithms": {
    Arrays: {
      title: "Array data structure · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/array-data-structure/",
      activity: "Traverse an array once to find its minimum and maximum values.",
    },
    "Linked Lists": {
      title: "Linked list data structure · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/data-structures/linked-list/",
      activity: "Draw three linked nodes and trace how to insert a node at the head.",
    },
    Stacks: {
      title: "Stack data structure · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/stack-data-structure/",
      activity: "Simulate push and pop operations and record the top after each step.",
    },
    Queues: {
      title: "Queue data structure · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/queue-data-structure/",
      activity: "Simulate enqueue and dequeue operations using a short list of values.",
    },
    "Searching Algorithms": {
      title: "Binary search · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/binary-search/",
      activity: "Trace binary search on a sorted list and record each search interval.",
    },
    "Sorting Algorithms": {
      title: "Bubble sort · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/bubble-sort-algorithm/",
      activity: "Trace adjacent swaps on five numbers and count the passes.",
    },
    Recursion: {
      title: "Recursion · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/recursion/",
      activity: "Write a recursive countdown and identify its base case.",
    },
    Trees: {
      title: "Binary tree data structure · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/binary-tree-data-structure/",
      activity: "Draw a small binary tree and label its root, parent and leaf nodes.",
    },
    "Binary Search Trees": {
      title: "Binary search tree · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/binary-search-tree-data-structure/",
      activity: "Insert five values into a BST and verify the left/right ordering rule.",
    },
    "Time and Space Complexity": {
      title: "Asymptotic analysis · GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/analysis-of-algorithms-set-1-asymptotic-analysis/",
      activity: "Compare the number of operations in a single loop and a nested loop.",
    },
  },
};

function getLearningResource(domain, topic) {
  const resource =
    learningResources[domain]?.[topic] ||
    domains[domain]?.topicResources?.[topic];
  if (!resource) {
    throw new Error(`No curated resource configured for ${domain}: ${topic}`);
  }
  return resource;
}

function getTopicEvidence(domain, topic) {
  return (user?.history || [])
    .filter((attempt) => attempt.domain === domain)
    .map((attempt) => attempt.topics?.[topic])
    .map((evidence) => {
      if (typeof evidence?.correct === "boolean") return evidence.correct;
      if (typeof evidence?.score === "number") return evidence.score >= 60;
      return null;
    })
    .filter((correct) => correct !== null);
}

function getPerformanceStyle(mastery) {
  const label = LearnMateMasteryModel.classifyPerformance(mastery);
  return { label, ...performanceStyles[label] };
}

function estimateMastery(domain, topic) {
  return LearnMateMasteryModel.estimateMastery(
    getTopicEvidence(domain, topic),
  );
}

function getFocusTopics(domain) {
  const questions = domains[domain]?.questions || [];
  return [...new Set(questions.map(([topic]) => topic))]
    .map((topic) => ({
      topic,
      mastery: estimateMastery(domain, topic),
      attempts: getTopicEvidence(domain, topic).length,
    }))
    .filter(({ mastery }) => mastery < masteryThreshold)
    .sort((a, b) => a.mastery - b.mastery);
}

function renderResults(result) {
  const domainLabel = domains[result.domain]?.label || result.domainLabel || result.domain;
  const questionCountValue =
    result.questionCount || domains[result.domain]?.questions.length || 10;
  $("resultSubtitle").textContent = `${domainLabel} · ${result.date}`;
  $("scoreNum").textContent = `${result.score}%`;
  $("scoreCircle").style.setProperty("--score", `${result.score * 3.6}deg`);
  $("correctNum").textContent = result.correct;
  $("incorrectNum").textContent = questionCountValue - result.correct;
  const questionCount = document.querySelector(
    "#results .result-hero .statrow .stat:last-child b",
  );
  if (questionCount) questionCount.textContent = questionCountValue;
  $("resultTitle").textContent =
    result.score >= 80
      ? "Excellent progress!"
      : result.score >= 60
        ? "Good effort — keep practicing!"
        : "A great starting point for growth.";
  const topicMasteries = Object.keys(result.topics).map((topic) =>
    estimateMastery(result.domain, topic),
  );
  const averageMastery = topicMasteries.length
    ? topicMasteries.reduce((sum, mastery) => sum + mastery, 0) /
        topicMasteries.length
    : 0;
  const overallStyle = getPerformanceStyle(averageMastery);
  $("resultFeedback").textContent =
    `Your quiz score measures this attempt. Across assessment history, the model classifies your overall performance as ${overallStyle.label} (${Math.round(averageMastery * 100)}% estimated mastery).`;

  $("topicResults").innerHTML = Object.entries(result.topics)
    .map(([topic, evidence]) => {
      const mastery = estimateMastery(result.domain, topic);
      const percent = Math.round(mastery * 100);
      const style = getPerformanceStyle(mastery);
      return `<div class="topic-row"><span>${escapeHtml(topic)}<small class="tag ${style.className}" style="display:inline-block;margin-top:5px">${style.label}</small></span><div class="progress"><span style="width:${percent}%;background:${style.color}"></span></div><b>${percent}%</b></div><p class="small muted" style="margin:-8px 0 12px 4px">Estimated mastery · latest answer ${evidence.correct ? "correct" : "incorrect"}</p>`;
    })
    .join("");

  const focusTopics = getFocusTopics(result.domain);
  $("resultPriorities").innerHTML = `<div class="notice" style="margin-top:0"><b>AI/ML technique: Bayesian Knowledge Tracing</b><br>The model classifies each topic as Needs practice (&lt;60%), Developing (60–79%), or Strong (&ge;80%) from an approximate mastery probability. Recommendations prioritize Needs practice topics. This experimental model runs locally and is not a validated grade.</div>${
    focusTopics.length
      ? focusTopics
          .map(
            ({ topic, mastery }) =>
              `<p><span class="tag weak">PRACTICE NEXT</span> <b>${escapeHtml(topic)}</b> <span class="small muted">· ${Math.round(mastery * 100)}% estimated mastery</span></p>`,
          )
          .join("")
      : '<p class="success notice">Your estimated mastery is at least 60% for every assessed topic. Retest later to keep the estimates current.</p>'
  }`;
}

function renderPlan() {
  const history = user?.history || [];
  if (!history.length) {
    $("planContent").innerHTML =
      '<div class="panel empty"><h3>Your personalized plan will appear here</h3><p class="muted">Complete an assessment to let the mastery model estimate your topic strengths.</p><button class="btn primary" onclick="showPage(\'domains\')">Take your first assessment</button></div>';
    return;
  }

  const latest = history[history.length - 1];
  const domainLabel = domains[latest.domain]?.label || latest.domain;
  const domainQuestions = domains[latest.domain]?.questions || [];
  const topicMasteries = [
    ...new Set(domainQuestions.map(([topic]) => topic)),
  ].map((topic) => ({
    topic,
    mastery: estimateMastery(latest.domain, topic),
    attempts: getTopicEvidence(latest.domain, topic).length,
  }));
  const schedule = LearnMateMasteryModel.createStudySchedule(topicMasteries);
  if (!schedule.sessions.length) {
    $("planContent").innerHTML =
      '<div class="panel"><h3>A study plan is not available yet</h3><p class="muted">Retake an assessment to collect topic-level results and build your plan.</p><button class="btn primary" onclick="startAssessment(\'' +
      escapeHtml(latest.domain) +
      "')\">Retake assessment</button></div>";
    return;
  }

  const cards = schedule.topicSessions
    .map(({ day, topic, mastery }, index) => {
      const resource = getLearningResource(latest.domain, topic);
      const style = getPerformanceStyle(mastery);
      const attempts = topicMasteries.find(
        (entry) => entry.topic === topic,
      ).attempts;
      const sessionLabel =
        schedule.mode === "focus" ? `PRIORITY ${index + 1}` : "REVIEW";
      return `
        <div class="card plan-item">
          <div class="feature-icon">${day}</div>
          <div style="flex:1">
            <span class="tag ${schedule.mode === "focus" ? "weak" : "average"}">DAY ${day} · ${sessionLabel}</span>
            <span class="tag ${style.className}">${style.label}</span>
            <h3>${escapeHtml(topic)}</h3>
            <p class="muted">${escapeHtml(resource.activity)}</p>
            <p class="small"><b>30-minute session:</b> Spend 15 minutes reviewing the resource and 15 minutes completing the practice activity.</p>
            <p class="small"><b>Why this topic?</b> Estimated mastery is ${Math.round(mastery * 100)}% from ${attempts} ${attempts === 1 ? "attempt" : "attempts"}.</p>
            ${
              resource.url
                ? `<a class="resource" href="${resource.url}" target="_blank" rel="noopener">${escapeHtml(resource.title)} ↗</a>`
                : `<details><summary class="resource">${escapeHtml(resource.title)}</summary><p class="small muted">${escapeHtml(resource.excerpt)}</p></details>`
            }
          </div>
        </div>`;
    })
    .join("");
  const reviewDay = schedule.topicSessions.length + 1;
  const retestDay = reviewDay + 1;
  const scheduledTopicNames = schedule.reviewTopics
    .map((topic) => escapeHtml(topic))
    .join(", ");
  const focusDescription =
    schedule.mode === "focus"
      ? `${schedule.topicSessions.length} topics need practice. Work through one 30-minute session each day, starting with the lowest mastery estimate.`
      : "No topics are currently below the practice threshold. Review the three lowest mastery estimates to keep them fresh.";

  $("planContent").innerHTML = `
    <div class="panel" style="margin-bottom:17px">
      <div class="qtop"><div><b>${escapeHtml(domainLabel)} daily study plan</b><p class="muted small">30 minutes a day · generated from your latest assessment on ${escapeHtml(latest.date)}</p></div><span class="tag ${schedule.mode === "focus" ? "weak" : "average"}">${schedule.topicSessions.length} ${schedule.mode === "focus" ? "focus" : "review"} topics</span></div>
      <div class="notice">${escapeHtml(focusDescription)} Bayesian Knowledge Tracing orders topics using approximate mastery estimates from your answer history. Session times are suggestions; adjust them to fit your availability. Your responses stay in this browser; treat these experimental estimates as a study aid, not a validated grade.</div>
    </div>
    <div class="plan-list">${cards}</div>
    <div class="card plan-item" style="margin-top:17px">
      <div class="feature-icon">${reviewDay}</div>
      <div style="flex:1">
        <span class="tag average">DAY ${reviewDay} · REVIEW</span>
        <h3>Recall and practise your topics</h3>
        <p class="muted">Spend 15 minutes recalling the key ideas without notes, then use 15 minutes to solve a mixed practice question for each topic.</p>
        <p class="small"><b>Topics:</b> ${scheduledTopicNames}</p>
      </div>
    </div>
    <div class="card plan-item" style="margin-top:13px">
      <div class="feature-icon">${retestDay}</div>
      <div style="flex:1">
        <span class="tag strong">DAY ${retestDay} · RETEST</span>
        <h3>Check your progress</h3>
        <p class="muted">Retake the ${escapeHtml(domainLabel)} assessment without notes. Your new answers will update the topic priorities in this plan.</p>
        <button class="btn primary" onclick="startAssessment('${latest.domain}')">Retake assessment →</button>
      </div>
    </div>`;
}

const originalRenderDashboard = renderDashboard;
renderDashboard = function () {
  originalRenderDashboard();
  const history = user?.history || [];
  const weakLabel = document.querySelector("#dashboard .grid .card:nth-child(3) p");
  if (weakLabel) {
    weakLabel.textContent = history.length
      ? "Prioritized by your mastery estimates"
      : "Take an assessment to build your mastery estimates";
  }
  if (history.length) {
    $("dashWeak").textContent = getFocusTopics(history[history.length - 1].domain)
      .length;
  }
};

function describeAIModel() {
  const lead = document.querySelector(".hero .lead");
  if (lead) {
    lead.textContent +=
      " A transparent Bayesian Knowledge Tracing model adapts topic priorities as you practice.";
  }

  const preview = document.querySelector(".preview .mock");
  if (preview) {
    preview.innerHTML = `
      <div class="mock-head"><span>How LearnMate works</span><span class="pill">3 steps</span></div>
      <div class="preview-steps">
        <div class="preview-step">
          <span class="stepnum">1</span>
          <div><b>Choose your material</b><p>Pick a built-in programming quiz or use your own notes.</p></div>
        </div>
        <div class="preview-step">
          <span class="stepnum">2</span>
          <div><b>Check your understanding</b><p>Answer a short set of topic-focused questions.</p></div>
        </div>
        <div class="preview-step">
          <span class="stepnum">3</span>
          <div><b>Get a focused next step</b><p>Follow daily study sessions for your lowest-mastery topics.</p></div>
        </div>
      </div>`;
  }

  const steps = document.querySelectorAll(".steps .card");
  if (steps.length >= 4) {
    steps[2].querySelector("h3").textContent = "Estimate topic mastery";
    steps[2].querySelector("p").textContent =
      "Bayesian Knowledge Tracing learns from your answers across attempts.";
    steps[3].querySelector("h3").textContent = "Practice and update";
    steps[3].querySelector("p").textContent =
      "Your next study priorities change as your mastery estimates improve.";
  }

  document.querySelectorAll(".grid .card").forEach((card) => {
    const heading = card.querySelector("h3");
    if (heading?.textContent === "Weak Topic Detection") {
      const icon = card.querySelector(".feature-icon");
      if (icon) icon.textContent = "🧠";
      heading.textContent = "AI Performance Classification";
      const description = card.querySelector("p");
      if (description) {
        description.textContent =
          "Bayesian Knowledge Tracing classifies topic mastery and adapts recommendations from your assessment history.";
      }
    }
  });
}

function saveUser() {
  if (!user) return;
  const profile = {
    name: user.name,
    history: Array.isArray(user.history) ? user.history : [],
    customDomains: Array.isArray(user.customDomains) ? user.customDomains : [],
  };
  user = profile;
  localStorage.setItem("lm_current", JSON.stringify(profile));
  localStorage.removeItem("lm_users");
}

function register(event) {
  event.preventDefault();
  const name = $("regName").value.trim();
  if (!name) {
    $("signupMsg").innerHTML =
      '<div class="notice">Enter a display name to continue.</div>';
    return;
  }
  user = { name, history: [], customDomains: [] };
  saveUser();
  showPage("dashboard");
}

function login(event) {
  event.preventDefault();
  $("loginMsg").innerHTML =
    '<div class="notice">LearnMate has no accounts or password sign-in. Create a local learner profile or use the demo profile.</div>';
}

function demoLogin() {
  user = { name: "Demo learner", history: [], customDomains: [] };
  saveUser();
  showPage("dashboard");
}

function logout() {
  user = null;
  localStorage.removeItem("lm_current");
  localStorage.removeItem("lm_users");
  showPage("home");
}

function configurePrivacyFirstProfiles() {
  const nicknameLabel = $("regName").previousElementSibling;
  nicknameLabel.textContent = "Nickname";
  $("regName").placeholder = "e.g. Alex";
  $("regName").autocomplete = "nickname";
  document.querySelectorAll("#signup form .field").forEach((field) => {
    if (!field.querySelector("#regName")) field.remove();
  });
  $("signup").querySelector("h1").textContent = "Create a learner profile";
  $("signup").querySelector(".muted").textContent =
    "Choose a nickname to start. No account or contact details are needed.";
  $("signup").querySelector(".notice").textContent =
    "Your nickname, learning history and generated quiz stay in this browser. Notes are sent to Google Gemini only after consent. Use a nickname and remove sensitive information.";
  $("signup").querySelector(".small.muted").textContent =
    "You can clear your local profile and learning history at any time.";

  $("login").querySelector("form").remove();
  $("login").querySelector("h1").textContent = "Continue learning privately";
  $("login").querySelector(".muted").textContent =
    "No password, email, or online account is used in this prototype.";
  $("login").querySelector(".notice").textContent =
    "Create a local learner profile or start with a demo profile. Saved progress stays on this device.";
  $("login").querySelector(".btn.secondary").textContent =
    "Continue with demo profile";
  $("logoutBtn").textContent = "Clear local data";

  const dashboard = $("dashboard");
  const privacyNotice = document.createElement("div");
  privacyNotice.className = "notice";
  privacyNotice.textContent =
    "Privacy-first prototype: use a nickname. Assessment answers, generated quizzes and excerpts are stored only in this browser; clear local data to erase them.";
  dashboard.insertBefore(privacyNotice, dashboard.children[1]);

  localStorage.removeItem("lm_users");
  const savedProfile = localStorage.getItem("lm_current");
  if (!savedProfile) return;

  let saved;
  try {
    saved = JSON.parse(savedProfile);
  } catch {
    localStorage.removeItem("lm_current");
    user = null;
    showPage("home");
    toast("The saved learner profile could not be read and was cleared.");
    return;
  }

  if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
    localStorage.removeItem("lm_current");
    user = null;
    showPage("home");
    toast("The saved learner profile was invalid and has been cleared.");
    return;
  }
  user = {
    name: typeof saved.name === "string" && saved.name.trim()
      ? saved.name.trim()
      : "Learner",
    history: Array.isArray(saved.history) ? saved.history : [],
    customDomains: Array.isArray(saved.customDomains)
      ? saved.customDomains
      : [],
  };
  saveUser();
  showPage("dashboard");
}

configurePrivacyFirstProfiles();
describeAIModel();
