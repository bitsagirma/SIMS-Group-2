import {
    getGrades,
    saveGrades,
    getStudents,
    getCurrentUser
} from "./store.js";

const $ = id => document.getElementById(id);

let grades = getGrades();
const students = getStudents();
const currentUser = getCurrentUser();

const form = $("gradeForm");
const tableBody = $("gRows");
const studentSelect = $("gStudent");
const totalField = $("g_total");

function calculateTotal() {
    const quiz = Number($("g_quiz")?.value || 0);
    const assignment = Number($("g_assignment")?.value || 0);
    const mid = Number($("g_mid")?.value || 0);
    const project = Number($("g_project")?.value || 0);
    const finalExam = Number($("g_final")?.value || 0);

    const total = quiz + assignment + mid + project + finalExam;

    if (totalField) totalField.value = total;

    return total;
}

// Calculate total when marks change
[
    "g_quiz",
    "g_assignment",
    "g_mid",
    "g_project",
    "g_final"
].forEach(id => {
    $(id)?.addEventListener("input", calculateTotal);
});

// Fill student list
if (studentSelect) {
    students.forEach(student => {
        const option = document.createElement("option");

        option.value = student.studentId;
        option.textContent =
            student.studentId + " - " + student.name;

        studentSelect.appendChild(option);
    });
}

function getLetterGrade(total) {
    if (total >= 90) return "A+";
    if (total >= 85) return "A";
    if (total >= 80) return "A-";
    if (total >= 75) return "B+";
    if (total >= 70) return "B";
    if (total >= 65) return "B-";
    if (total >= 60) return "C+";
    if (total >= 50) return "C";
    return "F";
}

function displayGrades() {
    if (!tableBody) return;

    tableBody.innerHTML = "";

    grades.forEach(grade => {
        const student = students.find(
            s => s.studentId === grade.studentId
        );

        const tr = document.createElement("tr");

        [
            grade.studentId,
            student?.name || grade.studentName || "-",
            grade.course,
            grade.academicYear,
            grade.semester,
            grade.total,
            grade.letterGrade
        ].forEach(value => {
            const td = document.createElement("td");
            td.textContent = value ?? "-";
            tr.appendChild(td);
        });

        tableBody.appendChild(tr);
    });
}

// Save grade
if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (
            currentUser?.role !== "teacher" &&
            currentUser?.role !== "admin"
        ) {
            alert("You do not have permission to submit grades.");
            return;
        }

        const quiz = Number($("g_quiz")?.value || 0);
        const assignment = Number($("g_assignment")?.value || 0);
        const mid = Number($("g_mid")?.value || 0);
        const project = Number($("g_project")?.value || 0);
        const finalExam = Number($("g_final")?.value || 0);

        if (
            quiz < 0 || quiz > 10 ||
            assignment < 0 || assignment > 10 ||
            mid < 0 || mid > 20 ||
            project < 0 || project > 10 ||
            finalExam < 0 || finalExam > 50
        ) {
            alert("Check the marks. Maximum marks: Quiz 10, Assignment 10, Mid 20, Project 10, Final 50.");
            return;
        }

        const studentId = studentSelect?.value || "";
        const student = students.find(s => s.studentId === studentId);

        if (!student) {
            alert("Please select a valid student.");
            return;
        }

        const total = quiz + assignment + mid + project + finalExam;

        const grade = {
            id: Date.now(),
            studentId,
            studentName: student.name,
            course: $("gCourse")?.value.trim() || "",
            academicYear: $("gYear")?.value || "",
            semester: $("gSem")?.value || "",
            quiz,
            assignment,
            mid,
            project,
            finalExam,
            total,
            letterGrade: getLetterGrade(total),
            submittedBy: currentUser.username,
            submittedAt: new Date().toISOString()
        };

        if (!grade.course) {
            alert("Please enter course name.");
            return;
        }

        grades.push(grade);
        saveGrades(grades);

        form.reset();
        calculateTotal();
        displayGrades();

        alert("Grade saved successfully.");
    });
}

// Search grades
const searchInput = $("gSearch");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const keyword = this.value.toLowerCase();

        const filtered = grades.filter(grade =>
            [
                grade.studentId,
                grade.studentName,
                grade.course,
                grade.letterGrade
            ].some(value =>
                String(value || "").toLowerCase().includes(keyword)
            )
        );

        if (!tableBody) return;

        tableBody.innerHTML = "";

        filtered.forEach(grade => {
            const tr = document.createElement("tr");

            [
                grade.studentId,
                grade.studentName,
                grade.course,
                grade.academicYear,
                grade.semester,
                grade.total,
                grade.letterGrade
            ].forEach(value => {
                const td = document.createElement("td");
                td.textContent = value ?? "-";
                tr.appendChild(td);
            });

            tableBody.appendChild(tr);
        });
    });
}

displayGrades();