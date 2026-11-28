
// ==========================================
// LEARNMATE AI - VERSION 2.0
// ==========================================

// 1. Python Learning Content

const lessons = {

    "Data Types": {
        description:
            "Learn the differences between strings, integers, floats and boolean values.",

        example:
            'name = "Alex"\nage = 18\nprice = 9.99\nis_student = True',

        hint:
            "Text inside quotation marks is a string. What data type do you think 42 belongs to?"
    },

    "Conditions": {
        description:
            "Learn how programs make decisions using if, elif and else statements.",

        example:
            'age = 18\n\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',

        hint:
            "An if statement runs its code when a condition is True. What happens if the condition is False?"
    },

    "Loops": {
        description:
            "Practice repeating instructions with for loops, while loops and range().",

        example:
            'for i in range(5):\n    print(i)',

        hint:
            "range(5) produces numbers from 0 to 4. Can you predict how many times print() will execute?"
    },

    "Lists": {
        description:
            "Learn how to create lists, access elements and use list methods.",

        example:
            'fruits = ["apple", "banana", "orange"]\nprint(fruits[0])\nfruits.append("mango")',

        hint:
            "Python list indexes start at zero. Which index would you use to access the second element?"
    },

    "Functions": {
        description:
            "Learn how to create reusable functions with parameters and return values.",

        example:
            'def add(a, b):\n    return a + b\n\nprint(add(3, 5))',

        hint:
            "A function groups reusable instructions. What do you think add(3, 5) returns?"
    }
};

// 2. Assessment Questions

const questions = [

    {
        question: "Which value is a Python string?",
        options: ["25", "True", '"Hello"', "3.14"],
        correct: 2,
        topic: "Data Types",
        explanation:
            "Strings represent text and are enclosed in quotation marks."
    },

    {
        question: "Which keyword starts a conditional statement?",
        options: ["when", "check", "condition", "if"],
        correct: 3,
        topic: "Conditions",
        explanation:
            "Python uses if to evaluate a condition."
    },

    {
        question: "How many times does a loop over range(5) run?",
        options: ["5", "4", "6", "1"],
        correct: 0,
        topic: "Loops",
        explanation:
            "range(5) produces five numbers, from 0 to 4."
    },

    {
        question: "What is the result of len([1, 2, 3])?",
        options: ["1", "2", "3", "4"],
        correct: 2,
        topic: "Lists",
        explanation:
            "len() returns the number of items in a collection."
    },

    {
        question: "Which keyword defines a Python function?",
        options: ["function", "def", "func", "define"],
        correct: 1,
        topic: "Functions",
        explanation:
            "Python uses def to define functions."
    }

];

// 3. Application State and Local Storage

const STORAGE_KEY = "learnmate-v2-history";

let history = [];

try {
    const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (Array.isArray(saved)) {
        history = saved;
    }
} catch (error) {
    console.warn("Could not load saved progress.");
}

let currentQuestion = 0;
let currentResults = [];
let answered = false;
let quizActive = false;

const topics = Object.keys(lessons);

function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(history)
        );
    } catch (error) {
        console.warn("Could not save progress.");
    }
}

// 4. Navigation

const pageTitles = {
    dashboard: "Dashboard",
    assessment: "Diagnostic Assessment",
    roadmap: "Learning Roadmap",
    tutor: "AI Tutor",
    progress: "My Progress"
};

function showPage(pageName) {

    document.querySelectorAll(".page").forEach(page => {
        page.hidden = true;
    });

    document.getElementById(pageName).hidden = false;

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    document.getElementById("page-title").textContent =
        pageTitles[pageName];

    if (pageName === "dashboard") {
        updateDashboard();
    }

    if (pageName === "roadmap") {
        renderRoadmap();
    }

    if (pageName === "progress") {
        renderProgress();
    }

    window.scrollTo(0, 0);
}

document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", () => {

        if (button.dataset.page === "assessment") {

            if (quizActive) {
                showPage("assessment");
            } else {
                startAssessment();
            }

        } else {

            showPage(button.dataset.page);

        }
    });
});

// 5. Start Assessment

document.getElementById("start-assessment")
    .addEventListener("click", startAssessment);

function startAssessment() {

    currentQuestion = 0;
    currentResults = [];
    quizActive = true;

    showPage("assessment");
    renderQuestion();
}

// 6. Display Questions

const nextButton = document.getElementById("next-btn");

function renderQuestion() {

    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("quiz-progress").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("quiz-fill").style.width =
        `${(currentQuestion + 1) / questions.length * 100}%`;

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("feedback").textContent = "";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Assessment"
            : "Next Question →";

    const container = document.getElementById("answers");

    container.replaceChildren();

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        container.appendChild(button);

    });
}

// 7. Check Answers

function checkAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];

    const correct = selectedIndex === q.correct;

    currentResults.push({
        topic: q.topic,
        correct: correct
    });

    const buttons = document.querySelectorAll(".answer");

    buttons.forEach(button => {
        button.disabled = true;
    });

    buttons[q.correct].classList.add("correct");

    if (!correct) {
        buttons[selectedIndex].classList.add("incorrect");
    }

    document.getElementById("feedback").textContent =
        (correct ? "Correct! " : "Not quite. ") +
        q.explanation;

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        renderQuestion();
    } else {
        finishAssessment();
    }

});

// 8. Save Assessment Results

function finishAssessment() {

    quizActive = false;
    nextButton.disabled = true;

    const score = currentResults.filter(
        result => result.correct
    ).length;

    const attempt = {
        date: new Date().toISOString(),
        score: score,
        total: questions.length,
        results: [...currentResults]
    };

    history.push(attempt);

    saveProgress();

    updateDashboard();

    showPage("roadmap");
}

function latestAttempt() {

    return history.length > 0
        ? history[history.length - 1]
        : null;
}

// 9. Dashboard Statistics

function updateDashboard() {

    const latest = latestAttempt();

    document.getElementById("stat-score").textContent =
        latest
            ? `${Math.round(latest.score / latest.total * 100)}%`
            : "—";

    document.getElementById("stat-mastered").textContent =
        latest ? latest.score : 0;

    document.getElementById("stat-weak").textContent =
        latest ? latest.total - latest.score : "—";

    document.getElementById("stat-attempts").textContent =
        history.length;

    renderTopicProgress("dashboard-topics");
}

// 10. Topic Progress Bars

function renderTopicProgress(containerId) {

    const container = document.getElementById(containerId);

    container.replaceChildren();

    const latest = latestAttempt();

    topics.forEach(topic => {

        const result = latest
            ? latest.results.find(item => item.topic === topic)
            : null;

        const percentage = result && result.correct ? 100 : 0;

        const row = document.createElement("div");
        row.className = "topic-row";

        const label = document.createElement("div");
        label.className = "topic-label";

        const name = document.createElement("span");
        name.textContent = topic;

        const status = document.createElement("span");

        status.textContent = !result
            ? "Not assessed"
            : result.correct
                ? "Passed"
                : "Needs review";

        label.append(name, status);

        const bar = document.createElement("div");
        bar.className = "progress-bar";

        const fill = document.createElement("div");
        fill.style.width = `${percentage}%`;

        bar.appendChild(fill);

        row.append(label, bar);

        container.appendChild(row);

    });
}

// 11. Personalized Learning Roadmap

function renderRoadmap() {

    const container =
        document.getElementById("roadmap-content");

    container.replaceChildren();

    const latest = latestAttempt();

    if (!latest) {

        const message = document.createElement("p");

        message.className = "card";
        message.textContent =
            "Complete your first assessment to receive a personalized learning roadmap.";

        container.appendChild(message);

        return;
    }

    const weakTopics = latest.results
        .filter(result => !result.correct)
        .map(result => result.topic);

    const summary = document.createElement("div");

    summary.className = "card content-card";

    const percentage = Math.round(
        latest.score / latest.total * 100
    );

    summary.textContent =
        `Your latest score: ${percentage}%. ` +
        (weakTopics.length
            ? "Start with the recommended topics below."
            : "You passed all five topics in this assessment!");

    container.appendChild(summary);

    const recommendedTopics =
        weakTopics.length ? weakTopics : topics;

    recommendedTopics.forEach((topic, index) => {

        const lesson = lessons[topic];

        const card = document.createElement("article");

        card.className = "card lesson-card";

        const title = document.createElement("h3");
        title.textContent = `${index + 1}. ${topic}`;

        const description = document.createElement("p");
        description.textContent = lesson.description;

        const example = document.createElement("pre");
        example.className = "lesson-example";
        example.textContent = lesson.example;
        example.hidden = true;

        const button = document.createElement("button");
        button.className = "primary";
        button.textContent = "View Lesson";

        button.addEventListener("click", () => {

            example.hidden = !example.hidden;

            button.textContent = example.hidden
                ? "View Lesson"
                : "Hide Lesson";

        });

        card.append(title, description, button, example);

        container.appendChild(card);

    });
}



// 12. Improved AI Tutor - Version 5.0

const chatForm =
    document.getElementById("chat-form");

const chatInput =
    document.getElementById("chat-input");

const chatMessages =
    document.getElementById("chat-messages");

const sendButton =
    chatForm.querySelector("button");

const clearChatButton =
    document.getElementById("clear-chat");

let isGenerating = false;

// Store conversation memory

let conversationHistory = [];

// Safe inline Markdown formatting

function appendInlineFormatting(element, text) {

    const parts = text.split(/(\*\*.+?\*\*|`[^`]+`)/g);

    parts.forEach(part => {

        if (
            part.startsWith("**") &&
            part.endsWith("**") &&
            part.length > 4
        ) {

            const strong = document.createElement("strong");

            strong.textContent = part.slice(2, -2);

            element.appendChild(strong);

        } else if (
            part.startsWith("`") &&
            part.endsWith("`")
        ) {

            const code = document.createElement("code");

            code.textContent = part.slice(1, -1);

            element.appendChild(code);

        } else {

            element.appendChild(
                document.createTextNode(part)
            );

        }

    });
}

// Safe Markdown display

function renderMarkdown(container, text) {

    container.replaceChildren();

    const parts = text.split("```");

    parts.forEach((part, index) => {

        // Display programming code blocks

        if (index % 2 === 1) {

            const pre = document.createElement("pre");

            const code = document.createElement("code");

            code.textContent = part.replace(
                /^[a-zA-Z0-9_+-]+\r?\n/,
                ""
            ).trimEnd();

            pre.appendChild(code);

            container.appendChild(pre);

            return;
        }

        // Display ordinary text and lists

        const lines = part.split("\n");

        let currentList = null;

        lines.forEach(rawLine => {

            const line = rawLine.trim();

            if (!line) {
                currentList = null;
                return;
            }

            const heading = line.match(/^(#{1,6})\s+(.+)/);

            if (heading) {

                currentList = null;

                const title = document.createElement("h3");

                appendInlineFormatting(title, heading[2]);

                container.appendChild(title);

                return;
            }

            const bullet = line.match(/^[-*]\s+(.+)/);

            const numbered = line.match(/^\d+\.\s+(.+)/);

            if (bullet || numbered) {

                const tag = bullet ? "UL" : "OL";

                if (
                    !currentList ||
                    currentList.tagName !== tag
                ) {

                    currentList =
                        document.createElement(tag.toLowerCase());

                    container.appendChild(currentList);

                }

                const item = document.createElement("li");

                appendInlineFormatting(
                    item,
                    bullet ? bullet[1] : numbered[1]
                );

                currentList.appendChild(item);

                return;
            }

            currentList = null;

            const paragraph =
                document.createElement("p");

            appendInlineFormatting(paragraph, line);

            container.appendChild(paragraph);

        });

    });
}

// Display messages

function addMessage(text, sender) {

    const message = document.createElement("div");

    message.className = `message ${sender}`;

    if (sender === "bot") {
        renderMarkdown(message, text);
    } else {
        message.textContent = text;
    }

    chatMessages.appendChild(message);

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

    return message;
}

// Communicate with backend

async function getAIResponse(message) {

    const latest = latestAttempt();

    const weakTopics = latest
        ? latest.results
            .filter(result => !result.correct)
            .map(result => result.topic)
        : [];

    const score = latest
        ? Math.round(latest.score / latest.total * 100)
        : null;

    const response = await fetch(
        "http://127.0.0.1:3000/api/tutor",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                message,

                weakTopics,

                score,

                conversation:
                    conversationHistory.slice(-8)

            }),

            signal: AbortSignal.timeout(130000)
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error || "Connection failed."
        );
    }

    return data.reply;
}

// Handle student messages

chatForm.addEventListener("submit", async event => {

    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message || isGenerating) return;

    if (message.length > 2000) {

        addMessage(
            "Please enter a shorter question.",
            "bot"
        );

        return;
    }

    isGenerating = true;

    addMessage(message, "user");

    chatInput.value = "";

    chatInput.disabled = true;

    sendButton.disabled = true;

    clearChatButton.disabled = true;

    sendButton.textContent = "Thinking...";

    const loadingMessage = addMessage(
        "Preparing your explanation...",
        "bot"
    );

    loadingMessage.classList.add(
        "typing-indicator"
    );

    try {

        const reply = await getAIResponse(message);

        conversationHistory.push({

            role: "user",

            content: message

        });

        conversationHistory.push({

            role: "assistant",

            content: reply

        });

        conversationHistory =
            conversationHistory.slice(-8);

        renderMarkdown(loadingMessage, reply);

    } catch (error) {

        loadingMessage.textContent =
            "Connection error: " + error.message;

    } finally {

        loadingMessage.classList.remove(
            "typing-indicator"
        );

        isGenerating = false;

        chatInput.disabled = false;

        sendButton.disabled = false;

        clearChatButton.disabled = false;

        sendButton.textContent = "Send";

        chatInput.focus();

        chatMessages.scrollTop =
            chatMessages.scrollHeight;

    }

});

// Start a new conversation

clearChatButton.addEventListener("click", () => {

    if (isGenerating) return;

    conversationHistory = [];

    chatMessages.replaceChildren();

    addMessage(
        "Hello! I'm your LearnMate AI tutor. " +
        "What would you like to learn about Python today?",
        "bot"
    );

    chatInput.focus();

});



// 13. Progress and Assessment History

function renderProgress() {

    renderTopicProgress("progress-topics");

    const container = document.getElementById("history");

    container.replaceChildren();

    if (history.length === 0) {

        const message = document.createElement("p");

        message.className = "muted";
        message.textContent =
            "No assessments completed yet.";

        container.appendChild(message);

        return;
    }

    [...history].reverse().forEach(attempt => {

        const row = document.createElement("div");
        row.className = "history-row";

        const date = document.createElement("span");

        date.textContent =
            new Date(attempt.date).toLocaleString();

        const score = document.createElement("strong");

        score.textContent =
            `${attempt.score}/${attempt.total} — ` +
            `${Math.round(attempt.score / attempt.total * 100)}%`;

        row.append(date, score);

        container.appendChild(row);

    });
}

// 14. Reset Progress

document.getElementById("reset-progress")
    .addEventListener("click", () => {

        const confirmed = confirm(
            "Are you sure you want to delete your saved learning progress?"
        );

        if (!confirmed) return;

        history = [];

        saveProgress();

        updateDashboard();
        renderProgress();

    });

// 15. Initialize Application

updateDashboard();
showPage("dashboard");
