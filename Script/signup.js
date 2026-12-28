import {
    getStudents,
    saveStudents,
    getAccounts,
    saveAccounts
} from "./store.js";

const $ = id => document.getElementById(id);

// Student Registration
const signupForm = $("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const students = getStudents();
        const accounts = getAccounts();

        const student = {
            id: Date.now(),

            studentId: $("suSid")?.value.trim() || "",
            name: $("suName")?.value.trim() || "",
            email: $("suEmail")?.value.trim() || "",
            phone: $("suPhone")?.value.trim() || "",
            gender: $("suGender")?.value || "",
            department: $("suDept")?.value || "",
            section: $("suSection")?.value.trim() || "",
            program: $("suProgram")?.value || "",
            year: $("suYear")?.value || "",
            semester: $("suSemester")?.value || "",
            status: "Active",

            username: $("suUser")?.value.trim() || "",
            password: $("suPass")?.value || "",

            cafeStatus: $("suCafeStatus")?.value || "Non-Café",
            bankName: $("suBankName")?.value || "",
            bankAccount: $("suBankAccount")?.value || "",

            registeredAt: new Date().toISOString()
        };

        if (
            !student.studentId ||
            !student.name ||
            !student.email ||
            !student.username ||
            !student.password
        ) {
            alert("Please fill in all required fields.");
            return;
        }

        const idExists = students.some(s =>
            s.studentId === student.studentId
        );

        const usernameExists = accounts.some(a =>
            a.username === student.username
        );

        if (idExists) {
            alert("Student ID already exists.");
            return;
        }

        if (usernameExists) {
            alert("Username already exists.");
            return;
        }

        students.push(student);
        saveStudents(students);

        const newAccount = {
            username: student.username,
            password: student.password,
            name: student.name,
            email: student.email,
            role: "student",
            studentId: student.studentId,
            status: "Active"
        };

        accounts.push(newAccount);

        saveAccounts(
            accounts.filter(a =>
                a.role !== "admin" && a.role !== "registrar"
            )
        );

        alert("Student registered successfully!");

        signupForm.reset();

        window.location.href = "login.html";
    });
}

// Teacher Registration
const teacherSignupForm = $("tsignupForm");

if (teacherSignupForm) {
    teacherSignupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const accounts = getAccounts();

        const teacher = {
            username: $("tcUser")?.value.trim() || "",
            password: $("tcPass")?.value || "",
            name: $("tcName")?.value.trim() || "",
            email: $("tcEmail")?.value.trim() || "",
            phone: $("tcPhone")?.value.trim() || "",
            gender: $("tcGender")?.value || "",
            role: "teacher",
            status: "Active"
        };

        if (
            !teacher.username ||
            !teacher.password ||
            !teacher.name ||
            !teacher.email
        ) {
            alert("Please complete all required fields.");
            return;
        }

        if (accounts.some(a => a.username === teacher.username)) {
            alert("Username already exists.");
            return;
        }

        accounts.push(teacher);

        saveAccounts(
            accounts.filter(a =>
                a.role !== "admin" && a.role !== "registrar"
            )
        );

        alert("Teacher registration completed successfully!");

        teacherSignupForm.reset();

        window.location.href = "login.html";
    });
}