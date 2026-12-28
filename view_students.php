<?php
require_once __DIR__ . "/config/db.php";
$students = $conn->query("SELECT * FROM students")->fetchAll(PDO::FETCH_ASSOC);
?>
<h2>Students</h2>
<a href="add_student.php">Add student</a>
<table border="1" cellpadding="8">
    <tr><th>University ID</th><th>Name</th><th>Email</th><th>Year</th><th>Section</th></tr>
    <?php foreach ($students as $s): ?>
    <tr>
        <?php foreach (["university_id","full_name","email","year_of_study","section"] as $col): ?>
        <td><?= htmlspecialchars($s[$col] ?? "") ?></td>
        <?php endforeach; ?>
                <td>
            <a href="edit_student.php?id=<?= $s['student_id'] ?>">Edit</a>
            <form method="post" action="delete_student.php" onsubmit="return confirm('Delete this student?')">
                <input type="hidden" name="id" value="<?= $s['student_id'] ?>">
                <button>Delete</button>
            </form>
        </td>
    </tr>
    <?php endforeach; ?>
</table>