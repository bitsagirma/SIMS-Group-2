import {
    getCurrentUser,
    getStudents,
    getAccounts,
    saveAccounts
} from "./store.js";

const $ = id => document.getElementById(id);

const currentUser = getCurrentUser();

if (currentUser) {
    const profileName = $("profileName");
    const profileEmail = $("profileEmail");
    const profilePhone = $("profilePhone");
    const profileRole = $("profileRole");
    const profilePhoto = $("profilePhoto");

    if (profileName) {
        profileName.textContent = currentUser.name || currentUser.username;
    }

    if (profileEmail) {
        profileEmail.textContent = currentUser.email || "-";
    }

    if (profilePhone) {
        profilePhone.textContent = currentUser.phone || "-";
    }

    if (profileRole) {
        profileRole.textContent = currentUser.role || "-";
    }

    // Find student information
    if (currentUser.role === "student") {
        const student = getStudents().find(
            s => s.studentId === currentUser.studentId
        );

        if (student) {
            if ($("myYear")) $("myYear").textContent = student.year || "-";
            if ($("mySemester")) $("mySemester").textContent = student.semester || "-";
            if ($("myStatus")) $("myStatus").textContent = student.status || "-";
            if ($("myDepartment")) {
                $("myDepartment").textContent = student.department || "-";
            }
            if ($("mySection")) {
                $("mySection").textContent = student.section || "-";
            }
        }
    }

    if (profilePhoto && currentUser.photo) {
        profilePhoto.src = currentUser.photo;
    }
}

// Update profile email and phone
const profileForm = $("profileForm");

if (profileForm && currentUser) {
    profileForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = $("profileEmailInput")?.value.trim() || "";
        const phone = $("profilePhoneInput")?.value.trim() || "";

        const accounts = getAccounts();

        const accountIndex = accounts.findIndex(
            a => a.username === currentUser.username
        );

        if (accountIndex === -1) {
            alert("Account not found.");
            return;
        }

        accounts[accountIndex].email = email;
        accounts[accountIndex].phone = phone;

        saveAccounts(
            accounts.filter(a =>
                a.role !== "admin" && a.role !== "registrar"
            )
        );

        alert("Profile updated successfully.");
    });
}