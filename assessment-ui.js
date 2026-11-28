
// ==========================================
// LEARNMATE AI - PREMIUM ASSESSMENT v9.2
// ==========================================

(() => {

    const assessmentPage =
        document.getElementById("assessment");

    const assessmentCard =
        assessmentPage.querySelector(".card");

    assessmentCard.classList.add(
        "premium-assessment"
    );

    // Create professional assessment header

    const header = document.createElement("div");

    header.className = "assessment-premium-header";

    header.innerHTML = `
        <div class="assessment-header-icon">
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.7">
                <rect x="5" y="4"
                      width="14" height="17" rx="2"/>
                <path d="M9 4V2h6v2"/>
                <path d="m8 13 3 3 5-6"/>
            </svg>
        </div>

        <div>
            <h2>Adaptive Assessment</h2>
            <p>Python Programming · Diagnostic test</p>
        </div>

        <div id="assessment-completion">
            0% complete
        </div>
    `;

    assessmentCard.prepend(header);

    const oldEyebrow =
        assessmentCard.querySelector(".eyebrow");

    if (oldEyebrow) {
        oldEyebrow.hidden = true;
    }

    // Upgrade existing answer buttons

    function decorateAnswerButtons() {

        const answers =
            document.querySelectorAll("#answers .answer");

        answers.forEach((button, index) => {

            const answerText = button.textContent;

            button.replaceChildren();

            const letter = document.createElement("span");

            letter.className = "answer-letter";

            letter.textContent =
                String.fromCharCode(65 + index);

            const content = document.createElement("span");

            content.className = "answer-content";

            content.textContent = answerText;

            const status = document.createElement("span");

            status.className = "answer-status";

            button.append(letter, content, status);

        });

    }

    // Preserve original question rendering

    const originalRenderQuestion = renderQuestion;

    renderQuestion = function () {

        originalRenderQuestion();

        decorateAnswerButtons();

        updateAssessmentCompletion();

    };

    // Update percentage

    function updateAssessmentCompletion() {

        const completed =
            currentQuestion + (answered ? 1 : 0);

        const percentage = Math.round(
            completed / questions.length * 100
        );

        document.getElementById(
            "assessment-completion"
        ).textContent = `${percentage}% complete`;

    }

    // Preserve original answer checking

    const originalCheckAnswer = checkAnswer;

    checkAnswer = function (selectedIndex) {

        if (answered) return;

        originalCheckAnswer(selectedIndex);

        const buttons =
            document.querySelectorAll("#answers .answer");

        buttons.forEach(button => {

            const status =
                button.querySelector(".answer-status");

            if (!status) return;

            if (button.classList.contains("correct")) {

                status.textContent =
                    "✓ Correct answer";

            } else if (
                button.classList.contains("incorrect")
            ) {

                status.textContent =
                    "✕ Your answer";

            }

        });

        const feedback =
            document.getElementById("feedback");

        const explanation =
            feedback.querySelector("p");

        if (explanation) {

            const panel =
                document.createElement("div");

            panel.className =
                "premium-explanation";

            const title =
                document.createElement("h3");

            title.textContent =
                "ⓘ Answer explanation";

            explanation.before(panel);

            panel.append(title, explanation);

        }

        const insight = feedback.querySelector(
            ".adaptive-feedback"
        );

        if (insight) {

            const title =
                document.createElement("strong");

            title.className = "insight-title";

            title.textContent =
                "✦ Adaptive learning insight";

            insight.prepend(title);

        }

        updateAssessmentCompletion();

    };

    // Update version

    const version = document.querySelector(
        ".sidebar-footer p"
    );

    if (version) {

        version.textContent =
            "LearnMate AI v9.2";

    }

    console.log(
        "LearnMate Premium Assessment v9.2 loaded."
    );

})();
