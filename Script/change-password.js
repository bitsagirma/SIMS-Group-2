import {
    getAccounts,
    saveAccounts,
    getCurrentUser
} from "./store.js";

const $ = id => document.getElementById(id);

// Change Password
const changeForm = $("changeForm");
const currentUser = getCurrentUser();

if (changeForm) {
    changeForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!currentUser) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const oldPassword = $("oldPass")?.value || "";
        const newPassword = $("newPass")?.value || "";
        const confirmPassword = $("confirmPass")?.value || "";

        const message = $("passMsg");

        if (!oldPassword || !newPassword || !confirmPassword) {
            if (message) message.textContent = "Please fill in all fields.";
            return;
        }

        const accounts = getAccounts();

        const account = accounts.find(
            a => a.username === currentUser.username
        );

        if (!account || account.password !== oldPassword) {
            if (message) message.textContent = "Current password is incorrect.";
            return;
        }

        if (newPassword.length < 6) {
            if (message) message.textContent = "Password must contain at least 6 characters.";
            return;
        }

        if (newPassword !== confirmPassword) {
            if (message) message.textContent = "New passwords do not match.";
            return;
        }

        account.password = newPassword;

        saveAccounts(
            accounts.filter(a =>
                a.role !== "admin" && a.role !== "registrar"
            )
        );

        if (message) {
            message.textContent = "Password changed successfully.";
        }

        changeForm.reset();
    });
}

// Forgot Password / Reset Password
const resetForm = $("resetForm");

if (resetForm) {
    resetForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = $("resetUser")?.value.trim() || "";
        const email = $("resetEmail")?.value.trim() || "";
        const newPassword = $("resetPass")?.value || "";

        const message = $("resetMsg");

        const accounts = getAccounts();

        const account = accounts.find(a =>
            a.username === username &&
            a.email?.toLowerCase() === email.toLowerCase()
        );

        if (!account) {
            if (message) {
                message.textContent = "Username and email do not match.";
            }
            return;
        }

        if (newPassword.length < 6) {
            if (message) {
                message.textContent = "Password must contain at least 6 characters.";
            }
            return;
        }

        account.password = newPassword;

        saveAccounts(
            accounts.filter(a =>
                a.role !== "admin" && a.role !== "registrar"
            )
        );

        if (message) {
            message.textContent = "Password reset successfully. You can login now.";
        }

        resetForm.reset();
    });
}