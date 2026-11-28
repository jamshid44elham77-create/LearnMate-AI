
// ==========================================
// LEARNMATE AI - DATABASE STORAGE v7.0
// ==========================================

const STORAGE_API =
    "http://127.0.0.1:3000/api/assessments";

const PENDING_KEY =
    "learnmate-v7-pending-sync";

const originalSaveProgress = saveProgress;

let storageReady = false;
let saveQueue = Promise.resolve();

// Show database connection status

function setStorageStatus(message, connected) {

    const status =
        document.getElementById("storage-status");

    if (!status) return;

    status.textContent = message;

    status.style.color =
        connected ? "#86efac" : "#fbbf24";
}

// Save history to SQLite

async function syncToDatabase(snapshot) {

    const response = await fetch(STORAGE_API, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            history: snapshot
        }),

        signal: AbortSignal.timeout(10000)

    });

    if (!response.ok) {

        throw new Error(
            "Database could not save progress."
        );

    }

    return response.json();
}

// Queue saves to avoid overlapping requests

function queueDatabaseSave() {

    const snapshot = JSON.parse(
        JSON.stringify(history)
    );

    saveQueue = saveQueue.then(async () => {

        try {

            setStorageStatus("Saving progress...", false);

            await syncToDatabase(snapshot);

            if (
                JSON.stringify(history) ===
                JSON.stringify(snapshot)
            ) {
                localStorage.removeItem(PENDING_KEY);
            }

            setStorageStatus(
                "SQLite: Progress saved",
                true
            );

        } catch (error) {

            console.warn(error);

            setStorageStatus(
                "Local backup — database unavailable",
                false
            );

        }

    });

    return saveQueue;
}

// Extend the existing save function

saveProgress = function () {

    // Keep browser backup.

    originalSaveProgress();

    try {
        localStorage.setItem(PENDING_KEY, "true");
    } catch (error) {
        console.warn(error);
    }

    if (storageReady) {
        queueDatabaseSave();
    }

};

// Load data when the application starts

async function loadDatabaseProgress() {

    const assessmentButtons = [
        document.getElementById("start-assessment"),
        document.querySelector(
            '.nav-btn[data-page="assessment"]'
        ),
        document.getElementById("reset-progress")
    ].filter(Boolean);

    assessmentButtons.forEach(button => {
        button.disabled = true;
    });

    setStorageStatus(
        "Connecting to database...",
        false
    );

    try {

        const response = await fetch(STORAGE_API, {
            signal: AbortSignal.timeout(10000)
        });

        if (!response.ok) {
            throw new Error("Database unavailable.");
        }

        const data = await response.json();

        const pending =
            localStorage.getItem(PENDING_KEY) === "true";

        if (!data.initialized || pending) {

            // Import existing browser history
            // or synchronize unsaved local changes.

            await syncToDatabase(history);

            localStorage.removeItem(PENDING_KEY);

        } else {

            // Restore saved SQLite history.

            history = data.history;

            originalSaveProgress();

        }

        setStorageStatus(
            "SQLite: Connected",
            true
        );

    } catch (error) {

        console.warn(error);

        setStorageStatus(
            "Local backup mode",
            false
        );

    } finally {

        storageReady = true;

        updateDashboard();
        renderProgress();
        renderRoadmap();

        assessmentButtons.forEach(button => {
            button.disabled = false;
        });

    }

}

loadDatabaseProgress();

console.log("LearnMate database integration loaded.");
