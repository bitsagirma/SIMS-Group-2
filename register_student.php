<?php
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') exit('Use the form.');

$db = new mysqli('localhost', 'root', '', 'sims_database');

$univ_id = trim($_POST['university_id']); // e.g., UGR/78290/17
$name    = trim($_POST['full_name']);
$email   = trim($_POST['email']);
$phone   = trim($_POST['phone']);
$gender  = $_POST['gender'];
$user    = trim($_POST['username']);
$hash    = password_hash($_POST['password'], PASSWORD_DEFAULT);

try {
    $db->begin_transaction();

    // 1. Insert into students using 'university_id' (student_id auto-increments)
    $s = $db->prepare("INSERT INTO students (university_id, full_name, email, phone, gender) VALUES (?,?,?,?,?)");
    $s->bind_param('sssss', $univ_id, $name, $email, $phone, $gender);
    $s->execute();
    $id = $db->insert_id;

    // 2. Link the new auto-incremented student_id in the users table
    $s = $db->prepare("INSERT INTO users (username, password_hash, role, student_id) VALUES (?,?,'student',?)");
    $s->bind_param('ssi', $user, $hash, $id);
    $s->execute();

    $db->commit();
    echo "Student registered! <a href='HTML/login.html'>Login</a>";
} catch (mysqli_sql_exception $e) {
    $db->rollback();
    echo "Error: " . htmlspecialchars($e->getMessage());
}