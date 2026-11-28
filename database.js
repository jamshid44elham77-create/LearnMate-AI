
const { DatabaseSync } = require("node:sqlite");
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");

// Store data outside the Live Server website folder.
const dataFolder = path.join(
    os.homedir(),
    ".learnmate-ai"
);

fs.mkdirSync(dataFolder, { recursive: true });

const db = new DatabaseSync(
    path.join(dataFolder, "learnmate.db")
);

// Create database tables

db.exec(`
    CREATE TABLE IF NOT EXISTS assessments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        score INTEGER NOT NULL,
        total INTEGER NOT NULL,
        results TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
    );
`);

// Read assessment history

function getHistory() {

    const rows = db.prepare(`
        SELECT date, score, total, results
        FROM assessments
        ORDER BY id ASC
    `).all();

    return rows.map(row => ({
        date: row.date,
        score: row.score,
        total: row.total,
        results: JSON.parse(row.results)
    }));
}

// Check whether the database has been initialized

function isInitialized() {

    const row = db.prepare(`
        SELECT value FROM settings
        WHERE key = 'initialized'
    `).get();

    return Boolean(row);
}

// Save assessment history

function saveHistory(attempts) {

    const insert = db.prepare(`
        INSERT INTO assessments
        (date, score, total, results)
        VALUES (?, ?, ?, ?)
    `);

    db.exec("BEGIN TRANSACTION");

    try {

        db.exec("DELETE FROM assessments");

        for (const attempt of attempts) {

            insert.run(
                attempt.date,
                attempt.score,
                attempt.total,
                JSON.stringify(attempt.results)
            );

        }

        db.exec(`
            INSERT OR REPLACE INTO settings
            (key, value)
            VALUES ('initialized', 'true')
        `);

        db.exec("COMMIT");

    } catch (error) {

        db.exec("ROLLBACK");

        throw error;
    }
}

console.log("SQLite database connected.");
console.log("Database folder:", dataFolder);

module.exports = {
    getHistory,
    saveHistory,
    isInitialized
};
