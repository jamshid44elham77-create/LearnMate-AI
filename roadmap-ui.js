
// ==========================================
// LEARNMATE AI - PREMIUM ROADMAP v9.3
// ==========================================

(() => {

    const topicInfo = {

        "Data Types": {
            icon: "&lt;/&gt;",
            color: "violet",
            concepts: [
                "Variables",
                "Strings",
                "Integers",
                "Booleans"
            ]
        },

        "Conditions": {
            icon: "◇",
            color: "blue",
            concepts: [
                "If",
                "Elif",
                "Else",
                "Comparisons"
            ]
        },

        "Loops": {
            icon: "↻",
            color: "cyan",
            concepts: [
                "For loops",
                "While loops",
                "Range",
                "Iteration"
            ]
        },

        "Lists": {
            icon: "☷",
            color: "pink",
            concepts: [
                "Indexing",
                "Slicing",
                "Append",
                "Collections"
            ]
        },

        "Functions": {
            icon: "{ }",
            color: "orange",
            concepts: [
                "Parameters",
                "Return values",
                "Arguments",
                "Reusable code"
            ]
        }

    };

    let selectedTopic = null;

    // Replace the roadmap presentation.
    // Existing assessment data remains unchanged.

    renderRoadmap = function () {

        const container = document.getElementById(
            "roadmap-content"
        );

        container.replaceChildren();

        const latest = latestAttempt();

        const performance = getTopicPerformance(latest);

        const ordered = [...performance].sort(
            (a, b) => a.percentage - b.percentage
        );

        const reviewCount = performance.filter(
            item => item.needsReview
        ).length;

        const assessedCount = performance.filter(
            item => item.total > 0
        ).length;

        const overallScore = latest
            ? Math.round(
                latest.score / latest.total * 100
            )
            : null;

        // Roadmap summary banner

        const summary = document.createElement("div");

        summary.className = "roadmap-banner";

        summary.innerHTML = `
            <div class="roadmap-banner-content">

                <span class="roadmap-eyebrow">
                    YOUR PERSONALIZED PATH
                </span>

                <h2>Every concept is a step forward.</h2>

                <p>
                    ${
                        latest
                        ? `Your latest assessment identifies
                           ${reviewCount} topics for review.`
                        : "Complete an assessment to personalize your learning path."
                    }
                </p>

                <button class="primary"
                        id="roadmap-assessment-btn">
                    ${
                        latest
                        ? "Retake Assessment"
                        : "Start Assessment"
                    } →
                </button>

            </div>

            <div class="roadmap-score-circle">

                <strong>
                    ${
                        overallScore === null
                        ? "—"
                        : overallScore + "%"
                    }
                </strong>

                <span>Latest accuracy</span>

            </div>
        `;

        container.appendChild(summary);

        summary.querySelector("button")
            .addEventListener("click", startAssessment);

        // Summary statistics

        const stats = document.createElement("div");

        stats.className = "roadmap-stat-grid";

        stats.innerHTML = `
            <div class="roadmap-stat">
                <span>Learning modules</span>
                <strong>5</strong>
            </div>

            <div class="roadmap-stat">
                <span>Topics assessed</span>
                <strong>${assessedCount}/5</strong>
            </div>

            <div class="roadmap-stat">
                <span>Topics for review</span>
                <strong>${reviewCount}</strong>
            </div>
        `;

        container.appendChild(stats);

        // Main roadmap layout

        const workspace = document.createElement("div");

        workspace.className = "roadmap-workspace";

        workspace.innerHTML = `
            <div class="roadmap-timeline">

                <div class="roadmap-section-title">
                    <h2>Your learning journey</h2>
                    <p>
                        Select a module to explore its lesson.
                    </p>
                </div>

                <div id="roadmap-nodes"></div>

            </div>

            <aside id="roadmap-detail-panel"></aside>
        `;

        container.appendChild(workspace);

        if (!ordered.some(
            item => item.topic === selectedTopic
        )) {
            selectedTopic = ordered[0].topic;
        }

        const nodes = document.getElementById(
            "roadmap-nodes"
        );

        function renderNodes() {

            nodes.replaceChildren();

            ordered.forEach((item, index) => {

                const info = topicInfo[item.topic];

                const node = document.createElement("div");

                node.className = "roadmap-node";

                const status = !item.total
                    ? "Not assessed"
                    : item.needsReview
                        ? "Needs practice"
                        : "Assessment passed";

                node.innerHTML = `
                    <div class="roadmap-step
                        ${item.total && !item.needsReview
                            ? "step-passed"
                            : ""}">
                        ${index + 1}
                    </div>

                    <button class="roadmap-module
                        ${selectedTopic === item.topic
                            ? "selected"
                            : ""}"
                        aria-pressed="${
                            selectedTopic === item.topic
                        }">

                        <div class="roadmap-module-icon
                                    ${info.color}">
                            ${info.icon}
                        </div>

                        <div class="roadmap-module-content">

                            <span class="module-number">
                                MODULE 0${index + 1}
                            </span>

                            <h3>${item.topic}</h3>

                            <p>${status}</p>

                            <div class="roadmap-mini-progress">
                                <div style="width:
                                    ${item.percentage}%">
                                </div>
                            </div>

                        </div>

                        <div class="roadmap-module-score">
                            ${item.total
                                ? item.percentage + "%"
                                : "—"}
                        </div>

                    </button>
                `;

                node.querySelector("button")
                    .addEventListener("click", () => {

                        selectedTopic = item.topic;

                        renderNodes();

                        renderDetails(item);

                        if (
                            window.innerWidth <= 1000
                        ) {
                            document.getElementById(
                                "roadmap-detail-panel"
                            ).scrollIntoView({
                                block: "nearest"
                            });
                        }

                    });

                nodes.appendChild(node);

            });
        }

        // Selected lesson detail panel

        function renderDetails(item) {

            const panel = document.getElementById(
                "roadmap-detail-panel"
            );

            const info = topicInfo[item.topic];

            const lesson = lessons[item.topic];

            const index = ordered.findIndex(
                entry => entry.topic === item.topic
            );

            panel.innerHTML = `
                <div class="roadmap-detail-card">

                    <div class="roadmap-detail-art
                                ${info.color}">

                        <span class="detail-art-label">
                            PYTHON LEARNING MODULE
                        </span>

                        <div class="detail-art-icon">
                            ${info.icon}
                        </div>

                    </div>

                    <div class="roadmap-detail-body">

                        <span class="module-number">
                            MODULE 0${index + 1}
                        </span>

                        <h2>${item.topic}</h2>

                        <p class="detail-description">
                            ${lesson.description}
                        </p>

                        <div class="roadmap-accuracy">

                            <div>
                                <span>Assessment accuracy</span>

                                <strong>
                                    ${item.total
                                        ? item.percentage + "%"
                                        : "Not assessed"}
                                </strong>
                            </div>

                            <div class="roadmap-mini-progress">
                                <div style="width:
                                    ${item.percentage}%">
                                </div>
                            </div>

                        </div>

                        <h3>Key concepts</h3>

                        <div class="concept-tags">

                            ${info.concepts.map(
                                concept =>
                                    `<span>${concept}</span>`
                            ).join("")}

                        </div>

                        <h3>Learning material</h3>

                        <button class="roadmap-lesson-button">
                            ▷ View Python Lesson
                        </button>

                        <pre id="roadmap-lesson-example"
                             hidden></pre>

                        <div class="roadmap-practice-box">

                            <h3>Ready to practice?</h3>

                            <p>
                                Receive a personalized exercise
                                based on your learning profile.
                            </p>

                            <button class="primary"
                                    id="roadmap-practice-btn">
                                ✦ Practice with AI
                            </button>

                        </div>

                    </div>

                </div>
            `;

            const example = panel.querySelector(
                "#roadmap-lesson-example"
            );

            example.textContent = lesson.example;

            const lessonButton = panel.querySelector(
                ".roadmap-lesson-button"
            );

            lessonButton.addEventListener("click", () => {

                example.hidden = !example.hidden;

                lessonButton.textContent = example.hidden
                    ? "▷ View Python Lesson"
                    : "△ Hide Python Lesson";

            });

            panel.querySelector(
                "#roadmap-practice-btn"
            ).addEventListener("click", () => {

                showPage("tutor");

                const accuracy = item.total
                    ? `My assessment accuracy is
                       ${item.percentage}%.`
                    : "I have not been assessed yet.";

                chatInput.value =
                    `Teach me Python ${item.topic}. ` +
                    accuracy +
                    " Give me one suitable practice exercise " +
                    "and guide me with hints.";

                chatInput.focus();

            });

        }

        renderNodes();

        renderDetails(
            ordered.find(
                item => item.topic === selectedTopic
            )
        );

    };

    // Update page title and version

    pageTitles.roadmap = "My Learning Roadmap";

    const version = document.querySelector(
        ".sidebar-footer p"
    );

    if (version) {

        version.textContent =
            "LearnMate AI v9.3";

    }

    renderRoadmap();

    console.log(
        "LearnMate Premium Roadmap v9.3 loaded."
    );

})();
