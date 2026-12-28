<?php
require_once __DIR__ . "/config/db.php";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $conn->prepare("DELETE FROM students WHERE student_id=?")->execute([$_POST["id"]]);
}
header("Location: view_students.php");