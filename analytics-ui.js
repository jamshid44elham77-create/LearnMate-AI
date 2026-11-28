
// ==========================================
// LEARNMATE AI - PREMIUM ANALYTICS v9.5
// ==========================================

(() => {

    const topicChart =
        document.getElementById("topic-chart");

    const chartCard =
        topicChart.closest(".analytics-chart-card");

    // Create performance insights section

    const insights = document.createElement("section");

    insights.className = "premium-insights";

    chartCard.after(insights);

    const chartTitle = chartCard.querySelector("h2");

    chartTitle.textContent =
        "Topic Breakdown & Recommendations";

    // Detailed topic performance

    renderTopicChart = function () {

        topicChart.replaceChildren();

        insights.replaceChildren();

        const latest = latestAttempt();

        if (!latest) {

            topicChart.textContent =
                "Complete an assessment to view your analytics.";

            return;
        }

        const performance =
            getTopicPerformance(latest);

        const assessed = performance.filter(
            item => item.total > 0
        );

        if (!assessed.length) return;

        performance.forEach(item => {

            const incorrect =
                item.total - item.correct;

            const correctPercent = item.total
                ? item.correct / item.total * 100
                : 0;

            const incorrectPercent = item.total
                ? incorrect / item.total * 100
                : 0;

            const row =
                document.createElement("div");

            row.className =
                "premium-topic-breakdown";

            row.innerHTML = `
                <div class="breakdown-heading">

                    <h3>${item.topic}</h3>

                    <span>
                        ${
                            item.total
                            ? `${item.correct}/${item.total}
                               correct (${item.percentage}%)`
                            : "Not assessed"
                        }
                    </span>

                </div>

                <div class="breakdown-bar">

                    <div class="breakdown-correct"
                         style="width:${correctPercent}%">
                    </div>

                    <div class="breakdown-incorrect"
                         style="width:${incorrectPercent}%">
                    </div>

                </div>

                <div class="breakdown-legend">

                    <span class="correct-label">
                        ● ${item.correct} correct
                    </span>

                    <span class="incorrect-label">
                        ● ${incorrect} incorrect
                    </span>

                </div>
            `;

            topicChart.appendChild(row);

        });

        // Identify strongest and priority topics

        const strongest = [...assessed].sort(
            (a, b) => b.percentage - a.percentage
        )[0];

        const reviewTopics = assessed
            .filter(item => item.needsReview)
            .sort(
                (a, b) =>
                    a.percentage - b.percentage
            );

        const weakest =
            reviewTopics[0] || null;

        const overall = Math.round(
            latest.score / latest.total * 100
        );

        // Generate reliable recommendations from data

        let recommendation;

        if (overall >= 80) {

            recommendation =
                "Your latest assessment shows strong " +
                "overall accuracy. Continue reviewing " +
                "any missed concepts and practice " +
                "more challenging exercises.";

        } else if (overall >= 50) {

            recommendation =
                "You have established some Python " +
                "fundamentals. Focus on the topics " +
                "with the lowest accuracy.";

        } else {

            recommendation =
                "Your latest assessment suggests " +
                "reviewing fundamental concepts before " +
                "moving to more challenging exercises.";

        }

        insights.innerHTML = `
            <div class="insight-header">

                <div class="insight-icon">✦</div>

                <div>
                    <h2>Personalized Performance Insights</h2>
                    <p>
                        Generated from your actual assessment data.
                    </p>
                </div>

            </div>

            <div class="overall-insight">

                <h3>Overall analysis</h3>

                <p>${recommendation}</p>

            </div>

            <div class="insights-grid">

                <div class="strength-card">

                    <span>HIGHEST-SCORING TOPIC</span>

                    <h3>${strongest.topic}</h3>

                    <strong>
                        ${strongest.percentage}%
                    </strong>

                    <p>Latest assessment accuracy</p>

                </div>

                <div class="improvement-card">

                    <span>PRIORITY FOR PRACTICE</span>

                    <h3>
                        ${
                            weakest
                            ? weakest.topic
                            : "Advanced practice"
                        }
                    </h3>

                    <strong>
                        ${
                            weakest
                            ? weakest.percentage + "%"
                            : "—"
                        }
                    </strong>

                    <p>Recommended learning focus</p>

                </div>

            </div>

            <div class="recommended-actions">

                <h3>Your next learning steps</h3>

                <div id="analytics-recommendations"></div>

            </div>

            <div class="analytics-action-buttons">

                <button class="primary"
                        id="analytics-ai-btn">
                    ✦ Practice with AI
                </button>

                <button class="secondary"
                        id="analytics-roadmap-btn">
                    View Learning Roadmap →
                </button>

            </div>

            <p class="analytics-disclaimer">
                Recommendations use assessment accuracy,
                not a validated measure of subject mastery.
            </p>
        `;

        const recommendations =
            document.getElementById(
                "analytics-recommendations"
            );

        const items = reviewTopics.length
            ? reviewTopics.slice(0, 3).map(item =>
                `Review ${item.topic} — ` +
                `${item.percentage}% accuracy.`
            )
            : [
                "Practice more challenging Python exercises."
            ];

        items.push(
            "Use the AI tutor for explanations and guided practice."
        );

        items.push(
            "Retake the assessment after reviewing your lessons."
        );

        items.forEach((text, index) => {

            const item =
                document.createElement("div");

            item.className = "recommendation-item";

            const number =
                document.createElement("span");

            number.className =
                "recommendation-number";

            number.textContent = index + 1;

            const description =
                document.createElement("p");

            description.textContent = text;

            item.append(number, description);

            recommendations.appendChild(item);

        });

        document.getElementById("analytics-ai-btn")
            .addEventListener("click", () => {

                showPage("tutor");

                chatInput.value = weakest
                    ? `Help me improve Python ${weakest.topic}. ` +
                      `My accuracy is ${weakest.percentage}%. ` +
                      "Give me one suitable practice exercise."
                    : "Give me a challenging Python exercise.";

                chatInput.focus();

            });

        document.getElementById(
            "analytics-roadmap-btn"
        ).addEventListener("click", () => {

            showPage("roadmap");

        });

    };

    // Reliable assessment reports in the tutor

    const previousAIResponse = getAIResponse;

    getAIResponse = async function (message) {

        const normalized =
            message.trim().toLowerCase();

        const reportRequests = [
            "analyze my latest assessment results and recommend what i should study.",
            "what should i study based on my assessment results?",
            "what topics should i study based on my assessment?"
        ];

        if (reportRequests.includes(normalized)) {

            const latest = latestAttempt();

            if (!latest) {

                return "You have not completed an assessment yet. " +
                       "Start an assessment to receive personalized recommendations.";

            }

            const performance =
                getTopicPerformance(latest);

            const assessed = performance.filter(
                item => item.total > 0
            );

            const review = assessed
                .filter(item => item.needsReview)
                .sort(
                    (a, b) =>
                        a.percentage - b.percentage
                );

            const score = Math.round(
                latest.score / latest.total * 100
            );

            const breakdown = assessed.map(item =>
                `- **${item.topic}:** ` +
                `${item.correct}/${item.total} correct ` +
                `(${item.percentage}%)`
            ).join("\n");

            const priorities = review.length
                ? review.map(item => item.topic).join(", ")
                : "More challenging Python exercises";

            return (
                "**Your latest assessment report**\n\n" +
                `Overall accuracy: **${score}%**\n\n` +
                breakdown +
                "\n\n**Recommended focus:**\n\n" +
                priorities +
                "\n\nWhich topic would you like to practice first?"
            );

        }

        
// Detect requests based on the weakest topic

const asksForWeakestTopic =
    /\b(weakest|lowest[- ]scoring|worst[- ]performing)\b/i
        .test(message);

if (asksForWeakestTopic) {

    const latest = latestAttempt();

    if (!latest) {
        return "Please complete an assessment first " +
               "so I can identify your learning priorities.";
    }

    const performance = getTopicPerformance(latest)
        .filter(item => item.total > 0)
        .sort((a, b) => a.percentage - b.percentage);

    if (!performance.length) {
        return "No topic results are available yet.";
    }

    // Select the lowest-scoring topic automatically

    const weakest = performance[0];

    const focusedPrompt = `
Teach the Python topic: ${weakest.topic}.

The student's accuracy in this topic is
${weakest.percentage}%.

Student request:
${message}

Follow these requirements:
- Focus specifically on ${weakest.topic}.
- Do not select a different topic.
- Use beginner-level explanations.
- Provide one short, relevant exercise.
- Include one helpful hint.
- Do not immediately reveal the solution.
`;

    const reply = await previousAIResponse(
        focusedPrompt
    );

    return (
        `**Selected practice topic: ${weakest.topic}**\n\n` +
        `Assessment accuracy: **${weakest.percentage}%**\n\n` +
        reply
    );
}

// Handle all other questions normally

return previousAIResponse(message);


    };

    // Refresh analytics

    updateAnalytics();

    // Update application version

    const version = document.querySelector(
        ".sidebar-footer p"
    );

    if (version) {
        version.textContent = "LearnMate AI v9.5";
    }

    console.log(
        "LearnMate Premium Analytics v9.5 loaded."
    );

})();
