<?php
require_once __DIR__ . "/config/db.php";
$id = $_GET["id"] ?? 0;

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $sql = "UPDATE students SET full_name=?, email=?, year_of_study=?, section=? WHERE student_id=?";
    $conn->prepare($sql)->execute([
        $_POST["full_name"], $_POST["email"] ?: null,
        $_POST["year_of_study"] ?: null, $_POST["section"] ?: null, $id
    ]);
    header("Location: view_students.php");
    exit;
}

$stmt = $conn->prepare("SELECT * FROM students WHERE student_id=?");
$stmt->execute([$id]);
$s = $stmt->fetch(PDO::FETCH_ASSOC) ?: exit("Student not found");
?>
<form method="post">
    <input name="full_name" value="<?= htmlspecialchars($s['full_name']) ?>" required>
    <input type="email" name="email" value="<?= htmlspecialchars($s['email'] ?? '') ?>">
    <input type="number" name="year_of_study" min="1" max="7" value="<?= $s['year_of_study'] ?>">
    <input name="section" maxlength="5" value="<?= htmlspecialchars($s['section'] ?? '') ?>">
    <button>Update</button>
</form>