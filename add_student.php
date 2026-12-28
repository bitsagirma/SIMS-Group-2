<?php
require_once __DIR__ . "/config/db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $fields = ["university_id", "full_name", "email", "phone", "gender",
               "study_program", "year_of_study", "section", "semester"];
    $values = [];
    foreach ($fields as $f) {
        $v = trim($_POST[$f] ?? "");
        $values[] = $v === "" ? null : $v;
    }

    $sql = "INSERT INTO students (" . implode(", ", $fields) . ")
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    try {
        $conn->prepare($sql)->execute($values);
        echo "Student saved!";
    } catch (PDOException $e) {
        echo "Error: " . htmlspecialchars($e->getMessage());
    }
}
?>
<form method="post">
    <input name="university_id" placeholder="University ID" maxlength="30" required>
    <input name="full_name" placeholder="Full name" maxlength="100" required>
    <input type="email" name="email" placeholder="Email" maxlength="100">
    <input name="phone" placeholder="Phone" maxlength="20">
    <select name="gender"><option>Male</option><option>Female</option></select>
    <select name="study_program">
        <option>Regular</option><option>Night</option><option>Weekend</option>
    </select>
    <input type="number" name="year_of_study" placeholder="Year" min="1" max="7">
    <input name="section" placeholder="Section" maxlength="5">
    <select name="semester">
        <option>1st Semester</option><option>2nd Semester</option>
    </select>
    <button type="submit">Save</button>
</form>
<style>
    form { max-width: 350px; margin: 20px auto; }
    input, select, button {
        display: block; width: 100%; margin-bottom: 10px;
        padding: 8px; box-sizing: border-box;
    }
</style>