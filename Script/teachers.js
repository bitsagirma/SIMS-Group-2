import {
    getAccounts,
    saveAccounts,
    getCurrentUser
} from "./store.js";

const $ = id => document.getElementById(id);

let accounts = getAccounts();
const currentUser = getCurrentUser();

const teacherForm = $("teacherForm");
const tableBody = $("teRows");
const searchInput = $("teacherSearch");

function getTeachers() {
    return accounts.filter(account => account.role === "teacher");
}

function saveTeacherAccounts() {
    saveAccounts(
        accounts.filter(account =>
            account.role !== "admin" &&
            account.role !== "registrar"
        )
    );
}

function displayTeachers(data = getTeachers()) {
    if (!tableBody) return;

    tableBody.innerHTML = "";

    data.forEach(teacher => {
        const tr = document.createElement("tr");

        [
            teacher.name,
            teacher.username,
            teacher.email,
            teacher.phone,
            teacher.status || "Active"
        ].forEach(value => {
            const td = document.createElement("td");
            td.textContent = value || "-";
            tr.appendChild(td);
        });

        const actionCell = document.createElement("td");

        if (currentUser?.role === "admin") {
            const statusButton = document.createElement("button");
            statusButton.type = "button";
            statusButton.textContent =
                teacher.status === "Suspended" ? "Activate" : "Suspend";

            statusButton.addEventListener("click", () => {
                teacher.status =
                    teacher.status === "Suspended" ? "Active" : "Suspended";

                saveTeacherAccounts();
                displayTeachers();
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                if (!confirm("Delete this teacher?")) return;

                accounts = accounts.filter(
                    account => account.username !== teacher.username
                );

                saveTeacherAccounts();
                displayTeachers();
            });

            actionCell.append(statusButton, deleteButton);
        }

        tr.appendChild(actionCell);
        tableBody.appendChild(tr);
    });
}

// Add teacher
if (teacherForm) {
    teacherForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const getValue = name =>
            teacherForm.elements[name]?.value.trim() || "";

        const teacher = {
            username: getValue("username"),
            password: getValue("password"),
            name: getValue("name"),
            email: getValue("email"),
            phone: getValue("phone"),
            gender: getValue("gender"),
            role: "teacher",
            status: "Active"
        };

        if (!teacher.username || !teacher.password || !teacher.name) {
            alert("Please fill in the required fields.");
            return;
        }

        if (accounts.some(a => a.username === teacher.username)) {
            alert("This username already exists.");
            return;
        }

        accounts.push(teacher);

        saveTeacherAccounts();
        teacherForm.reset();
        displayTeachers();

        alert("Teacher added successfully.");
    });
}

// Search teacher
if (searchInput) {
    searchInput.addEventListener("input", function () {
        const keyword = this.value.toLowerCase();

        const filtered = getTeachers().filter(teacher =>
            [
                teacher.name,
                teacher.username,
                teacher.email
            ].some(value =>
                String(value || "").toLowerCase().includes(keyword)
            )
        );

        displayTeachers(filtered);
    });
}

displayTeachers();