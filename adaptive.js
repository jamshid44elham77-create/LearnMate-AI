
// ==========================================
// LEARNMATE AI - ADAPTIVE ENGINE v5.1
// ==========================================

const QUESTIONS_PER_TOPIC = 3;

const TOTAL_ADAPTIVE_QUESTIONS =
    topics.length * QUESTIONS_PER_TOPIC;

const difficultyNames = {
    1: "Beginner",
    2: "Intermediate",
    3: "Advanced"
};

let topicDifficulty = {};
let usedQuestions = new Set();

// Configure the existing assessment length.

questions.length = TOTAL_ADAPTIVE_QUESTIONS;

// Shuffle answer options.

function shuffleOptions(question) {

    const options = question.options.map(
        (text, index) => ({
            text,
            correct: index === question.correct
        })
    );

    for (let i = options.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [options[i], options[j]] =
            [options[j], options[i]];

    }

    return {
        ...question,
        options: options.map(option => option.text),
        correct: options.findIndex(option => option.correct)
    };
}

// Reset adaptive assessment.

function resetAdaptiveEngine() {

    topicDifficulty = {};

    topics.forEach(topic => {
        topicDifficulty[topic] = 1;
    });

    usedQuestions = new Set();

}

// Choose an appropriate question.

function selectAdaptiveQuestion(topic, difficulty) {

    let available = QUESTION_BANK.filter(question =>
        question.topic === topic &&
        question.difficulty === difficulty &&
        !usedQuestions.has(question)
    );

    if (!available.length) {

        available = QUESTION_BANK.filter(question =>
            question.topic === topic &&
            !usedQuestions.has(question)
        );

    }

    if (!available.length) {
        throw new Error("No unused questions available.");
    }

    const selected = available[
        Math.floor(Math.random() * available.length)
    ];

    usedQuestions.add(selected);

    return shuffleOptions(selected);
}

// ==========================================
// ADAPTIVE QUESTION DISPLAY
// ==========================================

renderQuestion = function () {

    if (currentQuestion === 0) {
        resetAdaptiveEngine();
    }

    answered = false;

    const topic =
        topics[currentQuestion % topics.length];

    const difficulty = topicDifficulty[topic];

    const question =
        selectAdaptiveQuestion(topic, difficulty);

    questions[currentQuestion] = question;

    document.getElementById("quiz-progress").textContent =
        `Question ${currentQuestion + 1} of ${TOTAL_ADAPTIVE_QUESTIONS}`;

    document.getElementById("quiz-fill").style.width =
        `${currentQuestion / TOTAL_ADAPTIVE_QUESTIONS * 100}%`;

    document.getElementById("question").textContent =
        question.question;

    document.getElementById("feedback").textContent = "";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === TOTAL_ADAPTIVE_QUESTIONS - 1
            ? "Finish Assessment"
            : "Next Question →";

    // Display topic and difficulty.

    let meta = document.getElementById("adaptive-meta");

    if (!meta) {

        meta = document.createElement("div");

        meta.id = "adaptive-meta";

        document.getElementById("question")
            .before(meta);

    }

    meta.replaceChildren();

    const topicLabel = document.createElement("span");

    topicLabel.className = "question-topic";
    topicLabel.textContent = topic;

    const difficultyLabel = document.createElement("span");

    difficultyLabel.className =
        `difficulty-badge level-${question.difficulty}`;

    difficultyLabel.textContent =
        difficultyNames[question.difficulty];

    meta.append(topicLabel, difficultyLabel);

    // Display answer options.

    const container = document.getElementById("answers");

    container.replaceChildren();

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer";

        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        container.appendChild(button);

    });
};

// ==========================================
// ADAPTIVE ANSWER CHECKING
// ==========================================

checkAnswer = function (selectedIndex) {

    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];

    const correct = selectedIndex === question.correct;

    currentResults.push({

        topic: question.topic,

        difficulty: question.difficulty,

        correct: correct

    });

    // Increase or decrease topic difficulty.

    const nextDifficulty = correct
        ? Math.min(3, question.difficulty + 1)
        : Math.max(1, question.difficulty - 1);

    topicDifficulty[question.topic] = nextDifficulty;

    const buttons = document.querySelectorAll(".answer");

    buttons.forEach(button => {
        button.disabled = true;
    });

    buttons[question.correct].classList.add("correct");

    if (!correct) {
        buttons[selectedIndex].classList.add("incorrect");
    }

    const feedback =
        document.getElementById("feedback");

    const explanation = document.createElement("p");

    explanation.textContent =
        (correct ? "Correct! " : "Not quite. ") +
        question.explanation;

    const adaptation = document.createElement("div");

    adaptation.className =
        correct
            ? "adaptive-feedback positive"
            : "adaptive-feedback review";

    if (nextDifficulty > question.difficulty) {

        adaptation.textContent =
            `Your next ${question.topic} question will be more challenging.`;

    } else if (nextDifficulty < question.difficulty) {

        adaptation.textContent =
            `Your next ${question.topic} question will reinforce simpler concepts.`;

    } else {

        adaptation.textContent =
            `Recommended difficulty for ${question.topic}: ` +
            difficultyNames[nextDifficulty];

    }

    feedback.replaceChildren(explanation, adaptation);

    document.getElementById("quiz-fill").style.width =
        `${(currentQuestion + 1) / TOTAL_ADAPTIVE_QUESTIONS * 100}%`;

    nextButton.disabled = false;
};

// ==========================================
// TOPIC PERFORMANCE ANALYSIS
// ==========================================

function getTopicPerformance(attempt) {

    return topics.map(topic => {

        const results = attempt
            ? attempt.results.filter(
                result => result.topic === topic
            )
            : [];

        const correct = results.filter(
            result => result.correct
        ).length;

        const total = results.length;

        const percentage = total
            ? Math.round(correct / total * 100)
            : 0;

        const highestLevel = results.reduce(
            (level, result) => result.correct
                ? Math.max(level, result.difficulty || 1)
                : level,
            0
        );

        return {
            topic,
            correct,
            total,
            percentage,
            highestLevel,
            needsReview: total > 0 && percentage < 80
        };

    });
}

// ==========================================
// UPDATED DASHBOARD
// ==========================================

updateDashboard = function () {

    const latest = latestAttempt();

    const performance = getTopicPerformance(latest);

    document.getElementById("stat-score").textContent =
        latest
            ? `${Math.round(latest.score / latest.total * 100)}%`
            : "—";

    document.getElementById("stat-mastered").textContent =
        performance.filter(topic =>
            topic.total > 0 &&
            !topic.needsReview
        ).length;

    document.getElementById("stat-weak").textContent =
        latest
            ? performance.filter(topic => topic.needsReview).length
            : "—";

    document.getElementById("stat-attempts").textContent =
        history.length;

    renderTopicProgress("dashboard-topics");
};

// ==========================================
// IMPROVED PROGRESS BARS
// ==========================================

renderTopicProgress = function (containerId) {

    const container =
        document.getElementById(containerId);

    container.replaceChildren();

    const performance =
        getTopicPerformance(latestAttempt());

    performance.forEach(item => {

        const row = document.createElement("div");

        row.className = "topic-row";

        const label = document.createElement("div");

        label.className = "topic-label";

        const name = document.createElement("span");

        name.textContent = item.topic;

        const status = document.createElement("span");

        status.textContent = item.total
            ? `${item.correct}/${item.total} · ${item.percentage}%`
            : "Not assessed";

        label.append(name, status);

        const bar = document.createElement("div");

        bar.className = "progress-bar";

        const fill = document.createElement("div");

        fill.style.width = `${item.percentage}%`;

        fill.style.background =
            item.percentage >= 80
                ? "#22c55e"
                : item.percentage >= 50
                    ? "#f59e0b"
                    : "#8b5cf6";

        bar.appendChild(fill);

        const level = document.createElement("p");

        level.className = "topic-level";

        level.textContent = !item.total
            ? "Complete an assessment to begin."
            : item.highestLevel
                ? `Highest correct level: ${difficultyNames[item.highestLevel]}`
                : "Beginner practice recommended";

        row.append(label, bar, level);

        container.appendChild(row);

    });
};

// ==========================================
// PERSONALIZED LEARNING ROADMAP
// ==========================================

renderRoadmap = function () {

    const container =
        document.getElementById("roadmap-content");

    container.replaceChildren();

    const latest = latestAttempt();

    if (!latest) {

        const message = document.createElement("div");

        message.className = "card";

        message.textContent =
            "Complete an adaptive assessment to unlock your personalized learning roadmap.";

        container.appendChild(message);

        return;
    }

    const performance = getTopicPerformance(latest);

    const weakTopics = performance
        .filter(item => item.needsReview)
        .sort((a, b) => a.percentage - b.percentage);

    const summary = document.createElement("div");

    summary.className = "card content-card";

    const percentage = Math.round(
        latest.score / latest.total * 100
    );

    const title = document.createElement("h2");

    title.textContent =
        `Assessment Result: ${percentage}%`;

    const description = document.createElement("p");

    description.className = "muted";

    description.textContent = weakTopics.length
        ? `Your personalized roadmap prioritizes ${weakTopics.length} topics requiring additional practice.`
        : "Excellent result! Continue practicing more challenging exercises.";

    summary.append(title, description);

    container.appendChild(summary);

    const recommended =
        weakTopics.length ? weakTopics : performance;

    recommended.forEach((item, index) => {

        const lesson = lessons[item.topic];

        const card = document.createElement("article");

        card.className = "card lesson-card";

        const heading = document.createElement("h3");

        heading.textContent =
            `${index + 1}. ${item.topic}`;

        const details = document.createElement("p");

        details.textContent =
            `Assessment accuracy: ${item.percentage}%`;

        const lessonText = document.createElement("p");

        lessonText.textContent = lesson.description;

        const example = document.createElement("pre");

        example.className = "lesson-example";

        example.textContent = lesson.example;

        example.hidden = true;

        const actions = document.createElement("div");

        actions.className = "lesson-actions";

        const viewButton = document.createElement("button");

        viewButton.className = "secondary";

        viewButton.textContent = "View Lesson";

        viewButton.addEventListener("click", () => {

            example.hidden = !example.hidden;

            viewButton.textContent = example.hidden
                ? "View Lesson"
                : "Hide Lesson";

        });

        const tutorButton = document.createElement("button");

        tutorButton.className = "primary";

        tutorButton.textContent = "Practice with AI";

        tutorButton.addEventListener("click", () => {

            showPage("tutor");

            chatInput.value =
                `Teach me ${item.topic} based on my assessment ` +
                `accuracy of ${item.percentage}%. ` +
                "Give me one suitable practice exercise.";

            chatInput.focus();

        });

        actions.append(viewButton, tutorButton);

        card.append(
            heading,
            details,
            lessonText,
            actions,
            example
        );

        container.appendChild(card);

    });

    const retryButton = document.createElement("button");

    retryButton.className = "primary";

    retryButton.textContent = "Take Another Assessment";

    retryButton.addEventListener(
        "click",
        startAssessment
    );

    container.appendChild(retryButton);
};

// ==========================================
// AI PERSONALIZATION WITH ADAPTIVE RESULTS
// ==========================================

getAIResponse = async function (message) {

    const latest = latestAttempt();

    const performance = getTopicPerformance(latest);

    const weakTopics = performance
        .filter(item => item.needsReview)
        .map(item => item.topic);

    const score = latest
        ? Math.round(latest.score / latest.total * 100)
        : null;

    const learningProfile = latest
        ? performance.map(item =>
            `${item.topic}: ${item.percentage}% accuracy, ` +
            `highest correct difficulty: ${
                difficultyNames[item.highestLevel] || "Not established"
            }`
        ).join("\n")
        : "No assessment completed yet.";

    const response = await fetch(
        "http://127.0.0.1:3000/api/tutor",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                message:
                    "Student learning profile:\n" +
                    learningProfile +
                    "\n\nStudent question:\n" +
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
            data.error || "AI connection failed."
        );

    }

    return data.reply;
};

// Refresh the dashboard with the new analytics.

updateDashboard();

console.log("LearnMate Adaptive Engine v5.1 loaded.");
