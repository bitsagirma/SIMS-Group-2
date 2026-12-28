/ Read data from localStorage
export function loadData(key, defaultValue = []) {
    try {
        const data = localStorage.getItem(key);
        return data !== null ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error("Error loading data:", error);
        return defaultValue;
    }
}

// Save data to localStorage
export function saveData(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("Error saving data:", error);
        alert("Storage is full. Please use a smaller photo.");
        return false;
    }
}


const DEFAULT_DEPARTMENTS = [
    "Computer Science",
    "Information Technology",
    "Information Systems",
    "Software Engineering"
];

export function getDepartments() {
    const saved = loadData("sims_departments", []);
    return [...new Set([...DEFAULT_DEPARTMENTS, ...saved])];
}

export function saveDepartments(departments) {
    return saveData("sims_departments", departments);
}

export function getStudents() {
    return loadData("sims_students", []);
}

export function saveStudents(students) {
    return saveData("sims_students", students);
}


const DEFAULT_ACCOUNTS = [
    {
        username: "admin",
        password: "admin123",
        role: "admin",
        name: "System Administrator",
        email: "admin@sims.local"
    },
    {
        username: "registrar",
        password: "reg123",
        role: "registrar",
        name: "Registrar Officer",
        email: "registrar@sims.local"
    }
];

export function getAccounts() {
    const saved = loadData("sims_accounts", []);

    const additionalAccounts = saved.filter(account =>
        !DEFAULT_ACCOUNTS.some(defaultAccount =>
            defaultAccount.username === account.username ||
            defaultAccount.role === account.role
        )
    );

    return [...DEFAULT_ACCOUNTS, ...additionalAccounts];
}

export function saveAccounts(accounts) {
    return saveData("sims_accounts", accounts);
}


export function getGrades() {
    return loadData("sims_grades", []);
}

export function saveGrades(grades) {
    return saveData("sims_grades", grades);
}

export function getAttempts() {
    return loadData("sims_attempts", {});
}

export function saveAttempts(attempts) {
    return saveData("sims_attempts", attempts);
}

export function getCurrentUser() {
    return loadData("sims_current_user", null);
}

export function setCurrentUser(user) {
    return saveData("sims_current_user", user);
}

export function clearCurrentUser() {
    localStorage.removeItem("sims_current_user");
}

export function usernameExists(username) {
    const accounts = getAccounts();
    const students = getStudents();

    const accountFound = accounts.some(account =>
        account.username.toLowerCase() === username.toLowerCase()
    );

    const studentFound = students.some(student =>
        student.studentUser &&
        student.studentUser.toLowerCase() === username.toLowerCase()
    );

    return accountFound || studentFound;
}