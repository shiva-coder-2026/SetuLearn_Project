const studyResources = [
  {
    id: "res-ncert",
    title: "NCERT Free E-Textbooks & Study Plan",
    category: "School Basics",
    summary: "Access free official school textbooks and organize chapter-wise study notes.",
    points: [
      "Download chapter PDFs one by one during off-peak hours to save mobile data.",
      "Make short bullet notes after each chapter for quick revision.",
      "Always verify class and subject before downloading."
    ],
    linkText: "Visit NCERT ePathshala",
    url: "https://epathshala.nic.in/"
  },
  {
    id: "res-digital",
    title: "Digital & Computer Literacy Starter",
    category: "Digital Skills",
    summary: "Learn safe internet habits, file organization, and basic computer concepts.",
    points: [
      "Keep study files in clear folders with meaningful names.",
      "Never share passwords or OTPs with unknown callers or links.",
      "Practice typing and basic document/spreadsheet skills regularly."
    ],
    linkText: "Explore freeCodeCamp",
    url: "https://www.freecodecamp.org/"
  },
  {
    id: "res-stem",
    title: "Math & Science Concept Practice",
    category: "STEM Practice",
    summary: "Build strong fundamentals in math and science through step-by-step practice.",
    points: [
      "Focus on understanding why a formula or concept works before memorizing.",
      "Solve 5-10 practice questions daily rather than cramming at the end.",
      "Write down doubts and ask a teacher, peer, or mentor."
    ],
    linkText: "Explore Khan Academy",
    url: "https://www.khanacademy.org/"
  }
];

const opportunities = [
  {
    id: "opp-stem",
    title: "Free Coding & STEM Learning Tracks",
    category: "Tech & Coding",
    summary: "Zero-cost self-paced learning platforms and open student programs.",
    points: [
      "Check age and student level requirements on each platform before enrolling.",
      "Prefer free learning tracks with hands-on projects over paid certificates.",
      "Save your project links and learning notes in your own portfolio."
    ],
    linkText: "Visit freeCodeCamp",
    url: "https://www.freecodecamp.org/"
  },
  {
    id: "opp-nsp",
    title: "National Scholarship Portal (NSP)",
    category: "Scholarships",
    summary: "Official government portal for checking student scholarship schemes and guidelines.",
    points: [
      "Check scheme-specific eligibility, income/merit rules, and deadlines carefully.",
      "Keep required academic and identity documents ready before applying.",
      "Apply only through official portals and avoid paid agents."
    ],
    linkText: "Visit National Scholarship Portal",
    url: "https://scholarships.gov.in/"
  },
  {
    id: "opp-mentor",
    title: "Structured Self-Study & Career Readiness",
    category: "Mentorship",
    summary: "Practical tips for building consistency, communication, and real project proof.",
    points: [
      "Set a realistic weekly study target that fits your school/college schedule.",
      "Build small real projects to show what you can actually create.",
      "Keep track of all sources and references you use in your work."
    ],
    linkText: "Visit UNICEF Education",
    url: "https://www.unicef.org/education"
  }
];

const quizQuestions = [
  {
    question: "Why is a 'Lite Mode' helpful on a low-bandwidth connection?",
    options: [
      "It reduces heavy visual clutter so pages load faster with less data",
      "It permanently deletes files from the computer",
      "It increases video file sizes"
    ],
    correctIndex: 0,
    explanation: "Lite Mode keeps text clear while avoiding heavy styling/assets, helping pages load faster on limited data."
  },
  {
    question: "What is a smart habit when downloading study PDFs on limited mobile data?",
    options: [
      "Downloading only the needed chapters and organizing them in folders",
      "Downloading random large files without checking what you need",
      "Leaving everything in unsorted downloads with no names"
    ],
    correctIndex: 0,
    explanation: "Downloading only needed chapters and organizing them saves both mobile data and time."
  },
  {
    question: "Before applying for any scholarship or student program, what should you do first?",
    options: [
      "Check official eligibility rules, deadlines, and required details",
      "Pay an unknown person who promises guaranteed selection",
      "Ignore the eligibility criteria completely"
    ],
    correctIndex: 0,
    explanation: "Always check official eligibility rules and deadlines directly from trusted sources."
  },
  {
    question: "Which practice helps you stay safe online while studying or filling forms?",
    options: [
      "Never sharing OTPs or passwords and checking website addresses carefully",
      "Clicking every unknown link in messages",
      "Using the exact same weak password everywhere"
    ],
    correctIndex: 0,
    explanation: "Protecting OTPs/passwords and verifying official links are basic digital safety habits."
  },
  {
    question: "Why is building small projects and keeping a clear list of sources important?",
    options: [
      "It gives real proof of your work and credits the sources you used",
      "It stops you from testing your code",
      "It makes your files harder to understand later"
    ],
    correctIndex: 0,
    explanation: "Real projects show practical skills, and listing sources keeps your work honest and verifiable."
  }
];

// --- App State (Saved in localStorage) ---
const SAVED_KEY = "setulearn_saved_ids";
const TASKS_KEY = "setulearn_study_tasks";

let savedIds = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
let studyTasks = JSON.parse(localStorage.getItem(TASKS_KEY) || "[]");
let activeCategory = "All";
let searchQuery = "";

function persistSaved() {
  localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
}

function persistTasks() {
  localStorage.setItem(TASKS_KEY, JSON.stringify(studyTasks));
}

function getAllItems() {
  return [...studyResources, ...opportunities];
}

function findItemById(id) {
  return getAllItems().find((item) => item.id === id);
}

function toggleSavedItem(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((itemId) => itemId !== id);
  } else {
    savedIds.push(id);
  }
  persistSaved();
  renderSavedSection();
  renderResources();
  renderOpportunities();
}

// --- Detail Box ---
function showDetails(item) {
  const panel = document.getElementById("detail-panel");
  const badge = document.getElementById("detail-badge");
  const title = document.getElementById("detail-title");
  const summary = document.getElementById("detail-summary");
  const points = document.getElementById("detail-points");
  const link = document.getElementById("detail-link");

  if (!panel || !item) return;

  badge.textContent = item.category;
  title.textContent = item.title;
  summary.textContent = item.summary;
  points.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join("");
  link.textContent = item.linkText;
  link.href = item.url;

  panel.classList.remove("hidden");
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function setupDetailClose() {
  const panel = document.getElementById("detail-panel");
  const closeBtn = document.getElementById("close-detail");
  if (!panel || !closeBtn) return;

  closeBtn.addEventListener("click", () => {
    panel.classList.add("hidden");
  });
}

// --- Card Builder ---
function buildCardHtml(item, actionLabel) {
  const isSaved = savedIds.includes(item.id);
  return `
    <article class="item-card">
      <div>
        <span class="badge">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </div>
      <div class="card-actions">
        <button type="button" class="action-btn detail-trigger" data-id="${item.id}">
          ${actionLabel}
        </button>
        <button type="button" class="save-btn ${isSaved ? "saved" : ""}" data-save-id="${item.id}">
          ${isSaved ? "Saved" : "Save"}
        </button>
      </div>
    </article>
  `;
}

function attachCardEvents(container) {
  container.querySelectorAll(".detail-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = findItemById(btn.getAttribute("data-id"));
      if (item) showDetails(item);
    });
  });

  container.querySelectorAll(".save-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleSavedItem(btn.getAttribute("data-save-id"));
    });
  });
}

// --- Saved Section ---
function renderSavedSection() {
  const container = document.getElementById("saved-cards");
  if (!container) return;

  const savedItems = savedIds.map(findItemById).filter(Boolean);
  if (savedItems.length === 0) {
    container.innerHTML = `<p class="empty-msg">No items saved yet. Click "Save" on any guide or scholarship card to keep it here.</p>`;
    return;
  }

  container.innerHTML = savedItems.map((item) => buildCardHtml(item, "Open Details")).join("");
  attachCardEvents(container);
}

// --- Export Saved List (.txt) & Print Summary ---
function setupSavedExportAndPrint() {
  const exportBtn = document.getElementById("export-saved-btn");
  const printBtn = document.getElementById("print-summary-btn");

  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const savedItems = savedIds.map(findItemById).filter(Boolean);
      const lines = ["SetuLearn - Saved Study Guides & Scholarships", "==========================================", ""];

      if (savedItems.length === 0) {
        lines.push("No saved guides or scholarships.");
      } else {
        savedItems.forEach((item, index) => {
          lines.push(`${index + 1}. [${item.category}] ${item.title}`);
          lines.push(`   Summary: ${item.summary}`);
          lines.push(`   Link: ${item.url}`);
          lines.push("");
        });
      }

      if (studyTasks.length > 0) {
        lines.push("Daily Study Checklist:");
        studyTasks.forEach((task) => {
          lines.push(`- [${task.done ? "x" : " "}] ${task.text}`);
        });
      }

      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "SetuLearn_Saved_Summary.txt";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
}

// --- Search & Render Study Resources ---
function matchesSearch(item) {
  if (!searchQuery.trim()) return true;
  const q = searchQuery.toLowerCase();
  return (
    item.title.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q) ||
    item.summary.toLowerCase().includes(q)
  );
}

function renderResources() {
  const container = document.getElementById("resource-cards");
  if (!container) return;

  const filtered = studyResources.filter(matchesSearch);
  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty-msg">No matching study guides found.</p>`;
    return;
  }

  container.innerHTML = filtered.map((item) => buildCardHtml(item, "Explore Guide")).join("");
  attachCardEvents(container);
}

// --- Filter & Render Scholarships ---
function renderFilterButtons() {
  const filterBar = document.getElementById("filter-buttons");
  if (!filterBar) return;

  const categories = ["All", ...new Set(opportunities.map((op) => op.category))];

  filterBar.innerHTML = categories
    .map(
      (category) => `
      <button
        type="button"
        class="filter-btn ${category === activeCategory ? "active" : ""}"
        data-category="${category}"
      >
        ${category}
      </button>
    `
    )
    .join("");

  filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      renderFilterButtons();
      renderOpportunities();
    });
  });
}

function renderOpportunities() {
  const container = document.getElementById("opportunity-cards");
  if (!container) return;

  const filtered = opportunities.filter((op) => {
    const categoryMatch = activeCategory === "All" || op.category === activeCategory;
    return categoryMatch && matchesSearch(op);
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty-msg">No matching scholarships or programs found.</p>`;
    return;
  }

  container.innerHTML = filtered.map((op) => buildCardHtml(op, "View Details")).join("");
  attachCardEvents(container);
}

function setupSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;

  input.addEventListener("input", () => {
    searchQuery = input.value;
    renderResources();
    renderOpportunities();
  });
}

// --- Daily Study Checklist ---
function renderTasks() {
  const list = document.getElementById("task-list");
  if (!list) return;

  if (studyTasks.length === 0) {
    list.innerHTML = `<li class="empty-msg">No study goals added yet.</li>`;
    return;
  }

  list.innerHTML = studyTasks
    .map(
      (task) => `
      <li class="task-item">
        <label class="task-label">
          <input
            type="checkbox"
            class="task-check"
            data-task-id="${task.id}"
            ${task.done ? "checked" : ""}
          />
          <span class="task-text ${task.done ? "done" : ""}">${escapeHtml(task.text)}</span>
        </label>
        <button type="button" class="delete-task-btn" data-delete-id="${task.id}">
          Remove
        </button>
      </li>
    `
    )
    .join("");

  list.querySelectorAll(".task-check").forEach((box) => {
    box.addEventListener("change", () => {
      const id = box.getAttribute("data-task-id");
      const target = studyTasks.find((t) => t.id === id);
      if (target) {
        target.done = box.checked;
        persistTasks();
        renderTasks();
      }
    });
  });

  list.querySelectorAll(".delete-task-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-delete-id");
      studyTasks = studyTasks.filter((t) => t.id !== id);
      persistTasks();
      renderTasks();
    });
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function setupTaskForm() {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const clearCompletedBtn = document.getElementById("clear-completed-btn");
  const resetAllBtn = document.getElementById("reset-tasks-btn");

  if (form && input) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;

      studyTasks.push({
        id: "task-" + Date.now(),
        text,
        done: false
      });
      persistTasks();
      input.value = "";
      renderTasks();
    });
  }

  if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener("click", () => {
      studyTasks = studyTasks.filter((t) => !t.done);
      persistTasks();
      renderTasks();
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener("click", () => {
      if (studyTasks.length === 0) return;
      studyTasks = [];
      persistTasks();
      renderTasks();
    });
  }
}

// --- Quiz ---
function renderQuiz() {
  const quizBox = document.getElementById("quiz-box");
  if (!quizBox) return;

  const questionsHtml = quizQuestions
    .map(
      (q, qIndex) => `
      <div class="quiz-question">
        <p>${qIndex + 1}. ${q.question}</p>
        ${q.options
          .map(
            (opt, oIndex) => `
            <label class="quiz-option">
              <input
                type="radio"
                name="question-${qIndex}"
                value="${oIndex}"
              />
              ${opt}
            </label>
          `
          )
          .join("")}
      </div>
    `
    )
    .join("");

  quizBox.innerHTML = `
    <form id="quiz-form">
      ${questionsHtml}
      <button id="submit-quiz" type="submit">Check Score</button>
    </form>
    <div id="quiz-result" aria-live="polite"></div>
  `;

  const form = document.getElementById("quiz-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let score = 0;
    const notes = [];

    quizQuestions.forEach((q, qIndex) => {
      const selected = form.querySelector(`input[name="question-${qIndex}"]:checked`);
      const chosen = selected ? Number(selected.value) : -1;

      if (chosen === q.correctIndex) {
        score += 1;
        notes.push(`Q${qIndex + 1}: Correct - ${q.explanation}`);
      } else {
        notes.push(`Q${qIndex + 1}: Needs review - ${q.explanation}`);
      }
    });

    const resultEl = document.getElementById("quiz-result");
    resultEl.innerHTML = `
      <p>Your Score: ${score} / ${quizQuestions.length}</p>
      <ul>${notes.map((n) => `<li>${n}</li>`).join("")}</ul>
    `;
  });
}

// --- Lite Mode ---
function setupLiteMode() {
  const toggleBtn = document.getElementById("lite-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const isLite = document.body.classList.toggle("lite-mode");
    toggleBtn.setAttribute("aria-pressed", String(isLite));
    toggleBtn.textContent = isLite ? "Lite Mode: ON" : "Lite Mode: OFF";
  });
}

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
  renderSavedSection();
  renderResources();
  renderFilterButtons();
  renderOpportunities();
  renderTasks();
  renderQuiz();
  setupSavedExportAndPrint();
  setupSearch();
  setupTaskForm();
  setupLiteMode();
  setupDetailClose();
});