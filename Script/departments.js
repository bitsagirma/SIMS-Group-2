import {
    getDepartments,
    saveDepartments,
    getStudents
} from "./store.js";

const $ = id => document.getElementById(id);

let departments = getDepartments();

const form = $("deptForm");
const departmentInput = $("deptName");
const departmentList = $("deptList");

function displayDepartments() {
    if (!departmentList) return;

    departmentList.innerHTML = "";

    departments.forEach((department, index) => {
        const item = document.createElement("div");
        item.className = "department-item";

        const name = document.createElement("span");
        name.textContent = department;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            const students = getStudents();

            const departmentUsed = students.some(
                student => student.department === department
            );

            if (departmentUsed) {
                alert("This department has registered students and cannot be deleted.");
                return;
            }

            if (!confirm("Delete this department?")) return;

            departments.splice(index, 1);
            saveDepartments(departments);
            displayDepartments();
        });

        item.append(name, deleteButton);
        departmentList.appendChild(item);
    });
}

// Add department
if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = departmentInput?.value.trim();

        if (!name) {
            alert("Enter department name.");
            return;
        }

        const exists = departments.some(
            department => department.toLowerCase() === name.toLowerCase()
        );

        if (exists) {
            alert("This department already exists.");
            return;
        }

        departments.push(name);
        saveDepartments(departments);

        form.reset();
        displayDepartments();

        alert("Department added successfully.");
    });
}

displayDepartments();