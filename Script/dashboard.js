import {
    getStudents,
    getGrades,
    getAccounts,
    getCurrentUser
} from "./store.js";

const $ = id => document.getElementById(id);

const students = getStudents();
const grades = getGrades();
const accounts = getAccounts();
const currentUser = getCurrentUser();

const teachers = accounts.filter(a => a.role === "teacher");

if ($("totalStudents")) {
    $("totalStudents").textContent = students.length;
}

if ($("activeStudents")) {
    $("activeStudents").textContent =
        students.filter(s => s.status === "Active").length;
}

if ($("graduatedStudents")) {
    $("graduatedStudents").textContent =
        students.filter(s => s.status === "Graduated").length;
}

if ($("totalTeachers")) {
    $("totalTeachers").textContent = teachers.length;
}

if ($("totalGrades")) {
    $("totalGrades").textContent = grades.length;
}

if ($("averageGrade")) {
    const average = grades.length
        ? grades.reduce((sum, g) => sum + Number(g.total || 0), 0) / grades.length
        : 0;

    $("averageGrade").textContent = average.toFixed(2);
}

if ($("passRate")) {
    const passed = grades.filter(g => Number(g.total) >= 50).length;
    const rate = grades.length ? (passed / grades.length) * 100 : 0;

    $("passRate").textContent = rate.toFixed(1) + "%";
}

if ($("welcomeMessage") && currentUser) {
    $("welcomeMessage").textContent =
        "Welcome, " + (currentUser.name || currentUser.username);
}

const recentStudents = $("recentStudents");

if (recentStudents) {
    recentStudents.innerHTML = "";

    students.slice(-5).reverse().forEach(student => {
        const tr = document.createElement("tr");

        [
            student.studentId,
            student.name,
            student.department,
            student.year,
            student.status
        ].forEach(value => {
            const td = document.createElement("td");
            td.textContent = value || "-";
            tr.appendChild(td);
        });

        recentStudents.appendChild(tr);
    });
}