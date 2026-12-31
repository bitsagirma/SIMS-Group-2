<?php
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') exit('Use the form.');

$db = new mysqli('localhost', 'root', '', 'sims_database');

$name   = trim($_POST['full_name']);
$email  = trim($_POST['email']);
$phone  = trim($_POST['phone']);
$gender = $_POST['gender'];
$user   = trim($_POST['username']);
$hash   = password_hash($_POST['password'], PASSWORD_DEFAULT);

try {
    $db->begin_transaction();

    $s = $db->prepare("INSERT INTO teachers (full_name, email, phone, gender) VALUES (?,?,?,?)");
    $s->bind_param('ssss', $name, $email, $phone, $gender);
    $s->execute();
    $id = $db->insert_id;

    $s = $db->prepare("INSERT INTO users (username, password_hash, role, teacher_id) VALUES (?,?,'teacher',?)");
    $s->bind_param('ssi', $user, $hash, $id);
    $s->execute();

    $db->commit();
    echo "Teacher registered! <a href='HTML/login.html'>Login</a>";
} catch (mysqli_sql_exception $e) {
    $db->rollback();
    echo "Error: " . htmlspecialchars($e->getMessage());
}