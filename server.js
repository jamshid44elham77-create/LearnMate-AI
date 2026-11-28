
const express = require("express");
const cors = require("cors");
const database = require("./database");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 3000;

const OLLAMA_URL =
    process.env.OLLAMA_URL || "http://127.0.0.1:11434";

const MODEL =
    process.env.OLLAMA_MODEL || "gemma3:1b";

app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

app.use(express.json({ limit: "1mb" }));

// Home endpoint

app.get("/", (req, res) => {
    res.json({
        message: "LearnMate AI Backend is running!",
        version: "5.0",
        model: MODEL
    });
});

// Health check

app.get("/api/health", async (req, res) => {

    try {
        const response = await fetch(
            `${OLLAMA_URL}/api/tags`,
            { signal: AbortSignal.timeout(5000) }
        );

        if (!response.ok) {
            throw new Error("Ollama unavailable");
        }

        const data = await response.json();

        res.json({
            backend: "connected",
            ollama: "connected",
            model: MODEL,
            modelInstalled: Boolean(
                data.models?.some(m => m.name === MODEL)
            )
        });

    } catch (error) {
        res.status(503).json({
            backend: "connected",
            ollama: "disconnected"
        });
    }
});

// AI Tutor

app.post("/api/tutor", async (req, res) => {

    const {
        message,
        weakTopics = [],
        score = null,
        conversation = []
    } = req.body || {};

    if (
        typeof message !== "string" ||
        !message.trim() ||
        message.length > 2000
    ) {
        return res.status(400).json({
            error: "Enter a valid question."
        });
    }

    const allowedTopics = [
        "Data Types",
        "Conditions",
        "Loops",
        "Lists",
        "Functions"
    ];

    const topics = Array.isArray(weakTopics)
        ? weakTopics.filter(
            topic => allowedTopics.includes(topic)
        )
        : [];

    const validScore =
        typeof score === "number" &&
        score >= 0 &&
        score <= 100
            ? score
            : null;

    // Keep only recent valid conversation messages

    const recentMessages = Array.isArray(conversation)
        ? conversation.filter(item =>
            item &&
            ["user", "assistant"].includes(item.role) &&
            typeof item.content === "string"
        ).slice(-8).map(item => ({
            role: item.role,
            content: item.content.slice(0, 2000)
        }))
        : [];

    // Teaching instructions

    const systemPrompt = `
You are LearnMate AI, a friendly Python tutor
for school and university students.

Your purpose is to teach programming and help
students develop independent thinking.

STRICT TEACHING RULES:
- Treat assessment scores as factual data.
- Never invent or change the student's scores.
- A topic with 0% accuracy requires review.
- Never describe a low-scoring topic as a strength.
- Use the supplied learning profile when recommending exercises.
- If assessment information is missing, acknowledge that.
- Do not claim that the student has mastered a topic based only on a short assessment.

- Answer the student's actual question.
- Use simple English.
- Keep most explanations under 80 words.
- Avoid unnecessary introductions and summaries.
- Provide only one example at a time.
- Give hints before revealing exercise solutions.
- Remember the recent conversation.
- Use Markdown for bold text and code blocks.
- Ask at most one short follow-up question.
- Stay focused on safe educational topics.
- Do not request private or sensitive information.
- Admit uncertainty when necessary.

STUDENT LEARNING PROFILE:

Assessment score:
${validScore === null ? "Not assessed" : validScore + "%"}

Topics requiring review:
${topics.length ? topics.join(", ") : "None identified"}

Use these results when relevant.

If the student has not completed an assessment,
do not invent their results.
`;

    try {

        const response = await fetch(
            `${OLLAMA_URL}/api/chat`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    model: MODEL,

                    stream: false,

                    messages: [
                        {
                            role: "system",
                            content: systemPrompt
                        },

                        ...recentMessages,

                        {
                            role: "user",
                            content: message
                        }
                    ],

                    options: {
                        temperature: 0.3,
                        num_predict: 220,
                        num_ctx: 4096
                    }

                }),

                signal: AbortSignal.timeout(120000)
            }
        );

        if (!response.ok) {
            throw new Error(
                `Ollama HTTP ${response.status}`
            );
        }

        const data = await response.json();

        const reply = data.message?.content?.trim();

        if (!reply) {
            throw new Error("Empty AI response");
        }

        res.json({
            reply,
            model: MODEL
        });

    } catch (error) {

        console.error("Tutor error:", error.message);

        res.status(503).json({
            error: "AI is unavailable. Check Ollama and try again."
        });

    }

});

// ==========================================
// VERSION 7.0 - DATABASE API
// ==========================================

const allowedStorageOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500"
];

// Restrict browser access to our local frontend.

app.use("/api/assessments", (req, res, next) => {

    const origin = req.get("Origin");

    if (origin && !allowedStorageOrigins.includes(origin)) {

        return res.status(403).json({
            error: "Origin not allowed."
        });
    }

    next();
});

// Get saved assessments

app.get("/api/assessments", (req, res) => {

    try {

        res.json({
            initialized: database.isInitialized(),
            history: database.getHistory()
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Could not load assessments."
        });

    }

});

// Validate assessment records

function validAttempt(attempt) {

    const allowedTopics = [
        "Data Types",
        "Conditions",
        "Loops",
        "Lists",
        "Functions"
    ];

    return attempt &&
        typeof attempt.date === "string" &&
        Number.isFinite(Date.parse(attempt.date)) &&
        Number.isInteger(attempt.total) &&
        attempt.total > 0 &&
        attempt.total <= 45 &&
        Number.isInteger(attempt.score) &&
        attempt.score >= 0 &&
        attempt.score <= attempt.total &&
        Array.isArray(attempt.results) &&
        attempt.results.length === attempt.total &&
        attempt.results.every(result =>
            result &&
            allowedTopics.includes(result.topic) &&
            typeof result.correct === "boolean" &&
            (
                result.difficulty === undefined ||
                [1, 2, 3].includes(result.difficulty)
            )
        ) &&
        attempt.results.filter(
            result => result.correct
        ).length === attempt.score;
}

// Save assessment history

app.put("/api/assessments", (req, res) => {

    const { history } = req.body || {};

    if (
        !Array.isArray(history) ||
        history.length > 500 ||
        !history.every(validAttempt)
    ) {

        return res.status(400).json({
            error: "Invalid assessment history."
        });

    }

    try {

        database.saveHistory(history);

        res.json({
            success: true,
            saved: history.length
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Could not save assessments."
        });

    }

});

// Start backend

app.listen(PORT, "127.0.0.1", () => {

    console.log("================================");
    console.log("LearnMate AI - Version 7.0");
    console.log(`Server: http://127.0.0.1:${PORT}`);
    console.log(`AI Model: ${MODEL}`);
    console.log("Backend is running successfully");
    console.log("================================");

});
