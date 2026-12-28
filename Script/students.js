import {
    getStudents,
    saveStudents,
    getCurrentUser
} from "./store.js";

const $ = id => document.getElementById(id);

let students = getStudents();
const currentUser = getCurrentUser();

const form = $("studentForm");
const tableBody = $("rows");
const searchInput = $("studentSearch");
const editIndex = $("editIndex");

function displayStudents(data = students) {
    if (!tableBody) return;

    tableBody.innerHTML = "";

    data.forEach((student, index) => {
        const tr = document.createElement("tr");

        const values = [
            student.studentId,
            student.name,
            student.email,
            student.phone,
            student.department,
            student.section,
            student.year,
            student.status
        ];

        values.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value || "-";
            tr.appendChild(td);
        });

        const actionCell = document.createElement("td");

        if (currentUser?.role === "admin" ||
            currentUser?.role === "registrar") {

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.type = "button";
            editButton.addEventListener("click", () => editStudent(index));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.addEventListener("click", () => deleteStudent(index));

            actionCell.append(editButton, deleteButton);
        }

        tr.appendChild(actionCell);
        tableBody.appendChild(tr);
    });
}

function editStudent(index) {
    if (!form) return;

    const student = students[index];

    const fields = {
        studentId: student.studentId,
        name: student.name,
        email: student.email,
        phone: student.phone,
        gender: student.gender,
        department: student.department,
        section: student.section,
        program: student.program,
        year: student.year,
        semester: student.semester,
        status: student.status
    };

    Object.entries(fields).forEach(([name, value]) => {
        const field = form.elements[name] || $(name);

        if (field) field.value = value || "";
    });

    if (editIndex) editIndex.value = index;

    const submitButton = form.querySelector('[type="submit"]');

    if (submitButton) submitButton.textContent = "Update Student";
}

function deleteStudent(index) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    students.splice(index, 1);

    saveStudents(students);
    displayStudents();
}

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const getValue = name =>
            form.elements[name]?.value.trim() || "";

        const student = {
            studentId: getValue("studentId"),
            name: getValue("name"),
            email: getValue("email"),
            phone: getValue("phone"),
            gender: getValue("gender"),
            department: getValue("department"),
            section: getValue("section"),
            program: getValue("program"),
            year: getValue("year"),
            semester: getValue("semester"),
            status: getValue("status") || "Active"
        };

        if (!student.studentId || !student.name) {
            alert("Student ID and Full Name are required.");
            return;
        }

        const index = editIndex ? Number(editIndex.value) : -1;

        const duplicate = students.some((s, i) =>
            s.studentId === student.studentId && i !== index
        );

        if (duplicate) {
            alert("This Student ID already exists.");
            return;
        }

        if (editIndex && editIndex.value !== "") {
            students[index] = {
                ...students[index],
                ...student
            };
            editIndex.value = "";
        } else {
            students.push({
                ...student,
                id: Date.now(),
                registeredAt: new Date().toISOString()
            });
        }

        saveStudents(students);
        form.reset();

        const submitButton = form.querySelector('[type="submit"]');
        if (submitButton) submitButton.textContent = "Save Student";

        displayStudents();
        alert("Student information saved successfully.");
    });
}

// Search students
if (searchInput) {
    searchInput.addEventListener("input", function () {
        const keyword = this.value.toLowerCase();

        const filtered = students.filter(student =>
            [
                student.studentId,
                student.name,
                student.department,
                student.section
            ].some(value =>
                String(value || "").toLowerCase().includes(keyword)
            )
        );

        displayStudents(filtered);
    });
}

displayStudents();