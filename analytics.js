
// ==========================================
// LEARNMATE AI - ANALYTICS v8.1
// ==========================================

function getAssessmentPercentage(attempt) {
    return attempt.total > 0
        ? Math.round(attempt.score / attempt.total * 100)
        : 0;
}

// Update analytics statistics

function updateAnalytics() {

    const scores = history.map(getAssessmentPercentage);

    const latest = scores.length
        ? scores[scores.length - 1]
        : 0;

    const best = scores.length
        ? Math.max(...scores)
        : 0;

    const average = scores.length
        ? Math.round(
            scores.reduce((a, b) => a + b, 0) /
            scores.length
        )
        : 0;

    document.getElementById("analytics-latest").textContent =
        scores.length ? `${latest}%` : "—";

    document.getElementById("analytics-best").textContent =
        scores.length ? `${best}%` : "—";

    document.getElementById("analytics-average").textContent =
        scores.length ? `${average}%` : "—";

    document.getElementById("analytics-total").textContent =
        scores.length;

    renderHistoryChart();
    renderTopicChart();
}

// Draw assessment history chart

function renderHistoryChart() {

    const container =
        document.getElementById("history-chart");

    container.replaceChildren();

    if (!history.length) {
        container.textContent =
            "Complete an assessment to unlock your analytics.";
        return;
    }

    const attempts = history.slice(-10);

    const scores = attempts.map(
        getAssessmentPercentage
    );

    const width = 800;
    const height = 300;

    const left = 55;
    const right = 760;
    const top = 30;
    const bottom = 245;

    const svgNS = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(svgNS, "svg");

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    svg.setAttribute("role", "img");

    svg.setAttribute(
        "aria-label",
        "Assessment scores: " + scores.join(", ") + " percent."
    );

    function draw(tag, attributes, text) {

        const element =
            document.createElementNS(svgNS, tag);

        Object.entries(attributes).forEach(
            ([key, value]) => {
                element.setAttribute(key, value);
            }
        );

        if (text !== undefined) {
            element.textContent = text;
        }

        svg.appendChild(element);

        return element;
    }

    // Horizontal grid and percentage labels

    for (let value = 0; value <= 100; value += 25) {

        const y =
            bottom - value / 100 * (bottom - top);

        draw("line", {
            x1: left,
            y1: y,
            x2: right,
            y2: y,
            stroke: "#334155",
            "stroke-dasharray": "5 5"
        });

        draw("text", {
            x: left - 12,
            y: y + 5,
            fill: "#94a3b8",
            "font-size": 12,
            "text-anchor": "end"
        }, `${value}%`);
    }

    // Calculate data points

    const points = scores.map((score, index) => ({

        x: scores.length === 1
            ? (left + right) / 2
            : left + index * (right - left) /
              (scores.length - 1),

        y: bottom - score / 100 * (bottom - top),

        score

    }));

    // Draw the area under the line

    const linePoints = points
        .map(point => `${point.x},${point.y}`)
        .join(" ");

    if (points.length > 1) {

        draw("polygon", {
            points:
                `${points[0].x},${bottom} ` +
                linePoints +
                ` ${points[points.length - 1].x},${bottom}`,

            fill: "#8b5cf6",
            opacity: "0.12"
        });

        draw("polyline", {
            points: linePoints,
            fill: "none",
            stroke: "#a78bfa",
            "stroke-width": 3,
            "stroke-linejoin": "round",
            "stroke-linecap": "round"
        });
    }

    // Draw points and score labels

    points.forEach((point, index) => {

        draw("circle", {
            cx: point.x,
            cy: point.y,
            r: 6,
            fill: "#a78bfa",
            stroke: "#151d2e",
            "stroke-width": 2
        });

        draw("text", {
            x: point.x,
            y: point.y - 13,
            fill: "#ddd6fe",
            "font-size": 13,
            "font-weight": "bold",
            "text-anchor": "middle"
        }, `${point.score}%`);

        draw("text", {
            x: point.x,
            y: bottom + 25,
            fill: "#94a3b8",
            "font-size": 11,
            "text-anchor": "middle"
        }, `Test ${history.length - attempts.length + index + 1}`);

    });

    container.appendChild(svg);
}

// Draw individual topic performance

function renderTopicChart() {

    const container =
        document.getElementById("topic-chart");

    container.replaceChildren();

    const latest = latestAttempt();

    if (!latest) {
        container.textContent =
            "No assessment results available yet.";
        return;
    }

    const performance = getTopicPerformance(latest);

    performance.forEach(item => {

        const row = document.createElement("div");
        row.className = "analytics-topic";

        const label = document.createElement("div");
        label.className = "analytics-topic-label";

        const name = document.createElement("span");
        name.textContent = item.topic;

        const percentage = document.createElement("strong");

        percentage.textContent = item.total
            ? `${item.percentage}%`
            : "Not assessed";

        label.append(name, percentage);

        const bar = document.createElement("div");
        bar.className = "analytics-bar";

        const fill = document.createElement("div");
        fill.className = "analytics-bar-fill";

        fill.style.width = `${item.percentage}%`;

        if (item.percentage >= 80) {
            fill.style.background = "#34d399";
        } else if (item.percentage >= 50) {
            fill.style.background = "#fbbf24";
        } else {
            fill.style.background = "#8b5cf6";
        }

        bar.appendChild(fill);

        row.append(label, bar);

        container.appendChild(row);
    });
}

// Extend the existing progress page

const previousRenderProgress = renderProgress;

renderProgress = function () {

    previousRenderProgress();

    updateAnalytics();
};

// Extend dashboard updates

const previousUpdateDashboard = updateDashboard;

updateDashboard = function () {

    previousUpdateDashboard();

    updateAnalytics();
};

// Initialize analytics

updateAnalytics();

console.log("LearnMate Analytics v8.1 loaded.");
