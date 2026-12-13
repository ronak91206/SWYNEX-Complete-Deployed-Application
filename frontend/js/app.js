// ======================================
// MyNotes - Frontend API Integration
// ======================================

const API = {
    register: "../backend/api/auth/register.php",
    login: "../backend/api/auth/login.php",
    create: "../backend/api/notes/create.php",
    read: "../backend/api/notes/read.php",
    update: "../backend/api/notes/update.php",
    delete: "../backend/api/notes/delete.php"
};


// Application state
let currentUser = null;
let notes = [];
let editingNoteId = null;


// ======================================
// DOM Elements
// ======================================

const loginPage = document.getElementById("loginPage");
const registerPage = document.getElementById("registerPage");
const dashboardPage = document.getElementById("dashboardPage");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const noteForm = document.getElementById("noteForm");

const noteModal = document.getElementById("noteModal");
const notesContainer = document.getElementById("notesContainer");


// ======================================
// Helper Functions
// ======================================

async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error("Invalid server response. Please try again.");
    }

    if (!response.ok || data.status !== true) {
        throw new Error(data.message || "Something went wrong.");
    }

    return data;
}


function showMessage(elementId, message, type = "error") {
    const element = document.getElementById(elementId);

    element.textContent = message;
    element.className = `message ${type}`;
}


function clearMessage(elementId) {
    const element = document.getElementById(elementId);

    element.textContent = "";
    element.className = "message";
}


function showToast(message, type = "success") {
    const toast = document.getElementById("toastMessage");

    toast.textContent = message;
    toast.className = type === "error"
        ? "toast error"
        : "toast";

    toast.classList.remove("hidden");

    setTimeout(() => {
        toast.classList.add("hidden");
    }, 3000);
}


function setButtonLoading(buttonId, loading, loadingText = "Please wait...") {
    const button = document.getElementById(buttonId);

    if (!button) return;

    if (loading) {
        button.dataset.originalText = button.textContent;
        button.textContent = loadingText;
        button.disabled = true;
    } else {
        button.textContent = button.dataset.originalText || "Submit";
        button.disabled = false;
    }
}


function showPage(page) {
    loginPage.classList.add("hidden");
    registerPage.classList.add("hidden");
    dashboardPage.classList.add("hidden");

    page.classList.remove("hidden");
}


function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


// ======================================
// Login and Registration Navigation
// ======================================

document.getElementById("showRegister").addEventListener("click", event => {
    event.preventDefault();

    clearMessage("registerMessage");
    showPage(registerPage);
});


document.getElementById("showLogin").addEventListener("click", event => {
    event.preventDefault();

    clearMessage("loginMessage");
    showPage(loginPage);
});


// ======================================
// Registration API
// ======================================

registerForm.addEventListener("submit", async event => {
    event.preventDefault();

    clearMessage("registerMessage");

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        showMessage("registerMessage", "Passwords do not match.");
        return;
    }

    if (password.length < 8) {
        showMessage("registerMessage", "Password must contain at least 8 characters.");
        return;
    }

    setButtonLoading("registerBtn", true, "Creating account...");

    try {
        const data = await apiRequest(API.register, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        showMessage(
            "registerMessage",
            data.message || "Registration successful.",
            "success"
        );

        registerForm.reset();

        setTimeout(() => {
            showPage(loginPage);
            document.getElementById("loginEmail").value = email;
        }, 1200);

    } catch (error) {
        showMessage("registerMessage", error.message);

    } finally {
        setButtonLoading("registerBtn", false);
    }
});


// ======================================
// Login API
// ======================================

loginForm.addEventListener("submit", async event => {
    event.preventDefault();

    clearMessage("loginMessage");

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    setButtonLoading("loginBtn", true, "Logging in...");

    try {
        const data = await apiRequest(API.login, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        currentUser = data.user;

        localStorage.setItem(
            "mynotesUser",
            JSON.stringify(currentUser)
        );

        loginForm.reset();

        showDashboard();

    } catch (error) {
        showMessage("loginMessage", error.message);

    } finally {
        setButtonLoading("loginBtn", false);
    }
});


// ======================================
// Dashboard
// ======================================

function showDashboard() {
    if (!currentUser) return;

    showPage(dashboardPage);

    document.getElementById("profileName").textContent =
        currentUser.name;

    document.getElementById("profileEmail").textContent =
        currentUser.email;

    document.getElementById("userAvatar").textContent =
        currentUser.name.charAt(0).toUpperCase();

    document.querySelector(".profile-avatar").textContent =
        currentUser.name.charAt(0).toUpperCase();

    loadNotes();
}


// ======================================
// Read Notes API
// ======================================

async function loadNotes() {
    const loadingState = document.getElementById("loadingState");
    const errorState = document.getElementById("errorState");
    const emptyState = document.getElementById("emptyState");

    loadingState.classList.remove("hidden");
    errorState.classList.add("hidden");
    emptyState.classList.add("hidden");
    notesContainer.innerHTML = "";

    try {
        const data = await apiRequest(
            `${API.read}?user_id=${encodeURIComponent(currentUser.id)}`
        );

        notes = data.notes || [];

        renderNotes();
        updateStatistics();

    } catch (error) {
        errorState.textContent = error.message;
        errorState.classList.remove("hidden");

    } finally {
        loadingState.classList.add("hidden");
    }
}


// ======================================
// Display Notes
// ======================================

function renderNotes() {
    const searchValue = document.getElementById("searchNotes")
        .value.trim().toLowerCase();

    const filteredNotes = notes.filter(note => {
        return (
            String(note.title || "").toLowerCase().includes(searchValue) ||
            String(note.content || "").toLowerCase().includes(searchValue) ||
            String(note.category || "").toLowerCase().includes(searchValue)
        );
    });

    if (filteredNotes.length === 0) {
        notesContainer.innerHTML = "";

        document.getElementById("emptyState").classList.remove("hidden");

        document.querySelector("#emptyState h3").textContent =
            searchValue ? "No Matching Notes" : "No Notes Yet";

        document.querySelector("#emptyState p").textContent =
            searchValue
                ? "Try another search keyword."
                : "Create your first note to get started.";

        return;
    }

    document.getElementById("emptyState").classList.add("hidden");

    notesContainer.innerHTML = filteredNotes.map(note => `
        <article class="note-card">

            <span class="note-category">
                ${escapeHTML(note.category || "General")}
            </span>

            <h3>${escapeHTML(note.title)}</h3>

            <p>${escapeHTML(note.content)}</p>

            <div class="note-footer">

                <span class="note-date">
                    ${escapeHTML(formatDate(note.updated_at || note.created_at))}
                </span>

                <div class="note-actions">
                    <button type="button"
                        data-action="edit"
                        data-id="${Number(note.id)}">
                        Edit
                    </button>

                    <button type="button"
                        class="delete-btn"
                        data-action="delete"
                        data-id="${Number(note.id)}">
                        Delete
                    </button>
                </div>

            </div>
        </article>
    `).join("");
}


function formatDate(dateValue) {
    if (!dateValue) return "";

    const date = new Date(String(dateValue).replace(" ", "T"));

    if (Number.isNaN(date.getTime())) {
        return String(dateValue);
    }

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}


// ======================================
// Statistics
// ======================================

function updateStatistics() {
    document.getElementById("totalNotes").textContent = notes.length;

    const categories = new Set(
        notes.map(note => note.category || "General")
    );

    document.getElementById("totalCategories").textContent =
        categories.size;
}


// ======================================
// Add Note Modal
// ======================================

document.getElementById("addNoteBtn").addEventListener("click", () => {
    editingNoteId = null;

    noteForm.reset();

    document.getElementById("modalTitle").textContent = "Add New Note";
    document.getElementById("saveNoteBtn").textContent = "Create Note";

    clearMessage("noteMessage");

    noteModal.classList.remove("hidden");
});


function closeNoteModal() {
    noteModal.classList.add("hidden");
    noteForm.reset();
    editingNoteId = null;
    clearMessage("noteMessage");
}


document.getElementById("closeModal").addEventListener(
    "click",
    closeNoteModal
);

document.getElementById("cancelNote").addEventListener(
    "click",
    closeNoteModal
);


// ======================================
// Create and Update Notes API
// ======================================

noteForm.addEventListener("submit", async event => {
    event.preventDefault();

    clearMessage("noteMessage");

    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();
    const category = document.getElementById("noteCategory").value;

    if (!title || !content) {
        showMessage("noteMessage", "Title and content are required.");
        return;
    }

    const isEditing = editingNoteId !== null;

    const requestData = {
        user_id: Number(currentUser.id),
        title,
        content,
        category
    };

    if (isEditing) {
        requestData.note_id = Number(editingNoteId);
    }

    const endpoint = isEditing ? API.update : API.create;

    setButtonLoading("saveNoteBtn", true, "Saving...");

    try {
        const data = await apiRequest(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestData)
        });

        closeNoteModal();

        showToast(data.message || "Note saved successfully.");

        await loadNotes();

    } catch (error) {
        showMessage("noteMessage", error.message);

    } finally {
        setButtonLoading("saveNoteBtn", false);
    }
});


// ======================================
// Edit and Delete Note Actions
// ======================================

notesContainer.addEventListener("click", async event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const noteId = Number(button.dataset.id);
    const action = button.dataset.action;

    const selectedNote = notes.find(
        note => Number(note.id) === noteId
    );

    if (!selectedNote) return;

    if (action === "edit") {
        editingNoteId = noteId;

        document.getElementById("modalTitle").textContent = "Edit Note";
        document.getElementById("saveNoteBtn").textContent = "Update Note";

        document.getElementById("noteTitle").value =
            selectedNote.title || "";

        document.getElementById("noteContent").value =
            selectedNote.content || "";

        document.getElementById("noteCategory").value =
            selectedNote.category || "General";

        clearMessage("noteMessage");

        noteModal.classList.remove("hidden");
    }

    if (action === "delete") {
        const confirmed = confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmed) return;

        button.disabled = true;

        try {
            const data = await apiRequest(API.delete, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    note_id: noteId,
                    user_id: Number(currentUser.id)
                })
            });

            showToast(data.message || "Note deleted successfully.");

            await loadNotes();

        } catch (error) {
            showToast(error.message, "error");
            button.disabled = false;
        }
    }
});


// ======================================
// Search Notes
// ======================================

document.getElementById("searchNotes").addEventListener(
    "input",
    renderNotes
);


// ======================================
// Logout
// ======================================

document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("mynotesUser");

    currentUser = null;
    notes = [];

    showPage(loginPage);

    loginForm.reset();

    clearMessage("loginMessage");
    showToast("Logged out successfully.");
});


// ======================================
// Theme Toggle
// ======================================

document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const darkMode = document.body.classList.contains("dark-theme");

    document.getElementById("themeToggle").textContent =
        darkMode ? "☀" : "☾";
});


// ======================================
// Restore Login During Current Session
// ======================================

try {
    const savedUser = localStorage.getItem("mynotesUser");

    if (savedUser) {
        currentUser = JSON.parse(savedUser);

        if (
            currentUser &&
            currentUser.id &&
            currentUser.name &&
            currentUser.email
        ) {
            showDashboard();
        } else {
            localStorage.removeItem("mynotesUser");
            currentUser = null;
            showPage(loginPage);
        }
    } else {
        showPage(loginPage);
    }

} catch {
    localStorage.removeItem("mynotesUser");
    currentUser = null;
    showPage(loginPage);
}
