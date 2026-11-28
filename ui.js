
// =========================================
// LEARNMATE AI - PREMIUM UI v9.1
// =========================================

(() => {

    const icons = {

        logo: `<path d="M2 10 12 4l10 6-10 6-10-6Z"/>
               <path d="M6 13v5c4 3 8 3 12 0v-5"/>
               <path d="M22 10v7"/>`,

        dashboard: `<rect x="3" y="3" width="7" height="7" rx="1"/>
                    <rect x="14" y="3" width="7" height="7" rx="1"/>
                    <rect x="3" y="14" width="7" height="7" rx="1"/>
                    <rect x="14" y="14" width="7" height="7" rx="1"/>`,

        assessment: `<rect x="5" y="4" width="14" height="17" rx="2"/>
                     <path d="M9 4V2h6v2M9 13l2 2 4-4"/>`,

        roadmap: `<circle cx="5" cy="5" r="2"/>
                  <circle cx="19" cy="19" r="2"/>
                  <path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"/>`,

        tutor: `<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>
                <path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>`,

        progress: `<path d="M3 3v18h18M7 16v-5M12 16V7M17 16V4"/>`,

        code: `<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18"/>`,

        conditions: `<circle cx="6" cy="5" r="2"/>
                     <circle cx="18" cy="7" r="2"/>
                     <circle cx="6" cy="19" r="2"/>
                     <path d="M6 7v10M8 15c7 0 10-3 10-6"/>`,

        loops: `<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15
                      M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>`,

        lists: `<path d="M9 5h12M9 12h12M9 19h12"/>
                <circle cx="4" cy="5" r="1"/>
                <circle cx="4" cy="12" r="1"/>
                <circle cx="4" cy="19" r="1"/>`,

        functions: `<path d="M9 3H7a2 2 0 0 0-2 2v5l-2 2 2 2v5a2 2 0 0 0 2 2h2
                           M15 3h2a2 2 0 0 1 2 2v5l2 2-2 2v5a2 2 0 0 1-2 2h-2"/>`,

        target: `<circle cx="12" cy="12" r="9"/>
                 <circle cx="12" cy="12" r="5"/>
                 <circle cx="12" cy="12" r="1"/>`,

        check: `<circle cx="12" cy="12" r="9"/>
                <path d="m8 12 3 3 5-6"/>`,

        book: `<path d="M12 5v15M12 5C8 2 4 3 2 4v15c4-2 7-1 10 1
                       3-2 6-3 10-1V4c-2-1-6-2-10 1Z"/>`

    };

    function svgIcon(name) {

        return `<svg viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">
            ${icons[name] || icons.code}
        </svg>`;
    }

    // Upgrade branding

    const logo = document.querySelector(".logo");

    if (logo) {

        logo.innerHTML = `
            <div class="brand-row">
                <div class="brand-icon">
                    ${svgIcon("logo")}
                </div>
                <div>
                    LearnMate <span>AI</span>
                    <small>INTELLIGENT EDUCATION</small>
                </div>
            </div>
        `;

    }

    // Professional navigation

    const navigationLabels = {

        dashboard: "Overview",

        assessment: "Assessment",

        roadmap: "My Roadmap",

        tutor: "AI Tutor",

        progress: "Analytics"

    };

    document.querySelectorAll(".nav-btn")
        .forEach(button => {

            const page = button.dataset.page;

            button.innerHTML = `
                <span class="nav-icon">
                    ${svgIcon(page)}
                </span>
                <span>${navigationLabels[page] || page}</span>
            `;

        });

    // Improve dashboard title

    pageTitles.dashboard = "Learning Overview";

    pageTitles.progress = "Learning Analytics";

    // Upgrade welcome banner

    const hero = document.querySelector(".hero");

    if (hero) {

        hero.classList.add("premium-hero");

        const title = hero.querySelector("h1");

        title.innerHTML = `
            Master Python.<br>
            <span class="gradient-text">
                At your own pace.
            </span>
        `;

        const artwork = document.createElement("div");

        artwork.className = "hero-artwork";

        artwork.setAttribute("aria-hidden", "true");

        artwork.innerHTML = `
            <div class="orbit orbit-one"></div>
            <div class="orbit orbit-two"></div>
            <div class="orbit orbit-three"></div>

            <div class="artwork-core">
                ${svgIcon("logo")}
            </div>

            <div class="floating-icon float-one">
                ${svgIcon("code")}
            </div>

            <div class="floating-icon float-two">
                ${svgIcon("tutor")}
            </div>

            <div class="floating-icon float-three">
                ${svgIcon("progress")}
            </div>
        `;

        hero.appendChild(artwork);

    }

    // Add icons to existing statistic cards

    const statIcons = [
        "target",
        "check",
        "book",
        "assessment"
    ];

    document.querySelectorAll(".stats-grid .card")
        .forEach((card, index) => {

            const icon = document.createElement("div");

            icon.className =
                `premium-stat-icon stat-icon-${index}`;

            icon.innerHTML = svgIcon(statIcons[index]);

            card.prepend(icon);

        });

    // Learning module definitions

    const modules = [

        {
            topic: "Data Types",
            icon: "code",
            color: "violet",
            description: "Variables, strings and numbers."
        },

        {
            topic: "Conditions",
            icon: "conditions",
            color: "blue",
            description: "Decision-making and logic."
        },

        {
            topic: "Loops",
            icon: "loops",
            color: "cyan",
            description: "Iteration and repeated tasks."
        },

        {
            topic: "Lists",
            icon: "lists",
            color: "pink",
            description: "Collections and indexing."
        },

        {
            topic: "Functions",
            icon: "functions",
            color: "orange",
            description: "Reusable blocks of Python code."
        }

    ];

    // Create the learning modules section

    const modulesSection = document.createElement("div");

    modulesSection.className = "premium-modules";

    modulesSection.innerHTML = `
        <div class="premium-section-heading">
            <div>
                <h2>Your learning modules</h2>
                <p>Explore the five foundations of Python.</p>
            </div>
            <span class="module-count">5 modules</span>
        </div>

        <div id="premium-module-grid"></div>
    `;

    document.querySelector(".stats-grid")
        .after(modulesSection);

    function renderPremiumModules() {

        const grid = document.getElementById(
            "premium-module-grid"
        );

        if (!grid) return;

        grid.replaceChildren();

        const performance = getTopicPerformance(
            latestAttempt()
        );

        modules.forEach(module => {

            const result = performance.find(
                item => item.topic === module.topic
            );

            const percentage = result?.percentage || 0;

            const card = document.createElement("article");

            card.className = "premium-module-card";

            card.innerHTML = `
                <div class="module-art ${module.color}">
                    <div class="module-decoration"></div>
                    ${svgIcon(module.icon)}
                    <span>PYTHON</span>
                </div>

                <div class="module-body">
                    <h3>${module.topic}</h3>

                    <p>${module.description}</p>

                    <div class="module-progress-label">
                        <span>Assessment accuracy</span>

                        <strong>
                            ${result?.total
                                ? percentage + "%"
                                : "Not assessed"}
                        </strong>
                    </div>

                    <div class="module-progress">
                        <div style="width:${percentage}%"></div>
                    </div>

                    <button class="module-button">
                        Explore module →
                    </button>
                </div>
            `;

            card.querySelector(".module-button")
                .addEventListener("click", () => {

                    showPage("tutor");

                    chatInput.value =
                        `Teach me Python ${module.topic}. ` +
                        "Give me a simple example and " +
                        "one practice exercise.";

                    chatInput.focus();

                });

            grid.appendChild(card);

        });

    }

    // Add sidebar AI shortcut

    const aiShortcut = document.createElement("div");

    aiShortcut.className = "sidebar-ai-card";

    aiShortcut.innerHTML = `
        <div class="sidebar-ai-icon">
            ${svgIcon("tutor")}
        </div>

        <h3>Your AI learning companion</h3>

        <p>Get personalized guidance whenever you need it.</p>

        <button>Open AI Tutor →</button>
    `;

    const sidebarFooter =
        document.querySelector(".sidebar-footer");

    sidebarFooter.before(aiShortcut);

    aiShortcut.querySelector("button")
        .addEventListener("click", () => {

            showPage("tutor");

        });

    // Update version label

    const versionLabel =
        sidebarFooter.querySelector("p");

    versionLabel.textContent = "LearnMate AI v9.1";

    // Preserve existing dashboard logic

    const originalUpdate = updateDashboard;

    updateDashboard = function () {

        originalUpdate();

        renderPremiumModules();

    };

    updateDashboard();

    document.getElementById("page-title").textContent =
        pageTitles.dashboard;

    console.log("LearnMate Premium UI v9.1 loaded.");

})();
