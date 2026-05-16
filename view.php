<?php
include 'db.php';

$sql = "SELECT * FROM trips";
$stmt = $conn->query($sql);

$data = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($data);
?>