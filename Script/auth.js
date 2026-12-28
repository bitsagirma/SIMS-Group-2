import {
    getAccounts,
    getCurrentUser,
    setCurrentUser,
    clearCurrentUser
} from "./store.js";

const $ = id => document.getElementById(id);

// Login
const loginForm = $("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = $("username")?.value.trim();
        const password = $("password")?.value;

        const message = $("loginMsg");

        if (!username || !password) {
            if (message) message.textContent = "Please enter username and password.";
            return;
        }

        const accounts = getAccounts();

        const account = accounts.find(user =>
            user.username === username &&
            user.password === password &&
            user.status !== "Suspended"
        );

        if (!account) {
            if (message) {
                message.textContent = "Invalid username or password.";
            }
            return;
        }

        setCurrentUser(account);

        window.location.href = "dashboard.html";
    });
}

// Logout
const logoutButton = $("logoutBtn");

if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        clearCurrentUser();
        window.location.href = "login.html";
    });
}

const currentUser = getCurrentUser();

const protectedPages = [
    "dashboard.html",
    "students.html",
    "teachers.html",
    "departments.html",
    "grades.html",
    "profile.html",
    "change-password.html"
];

const currentPage = window.location.pathname.split("/").pop();

if (protectedPages.includes(currentPage) && !currentUser) {
    window.location.href = "login.html";
}

// Show logged-in user's name
const userName = $("loggedUser");

if (userName && currentUser) {
    userName.textContent = currentUser.name || currentUser.username;
}

// Show user role
const userRole = $("userRole");

if (userRole && currentUser) {
    userRole.textContent = currentUser.role;
}