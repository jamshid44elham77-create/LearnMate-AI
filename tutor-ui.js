
// ==========================================
// LEARNMATE AI - PREMIUM TUTOR v9.4
// ==========================================

(() => {

    const tutorPage =
        document.getElementById("tutor");

    const chatCard =
        tutorPage.querySelector(".chat-card");

    // Upgrade the tutor layout

    const workspace = document.createElement("div");

    workspace.className = "premium-tutor-workspace";

    chatCard.before(workspace);

    workspace.appendChild(chatCard);

    const profilePanel = document.createElement("aside");

    profilePanel.className = "tutor-profile-panel";

    workspace.appendChild(profilePanel);

    // Upgrade the tutor avatar

    const tutorAvatar =
        chatCard.querySelector(".chat-header .avatar");

    tutorAvatar.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round">

            <path d="m12 3 2.5 6.5L21 12
                     l-6.5 2.5L12 21
                     l-2.5-6.5L3 12
                     l6.5-2.5Z"/>

            <path d="M5 3v4M3 5h4
                     M19 17v4M17 19h4"/>

        </svg>
    `;

    // Upgrade chat toolbar

    clearChatButton.textContent = "+ New Chat";

    // Suggested questions

    const suggestions = [

        {
            icon: "</>",
            title: "Explain a concept",
            description: "Understand Python fundamentals",
            prompt:
                "Teach me an important Python concept " +
                "with a simple example."
        },

        {
            icon: "▤",
            title: "Generate an exercise",
            description: "Practice your programming skills",
            prompt:
                "Create one Python exercise based on " +
                "my assessment results."
        },

        {
            icon: "✦",
            title: "Give me a hint",
            description: "Learn through guided thinking",
            prompt:
                "Give me a beginner Python challenge " +
                "and guide me with hints."
        },

        {
            icon: "▥",
            title: "Analyze my results",
            description: "Identify your learning priorities",
            prompt:
                "Analyze my latest assessment results " +
                "and recommend what I should study."
        }

    ];

    // Create welcome screen

    const welcome = document.createElement("div");

    welcome.className = "tutor-welcome";

    const welcomeIcon =
        document.createElement("div");

    welcomeIcon.className = "tutor-welcome-icon";

    welcomeIcon.textContent = "✦";

    const welcomeTitle =
        document.createElement("h2");

    welcomeTitle.textContent =
        "What would you like to learn?";

    const welcomeDescription =
        document.createElement("p");

    welcomeDescription.textContent =
        "Explore Python with your personalized " +
        "AI learning assistant.";

    welcome.append(
        welcomeIcon,
        welcomeTitle,
        welcomeDescription
    );

    const suggestionGrid =
        document.createElement("div");

    suggestionGrid.className =
        "tutor-suggestion-grid";

    suggestions.forEach(item => {

        const button =
            document.createElement("button");

        button.className =
            "tutor-suggestion";

        button.type = "button";

        const icon =
            document.createElement("span");

        icon.className = "suggestion-icon";

        icon.textContent = item.icon;

        const title =
            document.createElement("strong");

        title.textContent = item.title;

        const description =
            document.createElement("small");

        description.textContent =
            item.description;

        button.append(
            icon,
            title,
            description
        );

        button.addEventListener("click", () => {

            if (isGenerating) return;

            chatInput.value = item.prompt;

            chatInput.focus();

        });

        suggestionGrid.appendChild(button);

    });

    welcome.appendChild(suggestionGrid);

    chatMessages.prepend(welcome);

    // Show or hide the welcome screen

    function updateWelcome() {

        const hasUserMessages =
            Boolean(
                chatMessages.querySelector(".message.user")
            );

        welcome.hidden = hasUserMessages;

        if (!welcome.isConnected) {
            chatMessages.prepend(welcome);
        }

    }

    // Personalized learning profile

    function renderTutorProfile() {

        const latest = latestAttempt();

        const performance =
            getTopicPerformance(latest);

        const weakTopics = performance
            .filter(item => item.needsReview)
            .sort(
                (a, b) =>
                    a.percentage - b.percentage
            );

        const score = latest
            ? Math.round(
                latest.score / latest.total * 100
            )
            : null;

        profilePanel.innerHTML = `
            <div class="tutor-side-card">

                <div class="tutor-side-icon">
                    ◉
                </div>

                <h3>Your learning profile</h3>

                <p>
                    Personalized using your
                    latest assessment.
                </p>

                <div class="tutor-profile-score">

                    <span>Latest assessment</span>

                    <strong>${
                        score === null
                        ? "—"
                        : score + "%"
                    }</strong>

                </div>

                <h4>Recommended focus</h4>

                <div id="tutor-focus-topics"></div>

                <button
                    class="tutor-profile-button"
                    id="tutor-roadmap-btn">

                    View Learning Roadmap →

                </button>

            </div>

            <div class="tutor-side-card">

                <div class="tutor-side-icon">
                    ✦
                </div>

                <h3>AI capabilities</h3>

                <div class="tutor-capability">
                    <span>✓</span>
                    Local Gemma 3 model
                </div>

                <div class="tutor-capability">
                    <span>✓</span>
                    Conversation memory
                </div>

                <div class="tutor-capability">
                    <span>✓</span>
                    Personalized exercises
                </div>

                <div class="tutor-capability">
                    <span>✓</span>
                    Context-aware guidance
                </div>

            </div>

            <div class="tutor-disclaimer">

                AI-generated explanations may
                contain mistakes. Verify important
                information and test Python examples.

            </div>
        `;

        const focusContainer =
            document.getElementById(
                "tutor-focus-topics"
            );

        if (!latest) {

            focusContainer.textContent =
                "Complete an assessment to receive " +
                "personalized recommendations.";

        } else if (!weakTopics.length) {

            focusContainer.textContent =
                "All assessed topics passed. " +
                "Try more challenging exercises.";

        } else {

            weakTopics.forEach(item => {

                const button =
                    document.createElement("button");

                button.className =
                    "tutor-focus-topic";

                const name =
                    document.createElement("span");

                name.textContent = item.topic;

                const accuracy =
                    document.createElement("strong");

                accuracy.textContent =
                    item.percentage + "%";

                button.append(name, accuracy);

                button.addEventListener("click", () => {

                    if (isGenerating) return;

                    chatInput.value =
                        `Help me improve ${item.topic}. ` +
                        `My accuracy is ${item.percentage}%. ` +
                        "Give me one practice exercise.";

                    chatInput.focus();

                });

                focusContainer.appendChild(button);

            });

        }

        document.getElementById(
            "tutor-roadmap-btn"
        ).addEventListener("click", () => {

            showPage("roadmap");

        });

    }

    // Add copy buttons to generated code

    function enhanceCodeBlocks(container) {

        container.querySelectorAll("pre")
            .forEach(pre => {

                if (pre.parentElement.classList.contains(
                    "premium-code-block"
                )) return;

                const wrapper =
                    document.createElement("div");

                wrapper.className =
                    "premium-code-block";

                const toolbar =
                    document.createElement("div");

                toolbar.className =
                    "code-toolbar";

                const label =
                    document.createElement("span");

                label.textContent = "CODE EXAMPLE";

                const copyButton =
                    document.createElement("button");

                copyButton.textContent = "Copy code";

                copyButton.type = "button";

                copyButton.addEventListener(
                    "click", async () => {

                        try {

                            await navigator.clipboard
                                .writeText(pre.textContent);

                            copyButton.textContent =
                                "Copied!";

                        } catch (error) {

                            copyButton.textContent =
                                "Copy unavailable";

                        }

                        setTimeout(() => {

                            copyButton.textContent =
                                "Copy code";

                        }, 1500);

                    }
                );

                toolbar.append(label, copyButton);

                pre.before(wrapper);

                wrapper.append(toolbar, pre);

            });

    }

    // Preserve existing Markdown rendering

    const originalMarkdown = renderMarkdown;

    renderMarkdown = function (container, text) {

        originalMarkdown(container, text);

        enhanceCodeBlocks(container);

    };

    // Preserve existing chat functionality

    const originalAddMessage = addMessage;

    addMessage = function (text, sender) {

        const message =
            originalAddMessage(text, sender);

        updateWelcome();

        return message;

    };

    // Restore welcome screen after clearing chat

    clearChatButton.addEventListener("click", () => {

        if (!isGenerating) {

            updateWelcome();

        }

    });

    // Improve input appearance

    chatInput.placeholder =
        "Ask anything about Python...";

    chatInput.maxLength = 1500;

    // Add footer note

    const footerNote =
        document.createElement("div");

    footerNote.className = "tutor-footer-note";

    footerNote.textContent =
        "Powered by local AI · Designed for learning";

    chatForm.after(footerNote);

    // Update profile whenever tutor opens

    const originalShowPage = showPage;

    showPage = function (pageName) {

        originalShowPage(pageName);

        if (pageName === "tutor") {

            renderTutorProfile();

            updateWelcome();

        }

    };

    // Update profile when assessment data changes

    const previousDashboardUpdate =
        updateDashboard;

    updateDashboard = function () {

        previousDashboardUpdate();

        renderTutorProfile();

    };

    pageTitles.tutor = "AI Learning Workspace";

    document.querySelector(
        ".sidebar-footer p"
    ).textContent = "LearnMate AI v9.4";

    renderTutorProfile();

    updateWelcome();

    console.log(
        "LearnMate Premium Tutor v9.4 loaded."
    );

})();
